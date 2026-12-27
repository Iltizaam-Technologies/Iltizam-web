import type { MetadataRoute } from "next"

/** Name and icons for people who save the website to their home screen. The app itself is on /download. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ILTIZAAM",
    short_name: "ILTIZAAM",
    description: "Keep the promises you make to yourself.",
    start_url: "/",
    display: "browser",
    background_color: "#bb6e27",
    theme_color: "#bb6e27",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  }
}
