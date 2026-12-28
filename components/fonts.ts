import { Archivo, Lora } from "next/font/google"

export const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
})

/** Headlines only. */
export const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: "700",
})
