import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { activeSocialLinks, applyNav, fullAddressLine, legalNav, mainNav, siteConfig } from "@/config/site";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Logo } from "./Logo";

export function SiteFooter() {
  const socials = activeSocialLinks();
  const { contact } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy relative overflow-hidden text-white/75">
      <div aria-hidden="true" className="bg-brand absolute inset-x-0 top-0 h-[3px]" />
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 size-[28rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-purple)_32%,transparent),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 -left-32 size-[26rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-magenta)_16%,transparent),transparent)]"
      />

      <div className="container-site relative grid gap-12 pt-16 pb-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-4">
          <Logo variant="white" className="w-[170px]" />
          {/* Brand line and about text (Part 7) */}
          <p className="font-display mt-6 text-sm leading-relaxed font-semibold text-white">
            {siteConfig.shortName}: {siteConfig.brandLine}
          </p>
          <p className="mt-3 max-w-sm leading-relaxed">
            The innovation and entrepreneurship foundation of the {siteConfig.parentOrganisation}, helping students, faculty and early-stage
            founders turn ideas into ventures.
          </p>
        </div>

        <nav aria-label="Footer" className="grid min-w-0 grid-cols-2 gap-8 lg:col-span-4">
          <div>
            <h2 className="font-display text-sm font-semibold tracking-[0.18em] text-white uppercase">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-sm font-semibold tracking-[0.18em] text-white uppercase">Get involved</h2>
            <ul className="mt-4 space-y-2.5">
              {applyNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="min-w-0 md:col-span-2 lg:col-span-4">
          <h2 className="font-display text-sm font-semibold tracking-[0.18em] text-white uppercase">Stay in the loop</h2>
          <p className="mt-4 text-sm">Programme announcements, open calls and founder resources. Occasional emails only.</p>
          <NewsletterForm tone="dark" className="mt-4" />

          <ul className="mt-8 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="text-orange mt-0.5 size-4 shrink-0" />
              <span>{fullAddressLine}</span>
            </li>
            {contact.phone && (
              <li className="flex gap-3">
                <Phone aria-hidden="true" className="text-orange mt-0.5 size-4 shrink-0" />
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {contact.phone}
                </a>
              </li>
            )}
            {contact.email && (
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="text-orange mt-0.5 size-4 shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="container-site relative flex flex-col gap-5 border-t border-white/10 py-6 text-sm md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {siteConfig.name}. An initiative of the {siteConfig.parentOrganisation}.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {/* Social channels: shown only once added (Part 8) */}
          {socials.length > 0 && (
            <ul className="flex gap-2" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ASIF on ${s.label}`}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-white/40 hover:text-white"
                  >
                    <SocialIcon name={s.key} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <ul className="flex gap-5">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
