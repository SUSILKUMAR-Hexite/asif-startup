import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { activeSocialLinks, fullAddressLine, siteConfig } from "@/config/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { IconTile } from "@/components/ui/primitives";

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

/** Contact details (Part 7). Email, phone and street address are must-fill before publishing (Part 8). */
export function ContactDetails() {
  const { contact } = siteConfig;
  const socials = activeSocialLinks();
  return (
    <div>
      <ul className="space-y-6">
        <DetailRow icon={<MapPin aria-hidden="true" className="icon-gradient size-5" />} label="Address">
          <address className="not-italic">
            {siteConfig.name} ({siteConfig.shortName}), {siteConfig.parentOrganisation}
            <br />
            {fullAddressLine}
          </address>
        </DetailRow>
        {contact.phone && (
          <DetailRow icon={<Phone aria-hidden="true" className="icon-gradient size-5" />} label="Phone">
            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-purple-deep">
              {contact.phone}
            </a>
          </DetailRow>
        )}
        {contact.email && (
          <DetailRow icon={<Mail aria-hidden="true" className="icon-gradient size-5" />} label="Email">
            <a href={`mailto:${contact.email}`} className="hover:text-purple-deep">
              {contact.email}
            </a>
          </DetailRow>
        )}
        <DetailRow icon={<Navigation aria-hidden="true" className="icon-gradient size-5" />} label="Location">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-purple-deep font-medium underline underline-offset-2">
            Open in Google Maps
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </DetailRow>
      </ul>

      {/* Social channels: shown only once added (Part 8). */}
      {socials.length > 0 && (
        <div className="border-line mt-8 border-t pt-6">
          <p className="text-muted text-xs font-semibold tracking-[0.16em] uppercase">Follow ASIF</p>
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
        </div>
      )}
    </div>
  );
}
