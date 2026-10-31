import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/content/types";
import { imageBlur } from "@/content/image-blur";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

type Props = {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  /** Optional banner photo, shown in an angled frame on the right (large screens). */
  image?: ImageAsset;
};

/** Shared inner-page banner (PDF §4: every inner page starts with a banner). */
export function PageBanner({ label, title, intro, crumbs, children, image }: Props) {
  const photo = image?.src ? image : null;
  return (
    <section className="bg-canvas relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20">
      <div aria-hidden="true" className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-50" />
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 size-96 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-purple)_24%,transparent),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute right-1/3 -bottom-32 size-80 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-orange)_16%,transparent),transparent)]"
      />

      <div className="container-site relative">
        <Breadcrumbs items={crumbs} />
        <div className={photo ? "mt-8 grid items-center gap-12 lg:grid-cols-12" : "mt-8"}>
          <div className={photo ? "animate-rise lg:col-span-7" : "animate-rise max-w-3xl"}>
            <SectionLabel>{label}</SectionLabel>
            <h1 className="mt-4 text-[2.4rem] leading-[1.06] sm:text-5xl lg:text-[3.6rem]">{title}</h1>
            {intro && <div className="text-body mt-6 max-w-2xl text-lg leading-relaxed">{intro}</div>}
            {children}
          </div>
          {photo && (
            <div className="animate-rise relative hidden lg:col-span-5 lg:block" style={{ animationDelay: "120ms" }}>
              <div aria-hidden="true" className="bg-brand absolute -inset-3 rotate-3 rounded-[2rem] opacity-25" />
              <div className="shadow-lift relative aspect-[5/4] overflow-hidden rounded-[1.75rem] ring-8 ring-white">
                <Image
                  src={photo.src!}
                  alt={photo.alt}
                  fill
                  preload
                  placeholder={imageBlur[photo.src!] ? "blur" : "empty"}
                  blurDataURL={imageBlur[photo.src!]}
                  sizes="(min-width: 1024px) 40vw, 0px"
                  className="object-cover"
                />
              </div>
              <div aria-hidden="true" className="dot-grid absolute -bottom-6 -left-6 -z-10 size-28 rounded-2xl" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
