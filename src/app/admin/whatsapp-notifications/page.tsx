"use client"

import { useState, type FormEvent } from "react"
import { toast } from "sonner"
import { BrandLogo } from "../../../../components/brand-logo"
import { Icon } from "../../../../components/admin/icon"
import { DeliveryLog } from "../../../../components/admin/notifications/delivery-log"
import { NotificationHistory } from "../../../../components/admin/notifications/history"
import { Confirm, Popup } from "../../../../components/admin/overlay"
import { Field, PageHeader, Panel, Tabs } from "../../../../components/admin/ui"
import { broadcastNotification, type BroadcastPayload } from "@/lib/admin-api"

type Audience = BroadcastPayload["audience"]

const AUDIENCES: Record<Audience, { label: string; who: string }> = {
  all: { label: "Everyone", who: "everyone with an account" },
  free: { label: "People on the free plan", who: "everyone on the free plan" },
  subscribed: { label: "Subscribers", who: "every subscriber" },
  admins: { label: "Admins", who: "admins only" },
}

const TABS = [
  { key: "history", label: "Sent" },
  { key: "log", label: "Delivery log" },
] as const

const WHATSAPP_SETTINGS = ["WHATSAPP_TOKEN", "WHATSAPP_PHONE_NUMBER_ID", "WHATSAPP_TEMPLATE_NAME", "WHATSAPP_VERIFY_TOKEN"]

export default function NotificationsPage() {
  const [title, setTitle] = useState("")
  const [message, setMessage] = useState("")
  const [audience, setAudience] = useState<Audience>("all")
  const [confirming, setConfirming] = useState(false)
  const [showSetup, setShowSetup] = useState(false)
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("history")
  /** Goes up after sending, so the lists load again. */
  const [sentCount, setSentCount] = useState(0)

  function review(event: FormEvent) {
    event.preventDefault()
    if (title.trim() && message.trim()) setConfirming(true)
  }

  async function send() {
    const result = await broadcastNotification({ title: title.trim(), body: message.trim(), audience })
    setTitle("")
    setMessage("")
    setSentCount((n) => n + 1)
    toast.success(result.message ?? "Notification sent.")
  }

  return (
    <>
      <PageHeader
        title="Notifications"
        note="Send a message to people's phones, and to WhatsApp for those who turned it on."
        actions={
          <button type="button" className="btn btn-line" onClick={() => setShowSetup(true)}>
            <Icon name="settings" />
            WhatsApp setup
          </button>
        }
      />

      <Panel title="New notification">
        <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
          <form onSubmit={review} className="space-y-5">
            <Field label="Title">
              {(ids) => (
                <input {...ids} className="field" value={title} onChange={(e) => setTitle(e.target.value)} required />
              )}
            </Field>
            <Field label="Message">
              {(ids) => (
                <textarea
                  {...ids}
                  className="field"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              )}
            </Field>
            <Field label="Who gets it">
              {(ids) => (
                <select {...ids} className="field" value={audience} onChange={(e) => setAudience(e.target.value as Audience)}>
                  {Object.entries(AUDIENCES).map(([value, { label }]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <button type="submit" className="btn btn-main max-sm:w-full" disabled={!title.trim() || !message.trim()}>
              <Icon name="send" />
              Review and send
            </button>
          </form>
          <div>
            <p className="mb-1.5 text-sm font-semibold">Preview</p>
            <div className="sidebar rounded-2xl p-4">
              <NotificationPreview title={title} message={message} />
            </div>
          </div>
        </div>
      </Panel>

      <section className="panel overflow-hidden p-5 sm:p-6" aria-label="What was sent">
        <Tabs label="What was sent" items={TABS} value={tab} onChange={setTab}>
          {tab === "history" ? <NotificationHistory key={sentCount} /> : <DeliveryLog key={sentCount} />}
        </Tabs>
      </section>

      <Confirm
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Send this notification?"
        confirmLabel="Send now"
        busyLabel="Sending…"
        onConfirm={send}
      >
        <p>
          It goes to <strong className="text-foreground">{AUDIENCES[audience].who}</strong> right away. It cannot be taken
          back.
        </p>
        <div className="sidebar rounded-2xl p-4">
          <NotificationPreview title={title} message={message} />
        </div>
      </Confirm>

      <Popup open={showSetup} onClose={() => setShowSetup(false)} title="WhatsApp setup">
        <div className="space-y-4">
          <p>
            WhatsApp messages are sent through Meta&apos;s Cloud API. These settings live on the server, so this page cannot
            show or change them:
          </p>
          <ul className="space-y-2 rounded-xl bg-muted p-4 font-mono text-sm">
            {WHATSAPP_SETTINGS.map((name) => (
              <li key={name} className="break-all">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </Popup>
    </>
  )
}

/** Roughly how it looks on a phone. */
function NotificationPreview({ title, message }: { title: string; message: string }) {
  return (
    <div className="flex gap-3 rounded-xl bg-muted p-3.5 text-foreground">
      <BrandLogo size={36} href={null} showText={false} label="" className="flex-none self-start" />
      <div className="min-w-0 flex-1 text-[0.9375rem]">
        <p className="flex justify-between gap-3 text-[0.8125rem] text-muted-foreground">
          <span>ILTIZAAM</span>
          <span>now</span>
        </p>
        <p className="mt-0.5 break-words font-bold">{title.trim() || "Title"}</p>
        <p className="line-clamp-6 whitespace-pre-wrap break-words">{message.trim() || "Your message"}</p>
      </div>
    </div>
  )
}
