import type { Metadata } from "next";
import { ApplyLayout } from "@/components/layout/ApplyLayout";
import { IncubationApplicationForm } from "@/components/forms/IncubationApplicationForm";
import { Highlight } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Apply for Incubation — Startup Incubator in Kumbakonam",
  description:
    "For founders with a validated idea or early prototype who want structured support. Apply for incubation at ASIF, Kumbakonam.",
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
      intro="For founders with a validated idea or early prototype who want structured support."
      steps={[
        "You receive a confirmation email with your reference number.",
        "The incubation manager reviews your application.",
        "The ASIF team contacts you about the next stage of selection.",
      ]}
      time="Takes about 10 minutes · have your pitch or website link ready"
    >
      <IncubationApplicationForm />
    </ApplyLayout>
  );
}
