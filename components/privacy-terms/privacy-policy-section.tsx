import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./legal-parts"
import { LEGAL } from "./legal-constants"

/** Keep in step with what the backend really sends to each service. */
const SERVICE_PROVIDERS = [
  {
    name: "Groq",
    purpose: "AI coach replies, chat notes, web search and task suggestions",
    shared:
      "When you message the AI coach, we send Groq your message, recent messages from the same chat, and what the coach needs to know you: the answers you gave when you joined (such as your personality type, main struggle, main life focus, coaching style and biggest distraction), your commitment statement, your goals, tasks, habits and savings goals (including their names, descriptions, dates, amounts and progress), your focus session totals, your recent moods, and your local date and time. We also send short notes about your earlier chats, the titles of recent chats, and parts of earlier chats that fit your message. To make those notes, we send Groq your earlier chats. We do not send Groq the text of your journal entries. If the coach needs a fact from the internet, Groq runs a web search through its search provider, Exa. That search is a separate request that does not include your account information, records or chats, and the coach is told to keep personal details out of the question. When you ask for task suggestions, we send the goal's title, description and category, and the tasks already on it.",
  },
  {
    name: "Meta (WhatsApp)",
    purpose: "WhatsApp reminders",
    shared:
      "If you save a phone number and WhatsApp notifications are on, we send Meta your phone number and the text of each reminder or announcement. Meta tells us whether the message was delivered or read. Saving a number does not turn WhatsApp notifications on. You choose that yourself. You can turn them off in your Profile.",
  },
  {
    name: "Expo",
    purpose: "push notifications",
    shared:
      "We send Expo your device's push notification token and the text of each notification. Expo passes it to Google (Android) or Apple (iPhone) for delivery to your device.",
  },
  {
    name: "Resend",
    purpose: "email delivery",
    shared:
      "When you confirm your email address or ask to reset your password, we send Resend your email address and the email with your code. If you use the contact form on our website, your name, email address, subject and message are emailed to us through Resend.",
  },
  {
    name: "Whop",
    purpose: "payment processing and subscription management",
    shared:
      "When you start a Pro checkout, we send Whop your Iltizaam account ID and the plan you chose. You give your payment details directly to Whop. Whop tells us your subscription status and when the paid period ends, and we may use the email address from your purchase to match it to your account. If you delete your account, we ask Whop to cancel any active subscription.",
  },
  {
    name: "Adapty",
    purpose: "subscription analytics",
    shared:
      "When you pay for Pro, we send Adapty your Iltizaam account ID, your plan, the amount, fees and tax, the payment dates, your billing country, and whether your subscription renewed, failed to renew, was canceled or was refunded. We do not send Adapty your name, email address or card details. If you delete your account, Adapty keeps these payment records under the account ID.",
  },
  {
    name: "HarmonWeb",
    purpose: "hosting for the App's server and database",
    shared: "Your account information and the content you save in the App are stored there.",
  },
  {
    name: "Vercel",
    purpose: "hosting for our website",
    shared:
      "Vercel receives the technical information your browser sends when you visit, such as your IP address.",
  },
]

