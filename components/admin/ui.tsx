"use client"

import Link from "next/link"
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react"
import { initials, type Tone } from "./format"
import { Icon, type AdminIconName } from "./icon"

export function PageHeader({ title, note, actions }: { title: string; note: string; actions?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="title text-[clamp(1.75rem,1.4rem+1.4vw,2.4rem)]">{title}</h1>
        <p className="mt-1.5 max-w-2xl text-muted-foreground">{note}</p>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  )
}

export function Panel({
  title,
  note,
  actions,
  children,
  flush,
}: {
  title: string
  note?: ReactNode
  actions?: ReactNode
  children: ReactNode
  /** For tables and lists that reach the edges. */
  flush?: boolean
}) {
  return (
    <section className="panel min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-6">
        <div className="min-w-0">
          <h2 className="text-lg font-bold">{title}</h2>
          {note && <p className="mt-0.5 text-sm text-muted-foreground">{note}</p>}
        </div>
        {actions}
      </div>
      <div className={flush ? "pt-4" : "p-5 sm:p-6"}>{children}</div>
    </section>
  )
}

const TONES: Record<Tone, string> = {
  good: "bg-[var(--good-soft)] text-[var(--good)]",
  warn: "bg-[var(--warn-soft)] text-[var(--warn)]",
  bad: "bg-[var(--bad-soft)] text-[var(--bad)]",
  brand: "bg-[color-mix(in_srgb,var(--chart)_15%,transparent)] text-foreground",
  plain: "bg-muted text-muted-foreground",
}

