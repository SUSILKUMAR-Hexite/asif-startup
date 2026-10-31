import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { clsx } from "clsx";
import type { ImageAsset, Tint } from "@/content/types";
import { imageBlur } from "@/content/image-blur";

const tintBg: Record<Tint, string> = {
  blue: "from-[#dfe9ff] via-[#eef3ff] to-[#f6f0ff]",
  peach: "from-[#ffe3cc] via-[#fff0e3] to-[#ffe9f1]",
  mint: "from-[#d3f3e4] via-[#e8f8f0] to-[#eaf1ff]",
  lavender: "from-[#e6dcff] via-[#f1ebff] to-[#ffe9f1]",
};

type Props = {
  image: ImageAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
  tint?: Tint;
  /** Hide the "placeholder" caption (e.g. for tiny avatars). */
  compact?: boolean;
  imgClassName?: string;
};

/**
 * Renders a real photo when `image.src` is set, otherwise a clearly-labelled,
 * on-brand placeholder describing the photo that is still required.
 * The parent must be `relative` with a defined size / aspect ratio.
 */
export function PhotoSlot({ image, className, sizes = "100vw", priority, tint = "lavender", compact, imgClassName }: Props) {
  if (image.src) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        preload={priority}
        placeholder={imageBlur[image.src] ? "blur" : "empty"}
        blurDataURL={imageBlur[image.src]}
        className={clsx("object-cover", imgClassName, className)}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${image.alt}`}
      className={clsx("absolute inset-0 overflow-hidden bg-linear-to-br", tintBg[tint], className)}
    >
      <div className="dot-grid absolute inset-0 opacity-60" />
      <div className="absolute -top-10 -right-10 size-40 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-purple)_16%,transparent),transparent)]" />
      <div className="absolute -bottom-12 -left-8 size-44 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-orange)_16%,transparent),transparent)]" />
      {!compact && (
        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="relative flex size-20 items-center justify-center rounded-full bg-white/70 shadow-[0_10px_30px_-12px_rgb(11_27_63/0.25)] ring-1 ring-white">
            <span className="border-navy/15 absolute inset-[-10px] rounded-full border border-dashed" />
            <ImageIcon className="icon-gradient size-8" strokeWidth={1.5} />
          </span>
        </div>
      )}
      {!compact && (
        <div className="text-navy/80 absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-xl bg-white/80 px-3 py-2 text-[0.72rem] leading-tight shadow-sm backdrop-blur-sm">
          <ImageIcon aria-hidden="true" className="text-purple size-4 shrink-0" strokeWidth={1.75} />
          <span>
            <strong className="font-semibold">Photo placeholder</strong> · {image.brief}
          </span>
        </div>
      )}
      {compact && (
        <ImageIcon
          aria-hidden="true"
          className="text-navy/25 absolute top-1/2 left-1/2 size-1/3 -translate-x-1/2 -translate-y-1/2"
          strokeWidth={1.25}
        />
      )}
    </div>
  );
}
