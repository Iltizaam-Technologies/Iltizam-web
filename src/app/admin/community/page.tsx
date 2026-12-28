"use client"

import { useState } from "react"
import { CommunityPosts } from "../../../../components/admin/community/posts"
import { CommunityReports } from "../../../../components/admin/community/reports"
import { PageHeader, Tabs } from "../../../../components/admin/ui"

const TABS = [
  { key: "reports", label: "Reports" },
  { key: "posts", label: "All posts" },
] as const

export default function CommunityPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("reports")
  return (
    <>
      <PageHeader title="Community" note="Look at what people reported, and at everything that was posted." />
      <section className="panel overflow-hidden p-5 sm:p-6" aria-label="Community">
        {/* Each one loads when it is opened, because a decision in one changes the other. */}
        <Tabs label="Community" items={TABS} value={tab} onChange={setTab}>
          {tab === "reports" ? <CommunityReports /> : <CommunityPosts />}
        </Tabs>
      </section>
    </>
  )
}
