import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Footer } from "../../../components/footer";
import { Header } from "../../../components/header";
import {
  ANDROID_IS_PUBLIC,
  ANDROID_PLAY_STORE_URL,
  resolveIosAppStoreUrl,
  storeRedirectUrl,
} from "../../lib/store-links";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Download ILTIZAAM",
  description: "Get the ILTIZAAM app for your phone.",
};

const button =
  "inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity";

export default async function DownloadPage() {
  const store = storeRedirectUrl((await headers()).get("user-agent"));
  if (store) redirect(store);
  const iosUrl = resolveIosAppStoreUrl();

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <section className="flex-1 py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Get ILTIZAAM</h1>
            <p className="text-lg text-muted-foreground">ILTIZAAM is a phone app. Open this page on your phone to install it.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl p-8 space-y-4">
              <h2 className="text-2xl font-semibold text-foreground">Android</h2>
              <p className="text-muted-foreground">
                {ANDROID_IS_PUBLIC
                  ? "Install it from Google Play."
                  : "The app is in early testing on Google Play, so the link only works for invited testers. Write to us if you would like an invite."}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a href={ANDROID_PLAY_STORE_URL} className={button}>
                  Open Google Play
                </a>
                {ANDROID_IS_PUBLIC ? null : (
                  <a href="/contact" className="font-medium text-primary hover:underline">
                    Ask for an invite
                  </a>
                )}
              </div>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8 space-y-4">
              <h2 className="text-2xl font-semibold text-foreground">iPhone</h2>
              <p className="text-muted-foreground">
                {iosUrl ? "Install it from the App Store." : "The iPhone app is not on the App Store yet."}
              </p>
              {iosUrl ? (
                <a href={iosUrl} className={button}>
                  Open the App Store
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
