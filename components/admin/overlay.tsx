"use client"

import * as AlertDialog from "@radix-ui/react-alert-dialog"
import * as Dialog from "@radix-ui/react-dialog"
import { useRef, useState, type ReactNode } from "react"
import { Icon } from "./icon"
import { ErrorNote } from "./ui"

/** Pop-ups are drawn inside .admin instead of at the end of the page, so they get its colours and fonts. */
export const overlayRoot = () => (typeof document === "undefined" ? null : document.getElementById("admin"))

/** Gives the focus back to what opened a pop-up. The library only does this for its own buttons. */
export function useReturnFocus() {
  const opener = useRef<Element | null>(null)
  return {
    onOpenAutoFocus: () => {
      opener.current = document.activeElement
    },
    onCloseAutoFocus: (event: Event) => {
      event.preventDefault()
      // What opened it can be gone by now, such as a report that was just dealt with.
      const back = opener.current?.isConnected ? opener.current : document.getElementById("admin-main")
      if (back instanceof HTMLElement) back.focus({ preventScroll: true })
    },
  }
}

type PopupProps = {
  open: boolean
  onClose: () => void
  title: string
  /** Read out with the title, and shown under it. */
  note?: ReactNode
  children: ReactNode
  /** Buttons that stay in view while the rest scrolls. */
  footer?: ReactNode
  kind?: "modal" | "drawer"
}

/** A modal for doing one thing, or a drawer for a closer look. Both come up from the bottom on phones. */
export function Popup({ open, onClose, title, note, children, footer, kind = "modal" }: PopupProps) {
  const returnFocus = useReturnFocus()
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal container={overlayRoot()}>
        <Dialog.Overlay className="shade" />
        <Dialog.Content
          data-panel=""
          className={`popup popup-${kind}`}
          {...returnFocus}
          {...(note ? null : { "aria-describedby": undefined })}
        >
          <div className="flex items-start gap-3 border-b border-border py-4 pl-5 pr-3 sm:pl-6">
            <div className="min-w-0 flex-1 pt-1.5">
              <Dialog.Title className="title break-words text-xl">{title}</Dialog.Title>
              {note && (
                <Dialog.Description asChild>
                  <div className="mt-1 text-sm text-muted-foreground">{note}</div>
                </Dialog.Description>
              )}
            </div>
            <Dialog.Close className="btn btn-icon" aria-label="Close">
              <Icon name="close" />
            </Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">{children}</div>
          {footer && (
            <div className="flex flex-col-reverse gap-2 border-t border-border px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:flex-row sm:justify-end sm:px-6">
              {footer}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

type ConfirmProps = {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  confirmLabel: string
  busyLabel: string
  danger?: boolean
  /** The pop-up closes when this finishes, and stays open with the reason when it fails. */
  onConfirm: () => Promise<void>
}

/** Asks before something that other people will notice. Only its buttons or Escape close it. */
export function Confirm({ open, onClose, title, children, confirmLabel, busyLabel, danger, onConfirm }: ConfirmProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const returnFocus = useReturnFocus()

  function close() {
    if (busy) return
    setError(null)
    onClose()
  }

  async function confirm() {
    setBusy(true)
    setError(null)
    try {
      await onConfirm()
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : "That did not work. Try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <AlertDialog.Root open={open} onOpenChange={(next) => !next && close()}>
      <AlertDialog.Portal container={overlayRoot()}>
        <AlertDialog.Overlay className="shade" />
        <AlertDialog.Content data-panel="" className="popup popup-modal" {...returnFocus}>
          <div className="min-h-0 overflow-y-auto px-5 pt-6 sm:px-6">
            <AlertDialog.Title className="title text-xl">{title}</AlertDialog.Title>
            <AlertDialog.Description asChild>
              <div className="mt-2 space-y-3 text-[0.9375rem] text-muted-foreground">{children}</div>
            </AlertDialog.Description>
            {error && <ErrorNote className="mt-4">{error}</ErrorNote>}
          </div>
          <div className="flex flex-col-reverse gap-2 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-6 sm:flex-row sm:justify-end sm:px-6">
            <AlertDialog.Cancel className="btn btn-line" disabled={busy}>
              Cancel
            </AlertDialog.Cancel>
            <button
              type="button"
              className={`btn ${danger ? "btn-danger" : "btn-main"}`}
              onClick={() => void confirm()}
              disabled={busy}
            >
              {busy && <span className="spinner" />}
              {busy ? busyLabel : confirmLabel}
            </button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}

/** Keeps the last thing a pop-up showed, so it does not go blank while it closes. */
export function useLast<T>(value: T | null): T | null {
  const [last, setLast] = useState(value)
  if (value !== null && value !== last) setLast(value)
  return value ?? last
}
