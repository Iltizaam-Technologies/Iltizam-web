"use client"

import { useEffect, useState } from "react"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Icon } from "./icon"
import { Empty, ErrorNote, Panel } from "./ui"

type Point = { label: string; value: number }

type ChartPanelProps = {
  title: string
  note: string
  kind: "bars" | "line"
  /** Heads of the table view, and the name of the number in the pop-up. */
  names: [label: string, value: string]
  points: Point[]
  loading: boolean
  error: string | null
  onRetry: () => void
  empty: string
  /** Fixed ends for a scale, such as a score out of 5. */
  domain?: [number, number]
  formatLabel?: (label: string) => string
}

const AXIS = { stroke: "var(--muted-foreground)", tickLine: false, axisLine: false, fontSize: 13 } as const

/** One set of numbers as a chart, or as a table for people who prefer to read them. */
export function ChartPanel({
  title,
  note,
  kind,
  names,
  points,
  loading,
  error,
  onRetry,
  empty,
  domain,
  formatLabel = (label) => label,
}: ChartPanelProps) {
  const [asTable, setAsTable] = useState(false)
  const [moves, setMoves] = useState(false)
  useEffect(() => setMoves(!window.matchMedia("(prefers-reduced-motion: reduce)").matches), [])

  const hasData = points.some((point) => point.value > 0)

  // The chart library only recognises its own parts when they are written straight inside the chart.
  const shared = [
    <CartesianGrid key="grid" vertical={false} stroke="var(--border)" />,
    <XAxis key="x" dataKey="label" {...AXIS} tickFormatter={formatLabel} minTickGap={16} tickMargin={8} />,
    <YAxis key="y" {...AXIS} width={36} allowDecimals={false} domain={domain} tickCount={domain ? 6 : 5} />,
    <Tooltip
      key="tip"
      cursor={kind === "bars" ? { fill: "var(--muted)" } : { stroke: "var(--muted-foreground)" }}
      labelFormatter={(label) => formatLabel(String(label))}
      contentStyle={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: "0.65rem",
        color: "var(--card-foreground)",
      }}
      itemStyle={{ color: "var(--card-foreground)", fontWeight: 700 }}
      labelStyle={{ color: "var(--muted-foreground)" }}
    />,
  ]
  const mark = { dataKey: "value", name: names[1], fill: "var(--chart)", isAnimationActive: moves, animationDuration: 700 }

  return (
    <Panel
      title={title}
      note={note}
      actions={
        hasData && (
          <button type="button" className="btn btn-line" aria-pressed={asTable} onClick={() => setAsTable(!asTable)}>
            <Icon name={asTable ? "chart" : "table"} />
            {asTable ? "Chart" : "Table"}
          </button>
        )
      }
    >
      {error ? (
        <ErrorNote onRetry={onRetry}>{error}</ErrorNote>
      ) : loading && !points.length ? (
        <div role="status" className="bone h-64">
          <span className="sr-only">Loading</span>
        </div>
      ) : !hasData ? (
        <Empty icon="chart">{empty}</Empty>
      ) : asTable ? (
        <div className="fade-in max-h-64 overflow-y-auto" tabIndex={0} role="group" aria-label={title}>
          <table className="w-full text-left text-[0.9375rem]">
            <thead className="sticky top-0 bg-card text-sm text-muted-foreground">
              <tr>
                <th scope="col" className="py-2 font-semibold">{names[0]}</th>
                <th scope="col" className="py-2 text-right font-semibold">{names[1]}</th>
              </tr>
            </thead>
            <tbody>
              {points.map((point) => (
                <tr key={point.label} className="border-t border-border">
                  <td className="py-2">{formatLabel(point.label)}</td>
                  <td className="py-2 text-right font-semibold tabular-nums">{point.value.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="fade-in h-64" role="img" aria-label={`${title}. The table button shows the same numbers.`}>
          <ResponsiveContainer width="100%" height="100%" debounce={60}>
            {kind === "bars" ? (
              <BarChart data={points} margin={{ top: 8, right: 0, bottom: 0, left: -8 }}>
                {shared}
                <Bar {...mark} radius={[4, 4, 0, 0]} maxBarSize={36} />
              </BarChart>
            ) : (
              <AreaChart data={points} margin={{ top: 8, right: 8, bottom: 0, left: -8 }}>
                {shared}
                <Area
                  {...mark}
                  type="monotone"
                  stroke="var(--chart)"
                  strokeWidth={2}
                  fillOpacity={0.14}
                  dot={points.length === 1 ? { r: 4, fillOpacity: 1 } : false}
                  activeDot={{ r: 5, stroke: "var(--card)", strokeWidth: 2 }}
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </Panel>
  )
}
