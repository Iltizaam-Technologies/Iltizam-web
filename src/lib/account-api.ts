/** Calls the signed-in user's own account makes on the website: sign in, plan and checkout. */

import { ApiRequestError, getApiBaseUrl } from "./admin-api"
import type { PlanInterval } from "./pro-plans"

/** Kept apart from the admin login, and forgotten when the browser tab closes. */
const TOKEN_KEY = "account_token"

export interface Subscription {
  premium: boolean
  subscriptionStatus: string
  subscriptionPeriodEnd: string | null
  planInterval: PlanInterval | null
  provider: "whop" | null
}

export function hasAccountToken(): boolean {
  return Boolean(sessionStorage.getItem(TOKEN_KEY))
}

export function signOutOfAccount(): void {
  sessionStorage.removeItem(TOKEN_KEY)
}

async function accountRequest<T>(path: string, body?: unknown): Promise<T> {
  const token = sessionStorage.getItem(TOKEN_KEY)
  let res: Response
  try {
    res = await fetch(`${getApiBaseUrl()}${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new Error("Could not reach the server. Check your connection and try again.")
  }

  const answer = await res.json().catch(() => ({}))
  if (!res.ok) {
    const message = answer?.error?.message || answer?.message || "Something went wrong. Please try again."
    throw new ApiRequestError(message, res.status, answer?.error?.code)
  }
  // Most answers arrive as { success, data }.
  return (answer?.data ?? answer) as T
}

export async function signInToAccount(email: string, password: string): Promise<void> {
  const { token } = await accountRequest<{ token?: string }>("/api/auth/login", { email: email.trim(), password })
  if (!token) throw new Error("Something went wrong. Please try again.")
  sessionStorage.setItem(TOKEN_KEY, token)
}

export function getAccount(): Promise<{ name?: string; email: string }> {
  return accountRequest("/api/auth/me")
}

export function getSubscription(): Promise<Subscription> {
  return accountRequest("/api/payments/subscription")
}

/** Only ever sends people to Whop, whatever the server answers. */
export function whopUrl(url: unknown): string {
  try {
    const parsed = new URL(String(url))
    const isWhop = parsed.hostname === "whop.com" || parsed.hostname.endsWith(".whop.com")
    if (parsed.protocol === "https:" && isWhop) return parsed.href
  } catch {
    // Falls through to the error below.
  }
  throw new Error("Could not open the payment page. Please try again.")
}

export async function getCheckoutUrl(interval: PlanInterval): Promise<string> {
  const { url } = await accountRequest<{ url: string }>("/api/payments/checkout", { interval })
  return whopUrl(url)
}

export async function getManageUrl(): Promise<string> {
  const { url } = await accountRequest<{ url: string }>("/api/payments/portal", {})
  return whopUrl(url)
}
