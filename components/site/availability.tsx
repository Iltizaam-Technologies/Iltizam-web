import { ANDROID_IS_PUBLIC, IOS_APP_STORE_URL } from "@/lib/store-links"

/** Says where the app can be installed today. Changes by itself once the store links are set. */
export function availability(): string {
  if (ANDROID_IS_PUBLIC && IOS_APP_STORE_URL) return "Free to start, on Android and iPhone."
  if (ANDROID_IS_PUBLIC) return "Free to start on Android. The iPhone app is not on the App Store yet."
  if (IOS_APP_STORE_URL) return "Free to start on iPhone. The Android app is in early testing, by invite."
  return "Free to start. The Android app is in early testing, by invite. The iPhone app is not on the App Store yet."
}
