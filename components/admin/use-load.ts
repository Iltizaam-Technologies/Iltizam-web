import { useCallback, useEffect, useState } from "react"

type Loaded<T> = { data: T | null; error: string | null; loading: boolean }

/**
 * Loads something from the server, and again whenever `key` changes. While it loads again, the last
 * answer stays, so lists do not blink. A late answer to an earlier question is ignored.
 */
export function useLoad<T>(key: string, load: () => Promise<T>) {
  const [state, setState] = useState<Loaded<T>>({ data: null, error: null, loading: true })
  const [round, setRound] = useState(0)

  useEffect(() => {
    let cancelled = false
    setState((last) => ({ ...last, loading: true }))
    load()
      .then((data) => {
        if (!cancelled) setState({ data, error: null, loading: false })
      })
      .catch((err) => {
        if (cancelled) return
        const error = err instanceof Error ? err.message : "This could not be loaded. Try again."
        setState({ data: null, error, loading: false })
      })
    return () => {
      cancelled = true
    }
    // `load` is a new function on every render. `key` says when it asks for something else.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, round])

  const reload = useCallback(() => setRound((n) => n + 1), [])
  return { ...state, reload }
}
