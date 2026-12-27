import Link from "next/link"
import { LegalHero } from "../../../../components/privacy-terms/legal-hero"
import { LegalLayout, PRIVACY_CONTENTS } from "../../../../components/privacy-terms/legal-parts"
import { PrivacyPolicySection } from "../../../../components/privacy-terms/privacy-policy-section"

export const metadata = {
  title: "Privacy Policy | ILTIZAAM",
  description:
    "Privacy Policy for the ILTIZAAM mobile app. Learn how we collect, use, and protect your data. Contact: management@iltizaam.com",
  alternates: { canonical: "/privacy-policy" },
}

/** Standalone privacy URL for Google Play & App Store verification */
export default function PrivacyPolicyPage() {
  return (
    <>
      <LegalHero title="Privacy Policy" subtitle="ILTIZAAM" showBadges />
      <LegalLayout documents={[PRIVACY_CONTENTS]}>
        <PrivacyPolicySection standalone />
        <p className="border-t border-border pt-8 text-muted-foreground">
          See also our{" "}
          <Link href="/privacy-terms#terms" className="link">
            Terms of Use
          </Link>
          .
        </p>
      </LegalLayout>
    </>
  )
}
