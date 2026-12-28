import Link from "next/link"
import { Mail, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "../privacy-terms/legal-parts"
import { LEGAL } from "../privacy-terms/legal-constants"

const DELETION_STEPS = [
  "Open the ILTIZAAM app on your device.",
  "Sign in to your account.",
  "Tap the Profile tab in the bottom navigation.",
  "Scroll to the Account section.",
  'Tap "Delete account".',
  'Review the warning, then tap "Delete permanently" to confirm.',
]

const REMOVED_DATA = [
  "User profile and account information",
  "Saved preferences and notification settings",
  "Goals, tasks, habits, and completion history",
  "Journal entries and reflections",
  "Financial goals and related data",
  "Community posts, comments, and likes",
  "In-app notifications and push notification tokens",
  "AI coaching chats and the notes about them, which are kept only on your phone",
]

export function DeleteAccountContent() {
  return (
    <div className="space-y-12">
      {/* Introduction */}
      <Card>
        <CardHeader>
          <CardTitle as="h2">Account deletion in the app</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            <strong className="text-foreground">{LEGAL.appName}</strong> allows every user to permanently delete
            their account directly from within the mobile application — no email request required.
          </p>
          <p>
            This page explains how deletion works, what data is removed, and how to get help. It is published to
            meet{" "}
            <a
              href="https://support.google.com/googleplay/android-developer/answer/13327111"
              className="link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Play&apos;s Account Deletion policy
            </a>{" "}
            and to help users understand the process before they delete their account.
          </p>
        </CardContent>
      </Card>

      {/* How to delete */}
      <Card>
        <CardHeader>
          <CardTitle as="h2">How to delete your account</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-4">
            {DELETION_STEPS.map((step, index) => (
              <li key={step} className="flex gap-4">
                <span className="display flex size-10 shrink-0 items-center justify-center rounded-xl rounded-bl-none bg-marigold text-xl text-ink">
                  {index + 1}
                </span>
                <p className="pt-1.5 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
          <p className="notice mt-6">
            After confirmation, your account is deleted immediately and you are signed out on that device.
          </p>
        </CardContent>
      </Card>

      {/* What happens after */}
      <Card>
        <CardHeader>
          <CardTitle as="h2">What happens after deletion</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            Account deletion is <strong className="text-foreground">permanent</strong> and cannot be undone. The
            following data associated with your account is removed:
          </p>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {REMOVED_DATA.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border-b border-border py-3"
              >
                <Trash2 className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="text-muted-foreground leading-relaxed">
            If you have an active Pro subscription, deleting your account cancels it with Whop immediately, so
            you will not be charged again. If the subscription cannot be cancelled at that moment, your account
            is kept and you are asked to try again.
          </p>

          <div className="rounded-2xl bg-marigold/25 p-5 sm:p-6">
            <div>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p className="text-lg font-bold text-foreground">Data we may retain</p>
                <p>
                  We may retain limited information where required by applicable law or for legitimate security and
                  fraud-prevention purposes. Any retained information is stored only for the period required by law
                  or legitimate business obligations (for example, payment records processed by Whop may be kept
                  as required for tax, accounting, or dispute resolution).
                </p>
                <p>
                  Messages you sent through our website contact form are not linked to your account, so deleting your
                  account does not remove them. We keep those messages, backups and server logs for 60 days.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Need help */}
      <Card>
        <CardHeader>
          <CardTitle as="h2">Need help?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            If you cannot access the app or need assistance with account deletion, contact our support team. Include
            the email address associated with your account so we can verify your request.
          </p>
          <a
            href={`mailto:${LEGAL.email}?subject=Account%20Deletion%20Support`}
            className="btn btn-line max-w-full text-foreground"
          >
            <Mail className="size-5 shrink-0" aria-hidden="true" />
            {LEGAL.email}
          </a>
          <p>
            See also our{" "}
            <Link href="/privacy-policy" className="link">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/privacy-terms#terms" className="link">
              Terms of Use
            </Link>
            .
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
