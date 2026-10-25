import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { activeSocialLinks, fullAddressLine, siteConfig } from "@/config/site";
import { LazyContactForm } from "@/components/forms/LazyContactForm";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Highlight, SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.contact.streetAddress ? fullAddressLine : siteConfig.contact.mapQuery)}`;

function DetailRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <IconTile tint="lavender" className="size-11">
        {icon}
      </IconTile>
      <div>
        <p className="text-muted text-xs font-semibold tracking-[0.16em] uppercase">{label}</p>
        <div className="text-navy mt-1">{children}</div>
      </div>
    </li>
  );
}

/** Contact details list, shared by the homepage section and the Contact page. */
export function ContactDetails() {
  const { contact } = siteConfig;
  const socials = activeSocialLinks();
  return (
    <div>
      <ul className="space-y-6">
        <DetailRow icon={<MapPin aria-hidden="true" className="icon-gradient size-5" />} label="Address">
          <address className="not-italic">
            {siteConfig.name}
            <br />
            {fullAddressLine}
          </address>
          {!contact.streetAddress && <p className="text-muted mt-1 text-sm">Full street address to be published.</p>}
        </DetailRow>
        <DetailRow icon={<Phone aria-hidden="true" className="icon-gradient size-5" />} label="Phone">
          {contact.phone ? (
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-purple-deep">
              {contact.phone}
            </a>
          ) : (
            <span className="text-body">To be announced — please use the form for now</span>
          )}
        </DetailRow>
        <DetailRow icon={<Mail aria-hidden="true" className="icon-gradient size-5" />} label="Email">
          {contact.email ? (
            <a href={`mailto:${contact.email}`} className="hover:text-purple-deep">
              {contact.email}
            </a>
          ) : (
            <span className="text-body">To be announced — please use the form for now</span>
          )}
        </DetailRow>
        <DetailRow icon={<Navigation aria-hidden="true" className="icon-gradient size-5" />} label="Location">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-purple-deep font-medium underline underline-offset-2">
            Open in Google Maps
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </DetailRow>
      </ul>

      <div className="border-line mt-8 border-t pt-6">
        <p className="text-muted text-xs font-semibold tracking-[0.16em] uppercase">Follow ASIF</p>
        {socials.length > 0 ? (
          <ul className="mt-3 flex gap-2">
            {socials.map((s) => (
              <li key={s.key}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`ASIF on ${s.label}`}
                  className="border-line text-navy hover:border-navy/30 inline-flex size-10 items-center justify-center rounded-full border transition hover:-translate-y-0.5"
                >
                  <SocialIcon name={s.key} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body mt-2 text-sm">Our social channels are launching soon.</p>
        )}
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-y bg-canvas relative">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contact-heading"
            label="Contact"
            title={
              <>
                Let&apos;s Create <Highlight>What&apos;s Next.</Highlight>
              </>
            }
            intro="Questions about a programme, a partnership idea or where to start? Send us a note and it will reach the right person at ASIF."
          />
          <Reveal className="mt-10" delay={0.1}>
            <ContactDetails />
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7" delay={0.15}>
          <div className="border-line shadow-card rounded-[var(--radius-card-lg)] border bg-white p-5 sm:p-8 lg:p-10">
            <h3 className="text-2xl">Send us a message</h3>
            <p className="text-body mt-1">Every enquiry is routed to the relevant member of the ASIF team.</p>
            <div className="mt-7">
              <LazyContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