/** `standalone` is for the page that already has this title at the top. */
export function PrivacyPolicySection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="privacy" className="mb-20">
      <div className="mb-8">
        <h2 className={standalone ? "sr-only" : "display display-lg"}>Privacy Policy</h2>
        <p className="mt-2 text-muted-foreground">
          How {LEGAL.appName} collects, uses, and protects your information.
        </p>
      </div>

      <div className="space-y-10">
        <Card className="border-primary/20 shadow-sm">
          <CardHeader>
            <CardTitle>1. Introduction</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground leading-relaxed">
            <p>
              This Privacy Policy explains how <strong className="text-foreground">{LEGAL.appName}</strong> (“we”,
              “our”, “the App”), operated by {LEGAL.company}, collects, uses, and protects your personal information.
            </p>
            <p>
              By creating an account or using the App, you consent to the practices outlined below. We are committed to
              protecting your privacy and ensuring transparency about how your information is handled.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2. Information We Collect</CardTitle>
            <CardDescription>
              We only collect information necessary for personalization, user experience, and core app functionality.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-2xl bg-muted p-5 sm:p-6">
              <h4 className="mb-3 text-lg font-bold text-foreground">A. Information You Provide</h4>
              <ul className="space-y-2 text-muted-foreground ml-4 list-disc leading-relaxed">
                <li>
                  <strong className="text-foreground">Name</strong> — required for your account profile
                </li>
                <li>
                  <strong className="text-foreground">Email address</strong> — required for login and communication
                </li>
                <li>
                  <strong className="text-foreground">WhatsApp number</strong> — required when you sign up; used for WhatsApp reminders if
                  you turn them on
                </li>
                <li>
                  <strong className="text-foreground">Password</strong> — securely hashed; never stored in plain text
                </li>
                <li>
                  <strong className="text-foreground">Sign-up answers</strong> — such as your personality type, main struggle, life focus, coaching style and
                  commitment statement; used to personalize your coaching
                </li>
                <li>
                  <strong className="text-foreground">Goals, tasks and habits</strong> — including your progress; used to track your commitments and to
                  personalize your coaching
                </li>
                <li>
                  <strong className="text-foreground">Savings goals</strong> — the names, amounts and deadlines you enter;
                  also used to personalize your coaching
                </li>
                <li>
                  <strong className="text-foreground">Journal entries and moods</strong> — saved so you can look back on them. We also use moods to
                  personalize your coaching, and in reports that help us understand how people are doing. The text of your
                  journal entries is not sent to the AI coach
                </li>
                <li>
                  <strong className="text-foreground">AI coach chats</strong> — kept on your phone, and sent to our AI provider to create replies.
                  Our AI provider also turns your chats into short notes, so the coach can remember what you told it.
                  The notes are kept on your phone, not in our database. Deleting a chat deletes its notes, and signing out
                  deletes all chats and notes from your phone
                </li>
                <li>
                  <strong className="text-foreground">Community activity</strong> — your posts, comments, likes, reports and blocks. Your posts and
                  comments are shown to other users with your name
                </li>
                <li>
                  <strong className="text-foreground">Contact messages</strong> — your name, email address, subject and message when you use the contact
                  form on our website
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-muted p-5 sm:p-6">
              <h4 className="mb-3 text-lg font-bold text-foreground">B. Automatically Collected Information</h4>
              <ul className="space-y-2 text-muted-foreground ml-4 list-disc leading-relaxed">
                <li>
                  <strong className="text-foreground">Push notification token</strong> — used to send reminders and
                  updates
                </li>
                <li>
                  <strong className="text-foreground">Device type</strong> — whether your phone is an Android phone or an iPhone, saved with the push
                  notification token
                </li>
                <li>
                  <strong className="text-foreground">Server logs</strong> — technical records of requests to our servers, such as your IP address
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-muted p-5 sm:p-6">
              <h4 className="mb-3 text-lg font-bold text-foreground">C. Phone Permissions</h4>
              <ul className="space-y-2 text-muted-foreground ml-4 list-disc leading-relaxed">
                <li>
                  <strong className="text-foreground">Microphone</strong> — used only if you speak to the AI coach. Your phone&apos;s own speech service
                  turns your voice into text, and may send the audio to Google or Apple to do so. We receive only the
                  text you send
                </li>
                <li>
                  <strong className="text-foreground">Accessibility (Android)</strong> — used only if you turn it on for focus mode. It lets the App see
                  which app is open, so it can bring you back or take you out of an app you blocked. This information stays on
                  your phone
                </li>
              </ul>
            </div>

            <div className="rounded-2xl bg-muted p-5 sm:p-6">
              <h4 className="mb-3 text-lg font-bold text-foreground">D. Payment Information</h4>
              <p className="text-muted-foreground leading-relaxed">
                Payments are processed by <strong className="text-foreground">Whop</strong>, a secure third-party
                provider. We do not store or access your full payment card details.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>3. How We Use Your Information</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-3">Your data is used to:</p>
            <ul className="space-y-2 text-muted-foreground ml-4 list-disc leading-relaxed">
              <li>Create and manage your account</li>
              <li>Send reminders, notifications, and updates</li>
              <li>Provide personalized accountability coaching</li>
              <li>Improve user experience and app functionality</li>
              <li>Process payments and subscriptions</li>
              <li>Understand how subscriptions are doing and set our prices</li>
              <li>Maintain community safety (posts + comments)</li>
            </ul>
            <p className="mt-5 rounded-2xl bg-marigold/25 px-5 py-4 font-semibold text-foreground">
              We do NOT sell your data to third parties.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>4. Sharing Your Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground leading-relaxed">
            <p>We share data with:</p>
            <div>
              <h4 className="mb-2 text-lg font-bold text-foreground">A. Essential Service Providers</h4>
              <ul className="ml-4 list-disc space-y-3">
                {SERVICE_PROVIDERS.map((provider) => (
                  <li key={provider.name}>
                    <strong className="text-foreground">{provider.name}</strong> ({provider.purpose}).{" "}
                    {provider.shared}
                  </li>
                ))}
              </ul>
              <p className="mt-3">We have data protection agreements with these providers.</p>
            </div>
            <div>
              <h4 className="mb-2 text-lg font-bold text-foreground">B. Legal Requirements</h4>
              <p>
                We may disclose information if required by law, court order, or to protect user safety.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>5. Data Security</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p>
              Connections to our servers are encrypted, passwords are hashed, and only authorized staff can use our
              admin tools. No method of electronic transmission is 100% secure, but we take reasonable steps to protect
              your information.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>6. User Rights</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p className="mb-3">You can request at any time to:</p>
            <ul className="space-y-2 ml-4 list-disc">
              <li>Access your data</li>
              <li>Update or correct your data</li>
              <li>Delete your account</li>
              <li>Request removal of journal entries or posts</li>
              <li>Opt out of notifications</li>
            </ul>
            <p className="mt-4">
              Contact:{" "}
              <a href={`mailto:${LEGAL.email}`} className="link">
                {LEGAL.email}
              </a>
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>7. Data Storage and Retention</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p className="mb-3">
              Your account information and the content you save in the App are stored in the United States.
            </p>
            <p className="mb-3">
              We keep your data as long as your account is active. If you delete your account, your data is permanently
              removed from our live systems, except where we are legally required to keep it.
            </p>
            <p>Backups, server logs and messages sent through our website contact form are kept for 60 days.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>8. Cookies and Device Storage</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p>
              The App and our website do not use cookies. The App keeps you signed in, and saves your AI coach chats and the notes about them, using
              storage on your phone. Our website uses your browser&apos;s storage to remember your light or dark theme.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>9. Changes to This Policy</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground leading-relaxed">
            <p>
              We may update this Privacy Policy periodically. Users will be notified of major changes.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
