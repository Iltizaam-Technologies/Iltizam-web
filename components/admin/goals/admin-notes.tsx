"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"
import { ErrorNote, Field, Panel } from "../ui"
import { formatDraftSavedAt, readBrowserDraft, writeBrowserDraft } from "./browser-draft"

export function AdminNotes({ goalId }: { goalId: string }) {
  const storageKey = `iltizam.admin.goalNotes.${goalId || "unknown"}`
  const [notes, setNotes] = useState("")
  const [savedAt, setSavedAt] = useState<string | null>(null)
  const [dirty, setDirty] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    const stored = readBrowserDraft<unknown>(storageKey)
    const found = stored && typeof stored.value === "string"
    setNotes(found ? (stored.value as string) : "")
    setSavedAt(found ? stored.savedAt : null)
    setDirty(false)
  }, [storageKey])

  function save() {
    try {
      setSavedAt(writeBrowserDraft(storageKey, notes).savedAt)
      setDirty(false)
      setSaveError(null)
      toast.success("Note saved in this browser.")
    } catch {
      setSaveError("Could not save this note in the browser.")
    }
  }

  return (
    <Panel title="Your notes" note="Only kept in this browser. Other admins cannot see them.">
      <Field label="Note about this goal" hint={dirty ? "Not saved yet." : formatDraftSavedAt(savedAt)}>
        {(ids) => (
          <textarea
            {...ids}
            className="field"
            rows={5}
            value={notes}
            onChange={(event) => {
              setNotes(event.target.value)
              setDirty(true)
              setSaveError(null)
            }}
          />
        )}
      </Field>
      {saveError && <ErrorNote className="mt-4">{saveError}</ErrorNote>}
      <button type="button" className="btn btn-main mt-4 max-sm:w-full" onClick={save} disabled={!dirty}>
        Save note
      </button>
    </Panel>
  )
}
