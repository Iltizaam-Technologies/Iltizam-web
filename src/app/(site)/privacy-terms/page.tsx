import { LegalHero } from "../../../../components/privacy-terms/legal-hero"
import { LegalLayout, PRIVACY_CONTENTS, TERMS_CONTENTS } from "../../../../components/privacy-terms/legal-parts"
import { PrivacyPolicySection } from "../../../../components/privacy-terms/privacy-policy-section"
import { TermsOfUseSection } from "../../../../components/privacy-terms/terms-of-use-section"

export const metadata = {
  title: "Privacy Policy & Terms of Use | ILTIZAAM",
  description:
    "Privacy Policy and Terms of Use for ILTIZAAM, operated by Iltizaam Technologies LLC in Wyoming, United States.",
  alternates: { canonical: "/privacy-terms" },
}

export default function PrivacyTermsPage() {
  return (
    <>
      <LegalHero />
      <LegalLayout documents={[PRIVACY_CONTENTS, TERMS_CONTENTS]}>
        <PrivacyPolicySection />
        <TermsOfUseSection />
      </LegalLayout>
    </>
  )
}
