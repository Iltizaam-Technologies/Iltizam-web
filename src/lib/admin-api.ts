/**
 * Admin API client — all admin backend requests with JWT
 */

// Switch API target via Iltizam-admin-side/.env.local → NEXT_PUBLIC_API_URL
const LOCAL_API_URL = "http://localhost:5000";
const PRODUCTION_API_URL = "https://api.iltizaamai.com.ng";
const DEV_API_URL = LOCAL_API_URL;

export function getApiBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  // next dev: always use local backend unless NEXT_PUBLIC_API_URL is set (avoids LAN IP
  // hostnames like 192.168.x.x incorrectly targeting production).
  if (process.env.NODE_ENV === "development") return DEV_API_URL;
  if (typeof window !== "undefined") {
    const host = window.location?.hostname ?? "";
    const isLocalHost =
      /^(localhost|127\.0\.0\.1)$/i.test(host) ||
      /^192\.168\.\d{1,3}\.\d{1,3}$/.test(host) ||
      /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}$/.test(host);
    return isLocalHost ? DEV_API_URL : PRODUCTION_API_URL;
  }
  return PRODUCTION_API_URL;
}

function getApiBaseUrlRuntime(): string {
  return getApiBaseUrl();
}

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
}

export function setAdminToken(token: string): void {
  if (typeof window !== "undefined") {
    localStorage.setItem("admin_token", token);
  }
}

export function clearAdminToken(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("admin_token");
  }
}

/** Thrown for non-OK HTTP responses so callers can distinguish auth failures from bugs. */
export class ApiRequestError extends Error {
  readonly statusCode: number;
  readonly code?: string;

  constructor(message: string, statusCode: number, code?: string) {
    super(message);
    this.name = "ApiRequestError";
    this.statusCode = statusCode;
    this.code = code;
  }
}

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const url = `${getApiBaseUrlRuntime()}${endpoint}`;

  let res: Response;
  try {
    res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers as Record<string, string>),
      },
    });
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Network error";
    const isNetwork =
      msg === "Failed to fetch" ||
      msg.includes("NetworkError") ||
      msg.includes("Load failed") ||
      msg.includes("network") ||
      msg.includes("CORS");
    throw new Error(
      isNetwork
        ? "Cannot reach the server. Check that the backend is running and NEXT_PUBLIC_API_URL is correct."
        : msg
    );
  }

  const contentType = res.headers.get("content-type");
  const isJson = contentType?.includes("application/json");
  const data = isJson
    ? await res.json().catch(() => ({}))
    : {};

  if (!res.ok) {
    const errBody = data as { error?: { message?: string; code?: string } };
    const message =
      errBody?.error?.message ||
      (data as { message?: string })?.message ||
      `Request failed (${res.status}). Try again.`;
    throw new ApiRequestError(message, res.status, errBody?.error?.code);
  }

  const out = ((data as { data?: T }).data !== undefined ? (data as { data: T }).data : data) as T;

  if (endpoint === "/api/admin/login") {
    const login = out as LoginResponse;
    if (!login?.token || typeof login.token !== "string") {
      throw new Error("Invalid response from server. Please try again.");
    }
  }

  return out;
}

export interface LoginResponse {
  user: Record<string, unknown>;
  token: string;
}

export function loginAdmin(email: string, password: string): Promise<LoginResponse> {
  const normalizedEmail = email.trim().toLowerCase();
  return apiRequest<LoginResponse>("/api/admin/login", {
    method: "POST",
    body: JSON.stringify({ email: normalizedEmail, password }),
  });
}

