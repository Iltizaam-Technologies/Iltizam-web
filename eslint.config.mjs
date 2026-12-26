import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

const config = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Off: it flags every admin page that shows a loading state and then fetches.
      // That pattern works; changing it means rewriting how those pages load data.
      "react-hooks/set-state-in-effect": "off",
    },
  },
  { ignores: [".next/**", "out/**", "build/**", "deploy/**", "next-env.d.ts"] },
]

export default config
