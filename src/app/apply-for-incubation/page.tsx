import type { Metadata } from "next";
import { ApplyLayout } from "@/components/layout/ApplyLayout";
import { IncubationApplicationForm } from "@/components/forms/IncubationApplicationForm";
import { Highlight } from "@/components/ui/SectionHeading";
import { PendingNote } from "@/components/ui/primitives";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Apply for Incubation — Startup Incubator in Kumbakonam",
  description:
    "Apply to incubate your startup with ASIF in Kumbakonam, Thanjavur District. Get workspace, mentors, lab access and milestone-based support for early-stage ventures in Tamil Nadu.",
  path: "/apply-for-incubation",
});

export default function ApplyForIncubationPage() {
  return (
    <ApplyLayout
      label="Apply for Incubation"
      crumb="Apply for Incubation"
      path="/apply-for-incubation"
      title={
        <>
          Build Your Startup <Highlight>with ASIF.</Highlight>
        </>
      }
      intro="For founders with a validated problem and an early prototype, pilot or clear build plan. Tell us about your venture, your traction and the support you need."
      steps={[
        "You receive a confirmation email with your reference number.",
        "The incubation manager reviews your application and pitch deck.",
        "The ASIF team contacts you about the next stage of selection.",
      ]}
      time="Takes about 15 minutes · have your pitch deck ready"
      aside={
        <PendingNote className="mt-6">
          Selection criteria, intake dates and incubation terms will be published here once ASIF confirms them. You can apply now — your
          application will be considered for the next intake.
        </PendingNote>
      }
    >
      <IncubationApplicationForm />
    </ApplyLayout>
  );
}