/** Always succeeds for a valid address, so it never shows whether an account exists. */
export function requestPasswordCode(email: string): Promise<{ message: string }> {
  return apiRequest("/api/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) });
}

/** The reply's token is ignored: the admin then signs in as usual, which checks their role. */
export async function resetPasswordWithCode(input: { email: string; code: string; password: string }): Promise<void> {
  await apiRequest("/api/auth/reset-password", { method: "POST", body: JSON.stringify(input) });
}

export function getAdminMe(): Promise<Record<string, unknown>> {
  return apiRequest<Record<string, unknown>>("/api/admin/me");
}

export interface AdminStats {
  users: { total: number; active: number; paying: number; activeSubscriptions: number; signupsThisWeek?: number };
  content: {
    goals: number;
    goalsActive?: number;
    goalsCompleted?: number;
    goalsPaused?: number;
    habits: number;
    journals: number;
  };
  community: { posts: number; activePosts: number; flaggedPosts: number };
}

export function getAdminStats(): Promise<AdminStats> {
  return apiRequest<AdminStats>("/api/admin/stats");
}

export interface AdminUsersResponse {
  items: Array<{
    _id: string;
    name: string;
    email: string;
    role?: string;
    subscriptionStatus?: string;
    /** Matches dashboard KPI: active = trial/active sub OR active goal OR active habit */
    adminAccountStatus?: "active" | "inactive" | "suspended";
    createdAt?: string;
    [key: string]: unknown;
  }>;
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export function getUsers(params?: {
  page?: number;
  limit?: number;
  role?: string;
  /** Prefer over subscriptionStatus for admin list filters (aligned with dashboard KPI). */
  userFilter?: "active" | "inactive" | "suspended";
  subscriptionStatus?: string;
  /** Part of a name or email. */
  search?: string;
}): Promise<AdminUsersResponse> {
  const search = new URLSearchParams();
  if (params?.page != null) search.set("page", String(params.page));
  if (params?.limit != null) search.set("limit", String(params.limit));
  if (params?.role) search.set("role", params.role);
  if (params?.userFilter) search.set("userFilter", params.userFilter);
  if (params?.subscriptionStatus) search.set("subscriptionStatus", params.subscriptionStatus);
  if (params?.search) search.set("search", params.search);
  const q = search.toString();
  return apiRequest<AdminUsersResponse>(`/api/admin/users${q ? `?${q}` : ""}`);
}

export function getUserById(id: string): Promise<Record<string, unknown>> {
  return apiRequest<Record<string, unknown>>(`/api/admin/users/${id}`);
}

export function getUserGoals(
  userId: string,
  params?: { page?: number; limit?: number; status?: string; category?: string }
): Promise<AdminGoalsResponse> {
  const search = new URLSearchParams();
  if (params?.page != null) search.set("page", String(params.page));
  if (params?.limit != null) search.set("limit", String(params.limit));
  if (params?.status) search.set("status", params.status);
  if (params?.category) search.set("category", params.category);
  const q = search.toString();
  return apiRequest<AdminGoalsResponse>(`/api/admin/users/${userId}/goals${q ? `?${q}` : ""}`);
}

export function createUserGoal(
  userId: string,
  payload: {
    title: string;
    description?: string;
    category: string;
    targetDate?: string;
    status?: string;
  }
): Promise<AdminGoalItem> {
  return apiRequest<AdminGoalItem>(`/api/admin/users/${userId}/goals`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export interface BroadcastPayload {
  title: string;
  body: string;
  data?: Record<string, unknown>;
  audience: "all" | "free" | "subscribed" | "admins";
}

export interface BroadcastResponse {
  message: string;
  broadcastId?: string;
  stats?: { sent: number; failed: number; total: number };
}

export function broadcastNotification(payload: BroadcastPayload): Promise<BroadcastResponse> {
  return apiRequest<BroadcastResponse>("/api/admin/notifications/broadcast", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export interface AdminNotificationItem {
  broadcastId?: string;
  title: string;
  body: string;
  createdAt: string;
  totalRecipients: number;
  deliveredCount: number;
}

export interface AdminNotificationsResponse {
  items: AdminNotificationItem[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export function getAdminNotifications(params?: { page?: number; limit?: number }): Promise<AdminNotificationsResponse> {
  const search = new URLSearchParams();
  if (params?.page != null) search.set("page", String(params.page));
  if (params?.limit != null) search.set("limit", String(params.limit));
  const q = search.toString();
  return apiRequest<AdminNotificationsResponse>(`/api/admin/notifications${q ? `?${q}` : ""}`);
}

export interface AdminGoalItem {
  _id: string;
  title: string;
  userId: { _id: string; name?: string; email?: string } | string;
  userName?: string | null;
  status: string;
  category?: string;
  progress: number;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface AdminGoalsResponse {
  items: AdminGoalItem[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export function getAdminGoals(params?: {
  page?: number;
  limit?: number;
  status?: string;
  category?: string;
  /** Part of a goal title, or of its owner's name. */
  search?: string;
}): Promise<AdminGoalsResponse> {
  const search = new URLSearchParams();
  if (params?.page != null) search.set("page", String(params.page));
  if (params?.limit != null) search.set("limit", String(params.limit));
  if (params?.status) search.set("status", params.status);
  if (params?.category) search.set("category", params.category);
  if (params?.search) search.set("search", params.search);
  const q = search.toString();
  return apiRequest<AdminGoalsResponse>(`/api/admin/goals${q ? `?${q}` : ""}`);
}

export interface AdminGoalDetail {
  _id: string;
  title: string;
  description?: string;
  userId?: { _id: string; name?: string; email?: string } | string;
  owner?: { _id: string; name?: string; email?: string };
  userName?: string | null;
  userEmail?: string | null;
  status: string;
  category?: string;
  targetDate?: string;
  tasks: Array<{
    _id: string;
    title: string;
    completed: boolean;
    dueDate?: string;
    createdAt?: string;
    [key: string]: unknown;
  }>;
  progress: number;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export function getAdminGoalById(id: string): Promise<AdminGoalDetail> {
  return apiRequest<AdminGoalDetail>(`/api/admin/goals/${id}`);
}

export interface AdminCommunityPost {
  _id: string;
  title: string;
  content: string;
  userId?: { _id: string; name?: string; email?: string; displayName?: string } | string;
  likes?: number;
  isDeleted?: boolean;
  isFlagged?: boolean;
  createdAt?: string;
  [key: string]: unknown;
}

export interface AdminCommunityPostsResponse {
  items: AdminCommunityPost[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export function getAdminCommunityPosts(params?: {
  page?: number;
  limit?: number;
  isDeleted?: boolean;
  isFlagged?: boolean;
}): Promise<AdminCommunityPostsResponse> {
  const search = new URLSearchParams();
  if (params?.page != null) search.set("page", String(params.page));
  if (params?.limit != null) search.set("limit", String(params.limit));
  if (params?.isDeleted !== undefined) search.set("isDeleted", String(params.isDeleted));
  if (params?.isFlagged !== undefined) search.set("isFlagged", String(params.isFlagged));
  const q = search.toString();
  return apiRequest<AdminCommunityPostsResponse>(`/api/admin/community/posts${q ? `?${q}` : ""}`);
}

export function deleteCommunityPost(id: string): Promise<void> {
  return apiRequest<void>(`/api/community/posts/${id}`, { method: "DELETE" });
}

export interface CommunityReportItem {
  type: "post" | "comment";
  itemId: string;
  /** Title of the post, or of the post the comment is on. */
  title: string;
  content: string;
  author: { id: string; name: string };
  reports: { reason: string; details?: string; createdAt: string }[];
}

export interface CommunityReportsResponse {
  items: CommunityReportItem[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export function getCommunityReports(page = 1): Promise<CommunityReportsResponse> {
  return apiRequest<CommunityReportsResponse>(`/api/admin/community/reports?page=${page}`);
}

export function resolveCommunityReport(
  type: CommunityReportItem["type"],
  itemId: string,
  action: "remove" | "keep"
): Promise<void> {
  return apiRequest<void>("/api/admin/community/reports/resolve", {
    method: "POST",
    body: JSON.stringify({ type, itemId, action }),
  });
}

export interface UserGrowthPoint {
  month: string;
  usersRegistered: number;
}

export function getUserGrowth(): Promise<UserGrowthPoint[]> {
  return apiRequest<UserGrowthPoint[]>("/api/admin/analytics/user-growth");
}

export interface ActivityMetricPoint {
  day: string;
  date?: string;
  activity: number;
  goalsCreated?: number;
  tasksCompleted?: number;
}

export function getActivityMetrics(): Promise<ActivityMetricPoint[]> {
  return apiRequest<ActivityMetricPoint[]>("/api/admin/analytics/activity");
}

export interface RecentActivityItem {
  type: string;
  user: string;
  description: string;
  time: string;
}

export function getRecentActivity(limit?: number): Promise<RecentActivityItem[]> {
  const q = limit != null ? `?limit=${limit}` : "";
  return apiRequest<RecentActivityItem[]>(`/api/admin/analytics/recent${q}`);
}

export interface MoodSummary {
  averageMood: string;
  totalEntries: number;
  happiestDay: string;
  engagementRate: number;
  usersWithMood?: number;
}

export function getMoodSummary(): Promise<MoodSummary> {
  return apiRequest<MoodSummary>("/api/admin/mood/summary");
}

export interface MoodTrendPoint {
  date: string;
  mood: number;
  count?: number;
}

export function getMoodTrends(): Promise<MoodTrendPoint[]> {
  return apiRequest<MoodTrendPoint[]>("/api/admin/mood/trends");
}

export interface MoodDistributionItem {
  emoji: string;
  label: string;
  percentage: number;
  color: string;
}

export function getMoodDistribution(): Promise<MoodDistributionItem[]> {
  return apiRequest<MoodDistributionItem[]>("/api/admin/mood/distribution");
}

export interface MoodRiskFlag {
  userId: string;
  user: string;
  lastMood: string;
  trend: string;
  riskLevel: "Low" | "Medium" | "High";
}

export function getMoodRiskFlags(limit?: number): Promise<MoodRiskFlag[]> {
  const q = limit != null ? `?limit=${limit}` : "";
  return apiRequest<MoodRiskFlag[]>(`/api/admin/mood/risk-flags${q}`);
}

export interface ReportsSummary {
  journalsLast7Days?: number;
  journalsLast30Days?: number;
  activeUsersLast7Days?: number;
  taskCompletionsLast7Days?: number;
  taskCompletionsThisYear?: number;
  goalsCompleted?: number;
  goalsTotal?: number;
  averageTaskCompletionRate?: number;
  unavailable?: Record<string, string>;
}

export function getReportsSummary(): Promise<ReportsSummary> {
  return apiRequest<ReportsSummary>("/api/admin/reports/summary");
}

export interface WeeklyReportItem {
  id: string;
  user: string;
  weekRange: string;
  tasksCompleted: number;
  averageMood: string;
  status: string;
}

export interface MonthlyReportItem {
  id: string;
  user: string;
  month: string;
  goalsAchieved: number;
  moodTrend: string;
  aiSummary: string;
}

export interface YearlyReportItem {
  id: string;
  user: string;
  year: string;
  tasksCompleted: number;
  goalsCompleted: number;
  topStat: string;
  moodHighlight: string;
}

export interface UserOverviewStats {
  goalsCount: number;
  goalsCompleted: number;
  habitsCount: number;
  journalsCount: number;
  taskCompletions: number;
  highestHabitStreak: number | null;
  lastActivityText: string | null;
  lastActivityAt: string | null;
}

export interface UserActivityItem {
  id: string;
  user: string;
  activity: string;
  time: string;
  status: "completed" | "pending" | "failed";
}

export interface AdminFinancialGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentSaved: number;
  currency: string;
  deadline?: string;
}

export interface GoalActivityEvent {
  id: string;
  type: "created" | "updated" | "progress";
  text: string;
  timestamp: string;
}

export function getReportsWeekly(params?: { page?: number; limit?: number }): Promise<{ items: WeeklyReportItem[]; pagination: { page: number; totalPages: number } }> {
  const search = new URLSearchParams();
  if (params?.page != null) search.set("page", String(params.page));
  if (params?.limit != null) search.set("limit", String(params.limit));
  const q = search.toString();
  return apiRequest(`/api/admin/reports/weekly${q ? `?${q}` : ""}`);
}

export interface ReportInsight {
  text: string;
  impact: string;
}

export function getReportsInsights(): Promise<ReportInsight[]> {
  return apiRequest<ReportInsight[]>("/api/admin/reports/insights");
}

export function getReportsMonthly(params?: { page?: number; limit?: number }): Promise<{ items: MonthlyReportItem[]; note?: string }> {
  const search = new URLSearchParams();
  if (params?.page != null) search.set("page", String(params.page));
  if (params?.limit != null) search.set("limit", String(params.limit));
  const q = search.toString();
  return apiRequest(`/api/admin/reports/monthly${q ? `?${q}` : ""}`);
}

export function getReportsYearly(params?: { page?: number; limit?: number }): Promise<{ items: YearlyReportItem[]; note?: string }> {
  const search = new URLSearchParams();
  if (params?.page != null) search.set("page", String(params.page));
  if (params?.limit != null) search.set("limit", String(params.limit));
  const q = search.toString();
  return apiRequest(`/api/admin/reports/yearly${q ? `?${q}` : ""}`);
}

export function updateAdminUser(
  id: string,
  payload: { name?: string; email?: string; role?: string }
): Promise<Record<string, unknown>> {
  return apiRequest(`/api/admin/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function resetAdminUserPassword(id: string, password: string): Promise<{ updated: boolean }> {
  return apiRequest(`/api/admin/users/${id}/reset-password`, {
    method: "POST",
    body: JSON.stringify({ password }),
  });
}

export function getUserActivity(id: string): Promise<UserActivityItem[]> {
  return apiRequest(`/api/admin/users/${id}/activity`);
}

export function getUserFinancialGoals(id: string): Promise<{ items: AdminFinancialGoal[]; totalsByCurrency: Array<{ currency: string; currentSaved: number; targetAmount: number }> }> {
  return apiRequest(`/api/admin/users/${id}/financial-goals`);
}

export function getGoalActivity(id: string): Promise<GoalActivityEvent[]> {
  return apiRequest(`/api/admin/goals/${id}/activity`);
}

export interface NotificationLogItem {
  id: string;
  notificationId?: string;
  user: string;
  status: string;
  sentAt: string;
  error: string | null;
}

export function getNotificationLogs(params?: { page?: number; limit?: number }): Promise<{
  items: NotificationLogItem[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}> {
  const search = new URLSearchParams();
  if (params?.page != null) search.set("page", String(params.page));
  if (params?.limit != null) search.set("limit", String(params.limit));
  const q = search.toString();
  return apiRequest(`/api/admin/notifications/logs${q ? `?${q}` : ""}`);
}
