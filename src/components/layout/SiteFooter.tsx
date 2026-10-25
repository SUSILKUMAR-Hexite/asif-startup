import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { activeSocialLinks, applyNav, fullAddressLine, legalNav, mainNav, siteConfig, tagLinks } from "@/config/site";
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
          <p className="mt-6 max-w-sm leading-relaxed">
            The startup and innovation foundation of the {siteConfig.parentOrganisation}, helping students and early-stage founders in{" "}
            {contact.locality} and across Tamil Nadu turn ideas into ventures.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
            {tagLinks.map((t) => (
              <li key={t.label}>
                <Link
                  href={t.href}
                  className="inline-flex rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-white/85 transition hover:border-white/40 hover:text-white"
                >
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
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
              <li>
                <Link href="/programs" className="transition hover:text-white">
                  Register for a Programme
                </Link>
              </li>
              <li>
                <Link href="/contact?enquiry=Partner" className="transition hover:text-white">
                  Partner with Us
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <div className="min-w-0 md:col-span-2 lg:col-span-4">
          <h2 className="font-display text-sm font-semibold tracking-[0.18em] text-white uppercase">Stay in the loop</h2>
          <p className="mt-4 text-sm">Programme announcements, open calls and founder resources — occasional emails only.</p>
          <NewsletterForm tone="dark" className="mt-4" />

          <ul className="mt-8 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="text-orange mt-0.5 size-4 shrink-0" />
              <span>{fullAddressLine}</span>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="text-orange mt-0.5 size-4 shrink-0" />
              {contact.phone ? (
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                  {contact.phone}
                </a>
              ) : (
                <span>Phone number to be announced</span>
              )}
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="text-orange mt-0.5 size-4 shrink-0" />
              {contact.email ? (
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </a>
              ) : (
                <Link href="/contact" className="hover:text-white">
                  Use our contact form
                </Link>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="container-site relative flex flex-col gap-5 border-t border-white/10 py-6 text-sm md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {siteConfig.name}. An initiative of the {siteConfig.parentOrganisation}.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {socials.length > 0 ? (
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
          ) : (
            <span className="text-white/60">Social channels launching soon</span>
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
