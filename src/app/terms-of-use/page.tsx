import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LegalPage, type LegalSection } from "@/components/layout/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "The terms that apply when you use the ANNAI Startup & Innovation Foundation (ASIF) website and submit ideas, applications or registrations.",
  path: "/terms-of-use",
});

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    body: (
      <p>
        By using this website you agree to these Terms of Use and to our{" "}
        <Link href="/privacy-policy" className="text-purple-deep underline">
          Privacy Policy
        </Link>
        . If you do not agree, please do not use the website. The website is operated by {siteConfig.name} (&quot;ASIF&quot;), an initiative
        of the {siteConfig.parentOrganisation}.
      </p>
    ),
  },
  {
    id: "using-the-site",
    title: "Using the website",
    body: (
      <>
        <p>You agree to use the website lawfully and not to:</p>
        <ul>
          <li>submit false, misleading or someone else&apos;s information;</li>
          <li>upload files containing malware or content you do not have the right to share;</li>
          <li>attempt to gain unauthorised access to the website, its systems or other users&apos; data;</li>
          <li>send automated or bulk submissions, or otherwise disrupt the website.</li>
        </ul>
      </>
    ),
  },
  {
    id: "your-submissions",
    title: "Your ideas and submissions",
    body: (
      <>
        <p>
          <strong>You keep ownership of your ideas.</strong> Submitting an idea, application or pitch deck does not transfer any
          intellectual property to ASIF. You grant ASIF permission to store, review and share your submission with its team, reviewers and
          mentors solely to assess it and to support you.
        </p>
        <p>
          ASIF treats submissions with care and asks reviewers and mentors to keep them confidential. However, submitting through this
          website does not create a formal non-disclosure agreement, and similar ideas may be developed independently by others. Do not
          include information you consider highly sensitive (for example, unfiled patent details) unless you have taken appropriate
          protective steps.
        </p>
        <p>You confirm that you have the right to submit the information and materials you provide, including on behalf of your team.</p>
      </>
    ),
  },
  {
    id: "no-guarantee",
    title: "Applications and programmes",
    body: (
      <p>
        Submitting an idea or application does not guarantee selection, incubation, funding, mentorship or any other support. Participation
        in ASIF programmes may be subject to separate eligibility criteria and agreements, which will be shared with selected participants.
        Event details may change; we will try to notify registered participants of significant changes.
      </p>
    ),
  },
  {
    id: "content",
    title: "Website content",
    body: (
      <p>
        Content on this website is provided for general information. We work to keep it accurate and up to date but make no guarantee that
        it is complete or error-free. Guides and toolkits are educational and are not legal, financial or professional advice. The ASIF
        name, logo and website design belong to ASIF / the {siteConfig.parentOrganisation} and may not be used without permission.
      </p>
    ),
  },
  {
    id: "third-parties",
    title: "Links to other websites",
    body: (
      <p>
        The website may link to third-party websites, such as startup or mentor profiles and maps. ASIF is not responsible for the content
        or privacy practices of those websites.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent permitted by law, ASIF is not liable for any indirect or consequential loss arising from your use of the website or
        reliance on its content. Nothing in these terms limits any liability that cannot be limited under applicable law.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute will be subject to the jurisdiction of the courts at [jurisdiction to be
        confirmed, e.g. Thanjavur / Kumbakonam], Tamil Nadu.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <p>
        We may update these terms from time to time; the latest version will always be on this page. Questions? Reach us through our{" "}
        <Link href="/contact" className="text-purple-deep underline">
          contact page
        </Link>
        .
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      label="Legal"
      title="Terms of Use"
      path="/terms-of-use"
      updated="24 October 2026"
      intro={
        <p>
          These terms explain the rules for using the ASIF website and what happens when you submit an idea, application or registration.
        </p>
      }
      sections={sections}
    />
  );
}