export function Pill({ tone = "plain", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[0.8125rem] font-semibold leading-none ${TONES[tone]}`}
    >
      {children}
    </span>
  )
}

export function Avatar({ name, large }: { name: string; large?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`cut inline-flex flex-none items-center justify-center bg-[#bb6e27] font-bold text-[#1d1411] ${
        large ? "size-16 text-xl" : "size-10 text-sm"
      }`}
    >
      {initials(name)}
    </span>
  )
}

export function ErrorNote({
  children,
  onRetry,
  className = "",
}: {
  children: ReactNode
  onRetry?: () => void
  className?: string
}) {
  return (
    <div
      role="alert"
      className={`fade-in flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl bg-[var(--bad-soft)] px-4 py-3 text-sm font-medium text-[var(--bad)] ${className}`}
    >
      <Icon name="alert" className="flex-none" />
      <span className="min-w-0 flex-1 basis-48 break-words">{children}</span>
      {onRetry && (
        <button type="button" onClick={onRetry} className="min-h-11 cursor-pointer font-bold underline underline-offset-4">
          Try again
        </button>
      )}
    </div>
  )
}

export function Empty({ icon, children }: { icon: AdminIconName; children: ReactNode }) {
  return (
    <div className="fade-in flex flex-col items-center gap-3 px-6 py-12 text-center text-muted-foreground">
      <span className="cut flex size-14 items-center justify-center bg-muted">
        <Icon name={icon} size={26} />
      </span>
      <p className="max-w-sm">{children}</p>
    </div>
  )
}

/** Grey shapes in place of text that is on its way. */
export function Bones({ rows = 4 }: { rows?: number }) {
  return (
    <div role="status" className="space-y-3">
      <span className="sr-only">Loading</span>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="bone h-5" style={{ width: `${92 - ((i * 17) % 40)}%` }} />
      ))}
    </div>
  )
}

/** Counts up to a number when it first arrives. */
function useCountUp(value: number | null): number | null {
  const [shown, setShown] = useState(value)
  const from = useRef(0)
  useEffect(() => {
    if (value === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(value)
      return
    }
    const start = performance.now()
    const first = from.current
    let frame = requestAnimationFrame(function step(now) {
      const part = Math.min(1, (now - start) / 700)
      setShown(Math.round(first + (value - first) * (1 - (1 - part) ** 3)))
      if (part < 1) frame = requestAnimationFrame(step)
      else from.current = value
    })
    return () => cancelAnimationFrame(frame)
  }, [value])
  return shown
}

export function Stat({
  icon,
  label,
  value,
  suffix = "",
  note,
  loading,
}: {
  icon: AdminIconName
  label: string
  /** null when it could not be loaded. */
  value: number | string | null
  suffix?: string
  note?: ReactNode
  loading?: boolean
}) {
  const counted = useCountUp(typeof value === "number" ? value : null)
  const text = typeof value === "number" ? `${(counted ?? 0).toLocaleString()}${suffix}` : (value ?? "—")
  return (
    <div className="panel panel-lift flex min-w-0 flex-col p-3.5 sm:p-5">
      <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <p className="text-sm font-semibold text-muted-foreground">{label}</p>
        <span className="cut flex size-9 flex-none sm:size-10 items-center justify-center bg-[#bb6e27] text-[#1d1411]">
          <Icon name={icon} />
        </span>
      </div>
      {loading ? (
        <div className="bone mt-2 h-9 w-20" />
      ) : (
        <p className="mt-1 break-words text-[1.4rem] font-bold sm:text-3xl leading-tight tabular-nums">{text}</p>
      )}
      {note && <p className="mt-2 text-[0.8125rem] text-muted-foreground">{note}</p>}
    </div>
  )
}

export function StatGrid({ children }: { children: ReactNode }) {
  return <div className="grid gap-3 min-[21rem]:grid-cols-2 sm:gap-4 xl:grid-cols-4">{children}</div>
}

export function Progress({ value, label }: { value: number; label: string }) {
  const percent = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div className="flex items-center gap-3">
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="bar min-w-16 flex-1"
      >
        <span style={{ width: `${percent}%` }} />
      </div>
      <span className="text-sm font-semibold tabular-nums">{percent}%</span>
    </div>
  )
}

/** Names on the left, answers on the right. */
export function Facts({ items }: { items: [label: string, value: ReactNode][] }) {
  return (
    <dl className="divide-y divide-border">
      {items.map(([label, value]) => (
        <div key={label} className="flex items-center justify-between gap-6 py-3 text-[0.9375rem]">
          <dt className="flex-none text-muted-foreground">{label}</dt>
          <dd className="min-w-0 break-words text-right font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: ReactNode
  children: (ids: { id: string; "aria-describedby"?: string }) => ReactNode
}) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {children({ id, "aria-describedby": hint ? `${id}-hint` : undefined })}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-[0.8125rem] text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  )
}

export function PasswordInput({
  value,
  onChange,
  ...props
}: {
  id: string
  value: string
  onChange: (value: string) => void
  autoComplete: "current-password" | "new-password"
  minLength?: number
  disabled?: boolean
  "aria-describedby"?: string
}) {
  const [shown, setShown] = useState(false)
  return (
    <div className="relative">
      <input
        {...props}
        type={shown ? "text" : "password"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
        className="field pr-12"
      />
      <button
        type="button"
        onClick={() => setShown(!shown)}
        aria-label={shown ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:text-foreground"
      >
        <Icon name={shown ? "hide" : "view"} />
      </button>
    </div>
  )
}

export type TabItem<K extends string> = { key: K; label: string }

/** Tabs with a line that slides to the one that is open. Arrow keys move between them. */
export function Tabs<K extends string>({
  label,
  items,
  value,
  onChange,
  children,
}: {
  label: string
  items: readonly TabItem<K>[]
  value: K
  onChange: (key: K) => void
  children: ReactNode
}) {
  const id = useId()
  const list = useRef<HTMLDivElement>(null)
  const [line, setLine] = useState<CSSProperties>({ opacity: 0 })

  useLayoutEffect(() => {
    const row = list.current
    if (!row) return
    const place = () => {
      const tab = row.querySelector<HTMLElement>("[aria-selected=true]")
      if (tab) setLine({ width: tab.offsetWidth, transform: `translateX(${tab.offsetLeft}px)` })
    }
    place()
    const watcher = new ResizeObserver(place)
    watcher.observe(row)
    return () => watcher.disconnect()
  }, [value])

  function onKeyDown(event: KeyboardEvent) {
    const last = items.length - 1
    const at = items.findIndex((item) => item.key === value)
    const next = { ArrowRight: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, Home: 0, End: last }[
      event.key
    ]
    if (next === undefined) return
    event.preventDefault()
    onChange(items[next].key)
    list.current?.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus()
  }

  return (
    <div>
      <div className="overflow-x-auto border-b border-border [scrollbar-width:none]">
        <div ref={list} role="tablist" aria-label={label} onKeyDown={onKeyDown} className="relative flex w-max gap-1">
          {items.map((item) => (
            <button
              key={item.key}
              id={`${id}-${item.key}`}
              type="button"
              role="tab"
              aria-selected={item.key === value}
              aria-controls={`${id}-panel`}
              tabIndex={item.key === value ? 0 : -1}
              onClick={() => onChange(item.key)}
              className={`min-h-11 cursor-pointer whitespace-nowrap rounded-t-lg px-4 text-[0.9375rem] font-semibold -outline-offset-2! transition-colors ${
                item.key === value ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-[3px] rounded-full bg-[var(--chart)] transition-[transform,width] duration-300 ease-[var(--move)]"
            style={line}
          />
        </div>
      </div>
      <div key={value} id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-${value}`} className="fade-in pt-5">
        {children}
      </div>
    </div>
  )
}

export function Pager({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  if (totalPages <= 1) return null
  const first = Math.max(1, Math.min(page - 2, totalPages - 4))
  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => first + i)
  return (
    <nav aria-label="Pages" className="flex items-center justify-center gap-2 border-t border-border p-4">
      <button
        type="button"
        className="btn btn-line btn-icon"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        <Icon name="back" />
      </button>
      <span className="px-2 text-sm text-muted-foreground sm:sr-only">
        Page {page} of {totalPages}
      </span>
      {pages.map((number) => (
        <button
          key={number}
          type="button"
          aria-label={`Page ${number}`}
          aria-current={number === page ? "page" : undefined}
          onClick={() => onChange(number)}
          className={`btn btn-icon max-sm:hidden! ${number === page ? "btn-main" : "btn-line"}`}
        >
          {number}
        </button>
      ))}
      <button
        type="button"
        className="btn btn-line btn-icon"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        <Icon name="next" />
      </button>
    </nav>
  )
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="-my-2.5 inline-block py-2.5 font-semibold text-primary underline underline-offset-4 hover:decoration-2">
      {children}
    </Link>
  )
}
