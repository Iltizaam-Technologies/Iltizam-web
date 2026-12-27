import { Metadata } from "next"
import { DeleteAccountContent } from "../../../../components/delete-account/delete-account-content"
import { PageHero } from "../../../../components/site/page-hero"

export const metadata: Metadata = {
  title: "Delete Your ILTIZAAM Account",
  description:
    "Learn how to permanently delete your ILTIZAAM account and understand what happens to your data after deletion.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/delete-account",
  },
}

export default function DeleteAccountPage() {
  return (
    <>
      <PageHero title="Delete Your ILTIZAAM Account">
        <p>Permanent deletion · In-app</p>
      </PageHero>
      <div className="wrap max-w-4xl py-12 lg:py-20">
        <DeleteAccountContent />
      </div>
    </>
  )
}
