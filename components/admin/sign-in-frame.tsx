import type { ReactNode } from "react"
import { BrandLogo } from "../brand-logo"
import { LogoShape } from "../site/logo-shape"
import { SiteThemeToggle } from "../site/site-theme-toggle"
import { Zaam, type ZaamPose } from "../site/zaam"

/** The login and password pages: the form, with ZAAM next to it where there is room. */
export function SignInFrame({ title, note, pose, children }: { title: string; note: string; pose: ZaamPose; children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="sidebar relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between">
        <div className="relative z-10 p-10 xl:p-14">
          <BrandLogo priority size={44} textClassName="text-xl font-bold tracking-wide text-foreground" />
          <p className="title fade-in mt-10 max-w-md text-[clamp(2rem,1.2rem+2vw,3rem)]">Everything behind the promises.</p>
        </div>
        <LogoShape
          className="absolute -bottom-24 left-[12%] h-[30rem] w-[76%]"
          color="#bb6e27"
          triangle="#9c5417"
        />
        <Zaam
          key={pose}
          pose={pose}
          sizes="28rem"
          priority
          className="row-in relative z-10 mx-auto block h-[min(30rem,58dvh)] w-auto object-contain object-bottom"
        />
      </div>

      <main className="flex flex-col px-5 py-4 sm:px-8">
        <div className="flex justify-end">
          <SiteThemeToggle />
        </div>
        <div className="arrive mx-auto flex w-full max-w-[26rem] flex-1 flex-col justify-center py-8">
          <div className="mb-8 lg:hidden">
            <BrandLogo priority size={48} textClassName="text-xl font-bold tracking-wide" />
          </div>
          <h1 className="title text-4xl">{title}</h1>
          <p role="status" className="mb-8 mt-2 text-muted-foreground">
            {note}
          </p>
          {children}
        </div>
        <p className="text-center text-[0.8125rem] text-muted-foreground">
          © 2026 Iltizaam Technologies LLC. All rights reserved.
        </p>
      </main>
    </div>
  )
}
