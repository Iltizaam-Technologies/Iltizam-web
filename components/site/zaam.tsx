import Image, { type StaticImageData } from "next/image"
import angry from "../../public/zaam/angry.webp"
import armsWink from "../../public/zaam/arms-wink.webp"
import cheering from "../../public/zaam/cheering.webp"
import confident from "../../public/zaam/confident.webp"
import encouraging from "../../public/zaam/encouraging.webp"
import excited from "../../public/zaam/excited.webp"
import focus from "../../public/zaam/focus.webp"
import thinking from "../../public/zaam/thinking.webp"
import thumbsUp from "../../public/zaam/thumbs-up.webp"
import waving from "../../public/zaam/waving.webp"
import wink from "../../public/zaam/wink.webp"

const POSES = { angry, armsWink, cheering, confident, encouraging, excited, focus, thinking, thumbsUp, waving, wink } satisfies Record<
  string,
  StaticImageData
>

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

/** ZAAM, the coach from the app. Pictures end at the waist, so stand them on an edge. */
export function Zaam({ pose, className = "", sizes, priority, alt = "" }: ZaamProps) {
  return <Image data-zaam="" src={POSES[pose]} alt={alt} sizes={sizes} priority={priority} className={className} />
}
