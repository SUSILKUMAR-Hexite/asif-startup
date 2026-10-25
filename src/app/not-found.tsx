import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Highlight } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <section className="bg-canvas relative overflow-hidden pt-36 pb-24 text-center">
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-50" />
      <div className="container-site relative">
        <p className="font-display text-brand text-8xl font-extrabold sm:text-9xl">404</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">
          This Idea Hasn&apos;t <Highlight>Taken Flight</Highlight> Yet.
        </h1>
        <p className="text-body mx-auto mt-5 max-w-lg text-lg">The page you were looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to Home</ButtonLink>
          <ButtonLink href="/submit-your-idea" variant="outline">
            Submit Your Idea
          </ButtonLink>
        </div>
        <p className="text-muted mt-10 text-sm">
          Looking for something specific? Try{" "}
          <Link href="/programs" className="underline">
            Programs
          </Link>
          ,{" "}
          <Link href="/resources" className="underline">
            Resources
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="underline">
            Contact
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
