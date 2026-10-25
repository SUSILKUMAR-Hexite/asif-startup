import type { Metadata } from "next";
import { ApplyLayout } from "@/components/layout/ApplyLayout";
import { IdeaSubmissionForm } from "@/components/forms/IdeaSubmissionForm";
import { Highlight } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Submit Your Idea — Student Startups Tamil Nadu",
  description:
    "Have an idea for a startup? Submit it to ASIF, the startup incubator in Kumbakonam, and get support to validate, prototype and launch it. Open to student innovators and early-stage founders.",
  path: "/submit-your-idea",
});

export default function SubmitYourIdeaPage() {
  return (
    <ApplyLayout
      label="Submit Your Idea"
      crumb="Submit Your Idea"
      path="/submit-your-idea"
      title={
        <>
          Every Venture Starts with <Highlight>an Idea.</Highlight>
        </>
      }
      intro="Tell us about a problem you want to solve and how you'd solve it. You don't need a company, a team or a finished plan — just a clear idea."
      steps={[
        "You receive a confirmation email with your reference number.",
        "The ASIF team reviews your idea.",
        "We contact you about the right next step — a programme, mentor session or validation support.",
      ]}
      time="Takes about 10 minutes · 5 short steps"
    >
      <IdeaSubmissionForm />
    </ApplyLayout>
  );
}
