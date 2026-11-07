import type { Metadata } from "next";
import { ApplyLayout } from "@/components/layout/ApplyLayout";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { Highlight } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Partner With ASIF",
  description: "Tell us how you would like to work with ASIF.",
  path: "/partner-with-asif",
});

/** Partner With ASIF (Part 5, new form). */
export default function PartnerWithAsifPage() {
  return (
    <ApplyLayout
      label="Partner With ASIF"
      crumb="Partner With ASIF"
      path="/partner-with-asif"
      title={
        <>
          Partner With <Highlight>ASIF</Highlight>
        </>
      }
      intro="Tell us how you would like to work with ASIF."
      steps={["You receive a confirmation email.", "The ASIF team reviews your enquiry.", "We get back to you soon."]}
      time="Takes about 5 minutes"
    >
      <PartnerForm />
    </ApplyLayout>
  );
}
