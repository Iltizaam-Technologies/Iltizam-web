import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { LogoShape } from "../../../../components/site/logo-shape";
import { Zaam } from "../../../../components/site/zaam";
import {
  ANDROID_PLAY_STORE_URL,
  resolveIosAppStoreUrl,
  storeRedirectUrl,
} from "@/lib/store-links";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Download ILTIZAAM",
  description: "Get the ILTIZAAM app for your phone.",
};

export default async function DownloadPage() {
  const store = storeRedirectUrl((await headers()).get("user-agent"));
  if (store) redirect(store);

  return (
    <section className="bg-field text-field-foreground">
      <div className="wrap grid items-end gap-12 pt-14 md:pt-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="lg:pb-24">
          <h1 className="display display-xl">Get ILTIZAAM</h1>
          <p className="lead mt-5">ILTIZAAM is a phone app. Choose your phone to install it.</p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col rounded-3xl bg-background p-6 text-foreground sm:p-8">
              <h2 className="display display-md">Android</h2>
              <p className="mb-6 mt-3 text-muted-foreground">Install it from Google Play.</p>
              <a href={ANDROID_PLAY_STORE_URL} className="btn mt-auto">
                Open Google Play
              </a>
            </div>
            <div className="flex flex-col rounded-3xl bg-background p-6 text-foreground sm:p-8">
              <h2 className="display display-md">iPhone</h2>
              <p className="mb-6 mt-3 text-muted-foreground">Install it from the App Store.</p>
              {/* Goes to the contact page while NEXT_PUBLIC_IOS_APP_STORE_URL is not set. */}
              <a href={resolveIosAppStoreUrl() ?? "/contact"} className="btn mt-auto">
                Open the App Store
              </a>
            </div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <LogoShape
            color="var(--panel)"
            triangle="var(--bronze)"
            className="absolute inset-x-0 bottom-0 h-[82%] w-full"
          />
          <Zaam
            pose="excited"
            priority
            sizes="(min-width: 64rem) 380px, 320px"
            className="zaam-rise relative mx-auto h-auto w-[19rem] lg:w-[23rem]"
          />
        </div>
      </div>
    </section>
  );
}
