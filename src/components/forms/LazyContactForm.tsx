"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const ContactForm = dynamic(() => import("./ContactForm").then((m) => m.ContactForm), {
  ssr: false,
  loading: () => <FormSkeleton />,
});

function FormSkeleton() {
  return (
    <div aria-hidden="true" className="grid min-h-[560px] gap-5">
      {[48, 48, 44, 128, 40].map((h, i) => (
        <div key={i} className="bg-canvas animate-pulse rounded-xl" style={{ height: h }} />
      ))}
    </div>
  );
}

/** Loads the contact form's JavaScript only when it is about to scroll into view (keeps the homepage light). */
export function LazyContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{show ? <ContactForm /> : <FormSkeleton />}</div>;
}
