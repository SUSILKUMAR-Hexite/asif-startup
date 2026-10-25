import type { Metadata } from "next";
import { ApplyLayout } from "@/components/layout/ApplyLayout";
import { MentorApplicationForm } from "@/components/forms/MentorApplicationForm";
import { Highlight } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Become a Mentor — Guide Student Startups in Tamil Nadu",
  description:
    "Share your experience with student founders and early-stage startups at ASIF, Kumbakonam. Apply to join the mentor network with flexible time commitments.",
  path: "/become-a-mentor",
});

export default function BecomeAMentorPage() {
  return (
    <ApplyLayout
      label="Become a Mentor"
      crumb="Become a Mentor"
      path="/become-a-mentor"
      title={
        <>
          Your Experience Can <Highlight>Launch a Venture.</Highlight>
        </>
      }
      intro="Mentors help ASIF founders make better decisions, faster. Whether you can give an hour a month or a day at a demo day, your perspective matters."
      steps={[
        "You receive a confirmation email.",
        "Our mentor coordinator reviews your profile.",
        "We get in touch to agree how and when you'd like to contribute.",
      ]}
      time="Takes about 5 minutes"
    >
      <MentorApplicationForm />
    </ApplyLayout>
  );
}
