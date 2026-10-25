import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LegalPage, type LegalSection } from "@/components/layout/LegalPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How ANNAI Startup & Innovation Foundation (ASIF) collects, uses, stores and protects personal data submitted through this website, in line with India's Digital Personal Data Protection Act, 2023.",
  path: "/privacy-policy",
});

const contactLine = siteConfig.contact.email ? (
  <a href={`mailto:${siteConfig.contact.email}`} className="text-purple-deep underline">
    {siteConfig.contact.email}
  </a>
) : (
  <>
    [grievance officer email to be confirmed] or our{" "}
    <Link href="/contact" className="text-purple-deep underline">
      contact form
    </Link>
  </>
);

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <p>
        This website is operated by {siteConfig.name} (&quot;ASIF&quot;, &quot;we&quot;, &quot;us&quot;), an initiative of the{" "}
        {siteConfig.parentOrganisation}, {siteConfig.contact.locality}, {siteConfig.contact.district}, {siteConfig.contact.region},{" "}
        {siteConfig.contact.country}. For the purposes of the Digital Personal Data Protection Act, 2023 (&quot;DPDP Act&quot;), ASIF [or
        the legal entity to be confirmed] is the Data Fiduciary for personal data collected through this website.
      </p>
    ),
  },
  {
    id: "what-we-collect",
    title: "Personal data we collect",
    body: (
      <>
        <p>We collect only the information you choose to give us through our forms:</p>
        <ul>
          <li>
            <strong>Submit Your Idea:</strong> name, email, mobile number, institution, idea title, problem and solution descriptions,
            stage, team size, sector and an optional pitch deck.
          </li>
          <li>
            <strong>Apply for Incubation:</strong> startup details, founder names and contact details, team information, stage, traction,
            support needed and a pitch deck.
          </li>
          <li>
            <strong>Become a Mentor:</strong> name, email, optional phone, organisation, role, expertise, experience, LinkedIn profile and
            availability.
          </li>
          <li>
            <strong>Event Registration:</strong> name, email, mobile number and institution.
          </li>
          <li>
            <strong>Contact Enquiry:</strong> full name, email, mobile number, whether you are a student, founder, mentor or partner, and
            your message.
          </li>
          <li>
            <strong>Newsletter:</strong> email address.
          </li>
        </ul>
        <p>
          With each submission we also record the date and time of your consent and a one-way (hashed) version of your IP address, used only
          to prevent spam and abuse. We do not store your IP address in readable form.
        </p>
      </>
    ),
  },
  {
    id: "purposes",
    title: "Why we use your data",
    body: (
      <>
        <p>We process your personal data on the basis of the consent you give when you submit a form, and only for these purposes:</p>
        <ul>
          <li>to review and respond to your idea, application, registration or enquiry;</li>
          <li>to contact you about your submission and related ASIF programmes or next steps;</li>
          <li>to run, plan and improve ASIF programmes and events;</li>
          <li>to send newsletters, only if you subscribed;</li>
          <li>to keep the website secure and prevent misuse.</li>
        </ul>
        <p>We do not sell your personal data and we do not use it for unrelated advertising.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>Your information is shared only where needed for the purposes above:</p>
        <ul>
          <li>with the ASIF team members responsible for your submission;</li>
          <li>
            with reviewers and mentors assessing ideas or incubation applications, who are expected to keep application material
            confidential;
          </li>
          <li>
            with service providers that host this website, store files and send emails on our behalf (Data Processors), under contracts that
            require them to protect your data — [hosting, email and storage providers to be listed];
          </li>
          <li>where required by law, regulation or a lawful request from a government authority.</li>
        </ul>
      </>
    ),
  },
  {
    id: "storage",
    title: "Storage and security",
    body: (
      <p>
        Submissions are stored in a secured database and uploaded pitch decks are kept in private storage that is not publicly accessible.
        Access is limited to authorised ASIF staff. We use encrypted connections (HTTPS) and reasonable technical and organisational
        safeguards to protect your data. [Data storage location to be confirmed.] If a personal data breach occurs, we will notify affected
        individuals and the Data Protection Board of India as required by the DPDP Act.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <>
        <p>We keep personal data only as long as needed for the purpose it was collected for, or as required by law:</p>
        <ul>
          <li>Idea submissions and incubation applications: [retention period to be confirmed, e.g. 3 years after the decision].</li>
          <li>Mentor applications: while you remain part of the mentor network, then [period to be confirmed].</li>
          <li>Event registrations and enquiries: [period to be confirmed, e.g. 2 years].</li>
          <li>Newsletter: until you unsubscribe.</li>
        </ul>
        <p>When data is no longer needed, or when you withdraw consent, we delete it unless we are legally required to keep it.</p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Under the DPDP Act you have the right to:</p>
        <ul>
          <li>obtain a summary of the personal data we hold about you and how it is processed;</li>
          <li>have inaccurate or incomplete data corrected or updated;</li>
          <li>have your data erased when it is no longer needed for the purpose you consented to;</li>
          <li>withdraw your consent at any time — as easily as you gave it;</li>
          <li>have a grievance addressed by us; and</li>
          <li>nominate another person to exercise these rights on your behalf in the event of death or incapacity.</li>
        </ul>
        <p>
          To exercise any of these rights, contact us at {contactLine}. Withdrawing consent does not affect processing carried out before
          the withdrawal. If you are not satisfied with our response, you may approach the Data Protection Board of India.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children's data",
    body: (
      <p>
        Our forms are intended for people aged 18 and over. If you are under 18, please ask a parent or lawful guardian to submit the form
        or contact us first — under the DPDP Act we need verifiable consent from a parent or guardian before processing a child&apos;s
        personal data. [Process for verifiable parental consent to be confirmed.]
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and browser storage",
    body: (
      <p>
        This website does not use advertising or tracking cookies. Application forms temporarily save your progress in your browser&apos;s
        session storage so you do not lose your answers; it is cleared when you close the tab or submit the form. The map on our Contact
        page loads from Google Maps only when you choose to load it, and Google may then set its own cookies. If we add analytics (for
        example Google Analytics 4) in future, this policy will be updated and, where required, your consent will be requested first.
      </p>
    ),
  },
  {
    id: "grievance",
    title: "Grievance officer and contact",
    body: (
      <p>
        For any question or complaint about how we handle your personal data, contact our Grievance Officer: [name and designation to be
        confirmed], {siteConfig.name}, {siteConfig.contact.locality}, {siteConfig.contact.region} — {contactLine}. We aim to respond within
        the period required by applicable law.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>We may update this policy from time to time. The &quot;Last updated&quot; date above shows when it was last changed.</p>,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      label="Legal"
      title="Privacy Policy"
      path="/privacy-policy"
      updated="24 October 2026"
      intro={
        <p>
          ASIF respects your privacy. This policy explains what personal data we collect through this website, why we collect it, how we
          protect it and the choices you have — consistent with India&apos;s Digital Personal Data Protection Act, 2023.
        </p>
      }
      sections={sections}
    />
  );
}
