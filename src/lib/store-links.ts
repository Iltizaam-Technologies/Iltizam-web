/**
 * App store links for /download.
 * Android uses the internal-test Play link until NEXT_PUBLIC_ANDROID_PLAY_STORE_URL is set to the public listing.
 * iOS has no link until NEXT_PUBLIC_IOS_APP_STORE_URL is set to a real listing.
 */

const IOS_APP_STORE_PLACEHOLDER = "https://apps.apple.com/app/iltizaam";

const ANDROID_INTERNAL_TEST_URL =
  "https://play.google.com/apps/internaltest/4701605396824775174";

function trimmedEnv(name: string): string {
  return process.env[name]?.trim() ?? "";
}

/** Live App Store URL, or null until NEXT_PUBLIC_IOS_APP_STORE_URL is set to a real listing. */
export function resolveIosAppStoreUrl(): string | null {
  const configured = trimmedEnv("NEXT_PUBLIC_IOS_APP_STORE_URL");
  if (!configured || configured === IOS_APP_STORE_PLACEHOLDER) return null;
  return configured;
}

export const IOS_APP_STORE_URL = resolveIosAppStoreUrl();

export const ANDROID_PLAY_STORE_URL =
  trimmedEnv("NEXT_PUBLIC_ANDROID_PLAY_STORE_URL") || ANDROID_INTERNAL_TEST_URL;

/** False while Android still points at the invite-only test link. */
export const ANDROID_IS_PUBLIC = ANDROID_PLAY_STORE_URL !== ANDROID_INTERNAL_TEST_URL;

/** The public store listing for this device, or null when /download should show its own page. */
export function storeRedirectUrl(userAgent: string | null): string | null {
  const ua = userAgent ?? "";
  if (/iPhone|iPad|iPod/i.test(ua)) return resolveIosAppStoreUrl();
  if (/Android/i.test(ua)) return ANDROID_IS_PUBLIC ? ANDROID_PLAY_STORE_URL : null;
  return null;
}
