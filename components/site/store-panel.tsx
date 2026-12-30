import type { ReactNode } from "react"
import { Zaam, type ZaamPose } from "./zaam"

type StorePanelProps = {
  name: string
  text: string
  href: string
  logo: (props: { className?: string }) => ReactNode
  pose: ZaamPose
  /** The piece of the app on the phone's screen. */
  children: ReactNode
  /** Colours: the panel itself, then the phone's screen. */
  className: string
  screen: string
  /** Which way the phone leans. */
  lean: "left" | "right"
}

/** One store: its logo and link, and ZAAM climbing out of a phone. */
export function StorePanel({
  name,
  text,
  href,
  logo: Logo,
  pose,
  children,
  className,
  screen,
  lean,
}: StorePanelProps) {
  return (
    <div className={`cut group grid grid-cols-1 sm:grid-cols-[1fr_1.1fr] ${className}`}>
      <div className="relative z-10 p-6 sm:self-center sm:py-12 sm:pl-8 sm:pr-0">
        <span
          aria-hidden="true"
          className="store-tile mb-6 flex size-[4.75rem] items-center justify-center rounded-2xl bg-white shadow-lg"
        >
          <Logo className="size-11" />
        </span>
        <h2 className="display display-lg">{name}</h2>
        <p className="mt-3 text-xl font-bold leading-snug">{text}</p>
        <a href={href} className="btn mt-7 whitespace-nowrap">
          <Logo className="size-6 shrink-0" />
          <span className="text-left leading-tight">
            <span className="block">Start Executing</span>
            <span className="block text-sm font-semibold">
              Download Iltizaam<span className="sr-only"> for {name}</span>
            </span>
          </span>
        </a>
      </div>

      <div className="relative h-[25rem] sm:h-[29rem]">
        <div
          className={`store-phone absolute -bottom-10 h-[21rem] w-[13.5rem] sm:h-[24rem] ${
            lean === "left" ? "left-[54%] [--lean:-5deg]" : "left-[47%] [--lean:5deg]"
          }`}
        >
          <div className={`absolute inset-0 rounded-[2.5rem] border-[0.6rem] border-black shadow-[0_0_0_2px_#6b625c] ${screen}`} />
          <Zaam
            pose={pose}
            priority
            sizes="300px"
            className="zaam-rise absolute bottom-[9.5rem] left-1/2 h-[14.5rem] w-auto max-w-none -translate-x-1/2 sm:bottom-[10.5rem] sm:h-[16.5rem]"
          />
          <div className="absolute -inset-x-3 bottom-14 [&_.app]:p-4 [&_.text-4xl]:text-3xl [&_.text-lg]:text-base">{children}</div>
        </div>
      </div>
    </div>
  )
}
