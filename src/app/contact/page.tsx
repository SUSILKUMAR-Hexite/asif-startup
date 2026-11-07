import type { Metadata } from "next";
import { Suspense } from "react";
import { fullAddressLine, siteConfig } from "@/config/site";
import { media } from "@/content/media";
import { PageBanner } from "@/components/layout/PageBanner";
import { CTASection } from "@/components/layout/CTASection";
import { ContactDetails, mapsUrl } from "@/components/content/ContactDetails";
import { ButtonLink } from "@/components/ui/Button";
import { MapEmbed } from "@/components/content/MapEmbed";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactFormFromQuery } from "@/components/forms/ContactFormFromQuery";
import { Highlight } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/motion";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact ASIF | Kumbakonam, Tamil Nadu",
  absoluteTitle: true,
  description: "Get in touch with ASIF for programmes, partnerships and incubation enquiries.",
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
            Let&apos;s Build <Highlight>What&apos;s Next.</Highlight>
          </>
        }
        intro="Questions about a programme, a partnership or where to start? Send us a note and it will reach the right person at ASIF."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <ButtonLink href="#enquiry">Submit an Enquiry</ButtonLink>
          <ButtonLink href="/submit-your-idea" variant="navy">
            Submit Your Idea
          </ButtonLink>
          <ButtonLink href={mapsUrl} variant="outline" target="_blank" rel="noopener noreferrer">
            Open in Google Maps
          </ButtonLink>
        </div>
      </PageBanner>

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
