import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { JournalPiece, ScorePiece } from "../../../../components/site/app-pieces";
import { AppStoreLogo, GooglePlayLogo } from "../../../../components/site/store-logos";
import { StorePanel } from "../../../../components/site/store-panel";
import { Zaam, type ZaamPose } from "../../../../components/site/zaam";
import {
  ANDROID_PLAY_STORE_URL,
  resolveIosAppStoreUrl,
  storeRedirectUrl,
} from "@/lib/store-links";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Download ILTIZAAM",
  description: "Get ILTIZAAM for Android and iPhone. Make a promise, keep it, and let ZAAM, your AI coach, hold you to it.",
  alternates: { canonical: "/download" },
};

const STEPS: { pose: ZaamPose; height: string; title: string; text: string }[] = [
  {
    pose: "waving",
    height: "h-48 lg:h-56",
    title: "Meet ZAAM",
    text: "Say who you are, what you struggle with and how your coach should talk to you.",
  },
  {
    pose: "thinking",
    height: "h-52 lg:h-64",
    title: "Make a promise",
    text: "Pick one thing to keep your word on today. Small is fine.",
  },
  {
    pose: "cheering",
    height: "h-56 lg:h-72",
    title: "Keep it",
    text: "Mark it kept, then come back tomorrow and do it again.",
  },
];

export default async function DownloadPage() {
  const store = storeRedirectUrl((await headers()).get("user-agent"));
  if (store) redirect(store);

  return (
    <>
      <section className="bg-field pb-16 pt-14 text-field-foreground md:pb-24 md:pt-20">
        <div className="wrap">
          <h1 className="display display-xl">Put ZAAM in your pocket</h1>
          <p className="lead mt-5">Get ILTIZAAM on your phone. It is free to start.</p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:mt-14 xl:grid-cols-2">
            <StorePanel
              name="Android"
              text="Install it from Google Play."
              action="Open Google Play"
              href={ANDROID_PLAY_STORE_URL}
              logo={GooglePlayLogo}
              pose="excited"
              lean="left"
              className="on-dark bg-panel"
              screen="bg-marigold"
            >
              <JournalPiece />
            </StorePanel>
            {/* Goes to the contact page while NEXT_PUBLIC_IOS_APP_STORE_URL is not set. */}
            <StorePanel
              name="iPhone"
              text="Install it from the App Store."
              action="Open the App Store"
              href={resolveIosAppStoreUrl() ?? "/contact"}
              logo={AppStoreLogo}
              pose="armsWink"
              lean="right"
              className="bg-bronze text-white [--button-foreground:#fff] [--button-hover:#3a2a23] [--button:var(--ink)] [--ring:#fff]"
              screen="bg-[#f8efe2]"
            >
              <ScorePiece />
            </StorePanel>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="display display-lg">Your first day with it</h2>
          <ol className="mt-12 grid gap-12 md:grid-cols-3 md:items-end md:gap-0">
            {STEPS.map(({ pose, height, title, text }) => (
              <li key={pose}>
                <div className="flex justify-center border-b-4 border-marigold">
                  <Zaam pose={pose} sizes="280px" className={`${height} w-auto`} />
                </div>
                <div className="pt-6 md:min-h-40 md:pr-10">
                  <h3 className="display display-md">{title}</h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
