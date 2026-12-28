"use client"

import { useState, type CSSProperties, type ReactNode } from "react"
import { Icon, type AdminIconName } from "./icon"
import { Popup } from "./overlay"
import { Bones, Empty, Pager } from "./ui"

export type Column<T> = { head: string; cell: (row: T) => ReactNode; className?: string }

type DataTableProps<T> = {
  /** Says what the table lists, for screen readers. */
  label: string
  rows: T[]
  rowKey: (row: T) => string
  /** The first column names the row: it is the button that opens it, and the heading on phones. */
  columns: [Column<T>, ...Column<T>[]]
  onOpen?: (row: T) => void
  loading?: boolean
  empty: string
  emptyIcon: AdminIconName
  pager?: { page: number; totalPages: number; onChange: (page: number) => void }
}

/**
 * A table where there is room for one, and cards where there is not. It goes by its own width and not the
 * screen's, because opening the sidebar changes how much room there is.
 */
export function DataTable<T>({
  label,
  rows,
  rowKey,
  columns,
  onOpen,
  loading,
  empty,
  emptyIcon,
  pager,
}: DataTableProps<T>) {
  const [first, ...rest] = columns
  const delay = (index: number) => ({ "--i": index }) as CSSProperties

  if (!rows.length) {
    return loading ? (
      <div className="px-5 pb-6 sm:px-6">
        <Bones rows={6} />
      </div>
    ) : (
      <Empty icon={emptyIcon}>{empty}</Empty>
    )
  }

  const name = (row: T) =>
    onOpen ? (
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onOpen(row)
        }}
        className="block w-full cursor-pointer rounded-md text-left font-semibold"
      >
        {first.cell(row)}
      </button>
    ) : (
      <div className="font-semibold">{first.cell(row)}</div>
    )

  return (
    <div className="@container">
      <div aria-busy={loading} className={`transition-opacity duration-200 ${loading ? "opacity-50" : ""}`}>
        <div className="hidden overflow-x-auto @3xl:block">
          <table aria-label={label} className="w-full text-left text-[0.9375rem]">
            <thead>
              <tr className="border-y border-border bg-muted text-sm">
                {columns.map((column) => (
                  <th key={column.head} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold first:pl-6 last:pr-6">
                    {column.head}
                  </th>
                ))}
                {onOpen && <td className="w-10" />}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr
                  key={rowKey(row)}
                  style={delay(index)}
                  onClick={onOpen && (() => onOpen(row))}
                  className={`row-in group border-b border-border last:border-b-0 ${onOpen ? "cursor-pointer transition-colors hover:bg-muted/60" : ""}`}
                >
                  <td className="py-3 pl-6 pr-4">{name(row)}</td>
                  {rest.map((column) => (
                    <td key={column.head} className={`px-4 py-3 last:pr-6 ${column.className ?? ""}`}>
                      {column.cell(row)}
                    </td>
                  ))}
                  {onOpen && (
                    <td className="pr-4 text-muted-foreground">
                      <Icon name="next" className="transition-transform group-hover:translate-x-1" />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul aria-label={label} className="divide-y divide-border border-t border-border @3xl:hidden">
          {rows.map((row, index) => (
            <li
              key={rowKey(row)}
              style={delay(index)}
              onClick={onOpen && (() => onOpen(row))}
              className={`row-in flex items-start gap-3 px-5 py-4 sm:px-6 ${onOpen ? "cursor-pointer active:bg-muted" : ""}`}
            >
              <div className="min-w-0 flex-1">
                {name(row)}
                <dl className="mt-3 space-y-2 text-sm">
                  {rest.map((column) => (
                    <div key={column.head} className="flex items-center justify-between gap-4">
                      <dt className="flex-none text-muted-foreground">{column.head}</dt>
                      <dd className="min-w-0 max-w-[65%] break-words text-right">{column.cell(row)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {onOpen && <Icon name="next" className="mt-2.5 flex-none text-muted-foreground" />}
            </li>
          ))}
        </ul>
      </div>
      {pager && <Pager {...pager} />}
    </div>
  )
}

export type Filter = {
  label: string
  value: string
  onChange: (value: string) => void
  /** The first one means "no filter". */
  options: [value: string, label: string][]
}

/** Search and filters in one row. On phones the filters move into a pop-up. */
export function FilterBar({
  search,
  onSearch,
  placeholder,
  filters,
}: {
  search?: string
  onSearch?: (value: string) => void
  placeholder?: string
  filters: Filter[]
}) {
  const [open, setOpen] = useState(false)
  const active = filters.filter((filter) => filter.value !== filter.options[0][0]).length

  const selects = (withLabels: boolean) =>
    filters.map((filter) => (
      <label key={filter.label} className="block">
        <span className={withLabels ? "mb-1.5 block text-sm font-semibold" : "sr-only"}>{filter.label}</span>
        <select className="field" value={filter.value} onChange={(event) => filter.onChange(event.target.value)}>
          {filter.options.map(([value, text]) => (
            <option key={value} value={value}>
              {text}
            </option>
          ))}
        </select>
      </label>
    ))

  function reset() {
    onSearch?.("")
    filters.forEach((filter) => filter.onChange(filter.options[0][0]))
  }

  return (
    <div className="flex items-center gap-2 px-5 sm:px-6">
      {onSearch && (
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search</span>
          <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder={placeholder}
            className="field pl-10"
          />
        </label>
      )}
      <div className="hidden gap-2 md:flex">
        {selects(false)}
        {(active > 0 || search) && (
          <button type="button" className="btn btn-line fade-in" onClick={reset}>
            Reset
          </button>
        )}
      </div>
      <button type="button" className="btn btn-line md:hidden" onClick={() => setOpen(true)}>
        <Icon name="filter" />
        <span className={onSearch ? "max-[24rem]:sr-only" : ""}>Filters</span>
        {active > 0 && (
          <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
            {active}
          </span>
        )}
      </button>
      <Popup
        open={open}
        onClose={() => setOpen(false)}
        title="Filters"
        footer={
          <>
            <button type="button" className="btn btn-line" onClick={reset} disabled={!active && !search}>
              Reset
            </button>
            <button type="button" className="btn btn-main" onClick={() => setOpen(false)}>
              Show results
            </button>
          </>
        }
      >
        <div className="space-y-4">{selects(true)}</div>
      </Popup>
    </div>
  )
}
