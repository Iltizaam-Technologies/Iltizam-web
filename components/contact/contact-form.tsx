"use client"

import type React from "react"

import { useState } from "react"
import { CircleAlert, CircleCheck } from "lucide-react"
import { celebrate } from "../site/effects"

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.iltizaamai.com.ng"

export function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setError(null)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    setError(null)
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        const msg = (data as { error?: { message?: string }; message?: string })?.error?.message ?? (data as { message?: string })?.message ?? "Something went wrong."
        setError(msg)
        return
      }
      setSubmitted(true)
      celebrate(form.querySelector("button"))
      setFormData({ fullName: "", email: "", subject: "", message: "" })
      setTimeout(() => setSubmitted(false), 5000)
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Field label="Full Name" id="fullName">
        <input
          id="fullName"
          type="text"
          name="fullName"
          autoComplete="name"
          value={formData.fullName}
          onChange={handleChange}
          required
          className="field-input"
        />
      </Field>

      <Field label="Email" id="email">
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="field-input"
        />
      </Field>

      <Field label="Subject" id="subject">
        <input
          id="subject"
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="field-input"
          placeholder="How can we help?"
        />
      </Field>

      <Field label="Message" id="message">
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={6}
          className="field-input resize-y"
          placeholder="Tell us more about your inquiry..."
        />
      </Field>

      {error && (
        <p role="alert" className="notice notice-error">
          <CircleAlert size={20} aria-hidden="true" />
          {error}
        </p>
      )}

      <button type="submit" disabled={loading} className="btn w-full sm:w-auto sm:min-w-48">
        {loading ? "Sending…" : "Send Message"}
      </button>

      <div role="status">
        {submitted && (
          <p className="notice">
            <CircleCheck size={20} className="text-primary" aria-hidden="true" />
            Thank you for your message! We&apos;ll get back to you soon.
          </p>
        )}
      </div>
    </form>
  )
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-bold">
        {label}
      </label>
      {children}
    </div>
  )
}
