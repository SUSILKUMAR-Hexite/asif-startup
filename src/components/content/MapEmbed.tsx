"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";

/**
 * Click-to-load Google Map. Nothing is requested from Google until the visitor
 * asks for the map — better for page speed and for visitor privacy.
 */
export function MapEmbed({ query, label }: { query: string; label: string }) {
  const [loaded, setLoaded] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;

  return (
    <div className="border-line bg-tint-blue relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card-lg)] border sm:aspect-[16/9]">
      {loaded ? (
        <iframe
          title={`Map: ${label}`}
          src={src}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <>
          <svg
            aria-hidden="true"
            className="text-navy/10 absolute inset-0 size-full"
            viewBox="0 0 400 225"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <path d="M0 160C60 140 90 180 160 150S260 60 400 90" stroke="currentColor" strokeWidth="10" />
            <path d="M40 0C70 60 60 120 120 225" stroke="currentColor" strokeWidth="6" />
            <path d="M260 0C250 80 300 140 290 225" stroke="currentColor" strokeWidth="6" />
            <path d="M0 60H400M0 110H400M80 0V225M200 0V225M330 0V225" stroke="currentColor" strokeWidth="1" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <span className="shadow-lift flex size-14 items-center justify-center rounded-full bg-white">
              <MapPin aria-hidden="true" className="icon-gradient size-6" />
            </span>
            <p className="font-display text-navy font-semibold">{label}</p>
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="bg-navy hover:bg-navy-800 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Load interactive map
            </button>
            <p className="text-muted max-w-xs text-xs">Loading the map connects to Google Maps, which may set cookies.</p>
          </div>
        </>
      )}
    </div>
  );
}
