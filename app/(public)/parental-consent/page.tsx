import type { Metadata } from "next";
import LegalLayout from "@/components/legalLayout";
import React from "react";

export const metadata: Metadata = {
  title: "Parental Consent Policy",
  description: "JuniorTech's parental consent policy for enrolling students aged 10–16.",
};

const P = ({ children }: { children: React.ReactNode }) => <p>{children}</p>;
const UL = ({ items }: { items: string[] }) => (
  <ul className="space-y-2 mt-2">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2.5">
        <span className="text-jgold mt-0.5 shrink-0">▸</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const sections = [
  {
    heading: "Why We Require Parental Consent",
    content: (
      <>
        <P>JuniorTech Virtual Tech School serves students aged 10 to 16 years old. Because our students are minors, the law — and our own commitment to child safety — requires us to obtain explicit, verifiable consent from a parent or legal guardian before:</P>
        <UL items={[
          "Collecting any personal data relating to the student",
          "Granting access to course content, platforms, or sessions",
          "Communicating directly with the student via email, video call, or messaging",
          "Recording or publishing any student work or session content",
        ]} />
        <P>This policy is designed to keep every student safe, give parents full visibility, and comply with child data protection laws including COPPA (Children's Online Privacy Protection Act) and GDPR-K.</P>
      </>
    ),
  },
  {
    heading: "Who Must Give Consent",
    content: (
      <>
        <P>Consent must be provided by one of the following:</P>
        <UL items={[
          "A biological or adoptive parent of the student",
          "A legal guardian with documented responsibility for the child",
          "A primary caregiver legally authorised to act on behalf of the minor",
        ]} />
        <P>Students aged 16 may complete their own enrollment but must provide a parent/guardian contact for our records. Full parental involvement is still strongly encouraged for all students under 18.</P>
      </>
    ),
  },
  {
    heading: "What You Are Consenting To",
    content: (
      <>
        <P>When a parent or guardian completes our enrollment form and checks the consent box, they are confirming that they:</P>
        <UL items={[
          "Have read and agree to JuniorTech's Terms of Service and Privacy Policy",
          "Consent to the collection and processing of their child's personal data as described in the Privacy Policy",
          "Authorise JuniorTech instructors to teach and interact with their child during courses and/or coaching sessions",
          "Consent to sessions being recorded for the student's review (recordings are shared only with the enrolled family)",
          "Understand that their child's project work may be used as an anonymised example with prior notice",
          "Accept responsibility for ensuring their child has a suitable, supervised environment for online learning",
        ]} />
      </>
    ),
  },
  {
    heading: "How Consent Is Collected",
    content: (
      <>
        <P>Parental consent is collected through our secure enrollment form. The process:</P>
        <UL items={[
          "Step 1 — Parent/guardian provides their name and contact details during enrollment",
          "Step 2 — Parent/guardian checks the explicit consent checkbox on the form",
          "Step 3 — A confirmation email is sent to the parent/guardian with a summary of what they consented to",
          "Step 4 — JuniorTech staff verify the enrollment and activate course access",
        ]} />
        <P>We maintain a secure record of all consent acknowledgements, including the date, time, and contact details of the consenting adult.</P>
      </>
    ),
  },
  {
    heading: "Withdrawing Consent",
    content: (
      <>
        <P>Parental consent can be withdrawn at any time. To withdraw consent:</P>
        <UL items={[
          "Email us at juniortech.school@gmail.com with your name, your child's name, and a clear statement that you wish to withdraw consent",
          "We will acknowledge your request within 48 hours",
          "Upon withdrawal, the student's account will be suspended and their personal data will be deleted within 30 days",
          "If the course is in progress, our Refund Policy will apply to determine eligibility for a partial refund",
        ]} />
        <P>Note: Withdrawing consent means we can no longer provide educational services to the student.</P>
      </>
    ),
  },
  {
    heading: "Parental Access & Oversight",
    content: (
      <>
        <P>JuniorTech actively supports parental involvement in their child's learning. As a parent or guardian, you have the right to:</P>
        <UL items={[
          "Request access to your child's progress reports and session notes at any time",
          "Sit in on private coaching sessions (please inform us in advance)",
          "Review all recorded sessions sent to your email",
          "Request the deletion or correction of your child's personal data",
          "Contact your child's instructor directly via our support channels",
          "Receive regular progress updates by email throughout the course",
        ]} />
        <P>We encourage parents to stay engaged with their child's learning journey. Our instructors welcome parent involvement and are happy to answer your questions.</P>
      </>
    ),
  },
  {
    heading: "Safeguarding & Child Protection",
    content: (
      <>
        <P>JuniorTech takes child safeguarding very seriously. All instructors and staff who interact with students undergo a background check and are trained in online child safeguarding best practices. Our safeguarding measures include:</P>
        <UL items={[
          "All 1-on-1 coaching sessions are conducted on monitored, recorded video calls",
          "Instructors are prohibited from communicating with students outside of official JuniorTech channels",
          "Any concerns about inappropriate contact or behaviour must be reported to safeguarding@juniortech.school",
          "We will cooperate fully with any law enforcement investigation relating to child safety",
          "Students are encouraged to tell a parent if anything in a session makes them uncomfortable",
        ]} />
        <P>If you have any safeguarding concerns, contact us immediately at <span className="text-jblue-light">safeguarding@juniortech.school</span>.</P>
      </>
    ),
  },
  {
    heading: "Contact",
    content: (
      <>
        <P>For any questions about parental consent, safeguarding, or your child's data, please contact us:</P>
        <UL items={[
          "Consent & data queries: juniortech.school@gmail.com",
          "Safeguarding concerns: juniortech.school@gmail.com",
          "General enquiries: juniortech.school@gmail.com",
        ]} />
      </>
    ),
  },
];

export default function ParentalConsentPage() {
  return (
    <LegalLayout
      badge="👪 Child Safety"
      title="Parental Consent Policy"
      subtitle="JuniorTech serves students aged 10–16. This page explains what parental consent means, why we need it, and what rights parents have."
      lastUpdated="May 2025"
      sections={sections}
      relatedLinks={[
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms-of-service" },
        { label: "Refund Policy", href: "/refund-policy" },
      ]}
    />
  );
}
