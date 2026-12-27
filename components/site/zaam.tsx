import type { StaticImageData } from "next/image"
import angry from "@/assets/zaam/angry.avif"
import angrySmall from "@/assets/zaam/angry-small.avif"
import angryWebp from "@/assets/zaam/angry.webp"
import armsWink from "@/assets/zaam/arms-wink.avif"
import armsWinkSmall from "@/assets/zaam/arms-wink-small.avif"
import armsWinkWebp from "@/assets/zaam/arms-wink.webp"
import cheering from "@/assets/zaam/cheering.avif"
import cheeringSmall from "@/assets/zaam/cheering-small.avif"
import cheeringWebp from "@/assets/zaam/cheering.webp"
import confident from "@/assets/zaam/confident.avif"
import confidentSmall from "@/assets/zaam/confident-small.avif"
import confidentWebp from "@/assets/zaam/confident.webp"
import encouraging from "@/assets/zaam/encouraging.avif"
import encouragingSmall from "@/assets/zaam/encouraging-small.avif"
import encouragingWebp from "@/assets/zaam/encouraging.webp"
import excited from "@/assets/zaam/excited.avif"
import excitedSmall from "@/assets/zaam/excited-small.avif"
import excitedWebp from "@/assets/zaam/excited.webp"
import focus from "@/assets/zaam/focus.avif"
import focusSmall from "@/assets/zaam/focus-small.avif"
import focusWebp from "@/assets/zaam/focus.webp"
import thinking from "@/assets/zaam/thinking.avif"
import thinkingSmall from "@/assets/zaam/thinking-small.avif"
import thinkingWebp from "@/assets/zaam/thinking.webp"
import thumbsUp from "@/assets/zaam/thumbs-up.avif"
import thumbsUpSmall from "@/assets/zaam/thumbs-up-small.avif"
import thumbsUpWebp from "@/assets/zaam/thumbs-up.webp"
import waving from "@/assets/zaam/waving.avif"
import wavingSmall from "@/assets/zaam/waving-small.avif"
import wavingWebp from "@/assets/zaam/waving.webp"
import wink from "@/assets/zaam/wink.avif"
import winkSmall from "@/assets/zaam/wink-small.avif"
import winkWebp from "@/assets/zaam/wink.webp"

/** Each pose at two sizes, and once more for browsers that cannot show AVIF. */
const POSES = {
  angry: [angry, angrySmall, angryWebp],
  armsWink: [armsWink, armsWinkSmall, armsWinkWebp],
  cheering: [cheering, cheeringSmall, cheeringWebp],
  confident: [confident, confidentSmall, confidentWebp],
  encouraging: [encouraging, encouragingSmall, encouragingWebp],
  excited: [excited, excitedSmall, excitedWebp],
  focus: [focus, focusSmall, focusWebp],
  thinking: [thinking, thinkingSmall, thinkingWebp],
  thumbsUp: [thumbsUp, thumbsUpSmall, thumbsUpWebp],
  waving: [waving, wavingSmall, wavingWebp],
  wink: [wink, winkSmall, winkWebp],
} satisfies Record<string, [large: StaticImageData, small: StaticImageData, fallback: StaticImageData]>

export type ZaamPose = keyof typeof POSES

type ZaamProps = {
  pose: ZaamPose
  className?: string
  /** Widths the picture is shown at, so phones download a small one. */
  sizes: string
  priority?: boolean
  /** Leave empty when the picture only decorates the text next to it. */
  alt?: string
}

/**
 * ZAAM, the coach from the app. Pictures end at the waist, so stand them on an edge.
 * The files are already as small as they get, so they skip Next's image server and its wait.
 */
export function Zaam({ pose, className = "", sizes, priority, alt = "" }: ZaamProps) {
  const [large, small, fallback] = POSES[pose]
  return (
    <picture className="contents">
      {/* Hidden, or it would take up a cell of its own when the parent is a grid. */}
      <source
        className="hidden"
        type="image/avif"
        srcSet={`${small.src} ${small.width}w, ${large.src} ${large.width}w`}
        sizes={sizes}
      />
      <img
        data-zaam=""
        src={fallback.src}
        width={large.width}
        height={large.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
      />
    </picture>
  )
}
