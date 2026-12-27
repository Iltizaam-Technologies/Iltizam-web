import type { ReactNode } from "react"
import { Zaam, type ZaamPose } from "./zaam"

/** The marigold band that opens every inner page. */
export function PageHero({
  title,
  children,
  pose,
}: {
  title: string
  children?: ReactNode
  pose?: ZaamPose
}) {
  return (
    <section className="overflow-hidden bg-field text-field-foreground">
      <div className={`wrap grid items-end gap-x-10 ${pose ? "md:grid-cols-[1.6fr_1fr]" : ""}`}>
        <div className="py-14 md:py-20">
          <h1 className="display display-xl max-w-4xl">{title}</h1>
          {children && <div className="lead mt-6 max-w-2xl">{children}</div>}
        </div>
        {pose && (
          <Zaam
            pose={pose}
            priority
            sizes="(min-width: 48rem) 340px, 1px"
            className="zaam-rise hidden h-auto max-h-[24rem] w-auto justify-self-center self-end object-contain object-bottom md:block"
          />
        )}
      </div>
    </section>
  )
}
