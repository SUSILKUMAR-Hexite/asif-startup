import type { Metadata } from "next";
import { Suspense } from "react";
import { fullAddressLine, siteConfig } from "@/config/site";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { CTASection } from "@/components/layout/CTASection";
import { ContactDetails } from "@/components/home/ContactSection";
import { MapEmbed } from "@/components/content/MapEmbed";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactFormFromQuery } from "@/components/forms/ContactFormFromQuery";
import { Highlight } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/motion";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Kumbakonam, Thanjavur District",
  description:
    "Get in touch with ANNAI Startup & Innovation Foundation (ASIF) in Kumbakonam, Thanjavur District, Tamil Nadu — for programmes, incubation, mentoring or partnerships.",
  path: "/contact",
});

export default function ContactPage() {
  const { contact } = siteConfig;
  return (
    <>
      <PageBanner
        image={media.bannerContact}
        label="Contact"
        crumbs={[{ label: "Contact", href: "/contact" }]}
        title={
          <>
            Let&apos;s Create <Highlight>What&apos;s Next.</Highlight>
          </>
        }
        intro="Students, founders, mentors and partners — tell us what you have in mind and we'll point you to the right next step."
      />

      <section aria-label="Contact details and map" className="section-y container-site">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="text-3xl">Contact details</h2>
            <div className="mt-8">
              <ContactDetails />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <MapEmbed
              query={contact.streetAddress ? fullAddressLine : contact.mapQuery}
              label={`${contact.locality}, ${contact.district}`}
            />
            {!contact.streetAddress && (
              <p className="text-muted mt-3 text-sm">The map shows Kumbakonam until the exact campus address is published.</p>
            )}
          </Reveal>
        </div>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-heading" className="bg-canvas scroll-mt-24 py-16 md:py-24">
        <div className="container-site max-w-3xl">
          <div className="border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-5 sm:p-10">
            <h2 id="enquiry-heading" className="text-3xl">
              Enquiry form
            </h2>
            <p className="text-body mt-2">Share a few details and your message will be routed to the right member of the ASIF team.</p>
            <div className="mt-8">
              <Suspense fallback={<ContactForm />}>
                <ContactFormFromQuery />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Already Know What You Want to Build?"
        text="Skip the enquiry and go straight to an application."
        primary={{ label: "Submit Your Idea", href: "/submit-your-idea" }}
        secondary={{ label: "Apply for Incubation", href: "/apply-for-incubation" }}
      />
    </>
  );
}
