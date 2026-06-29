import type { Metadata } from "next";
import LegalLayout from "@/components/legalLayout";
import React from "react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "JuniorTech Terms of Service — the rules and agreements for using our platform.",
};

const P = ({ children }: { children: React.ReactNode }) => <p>{children}</p>;
const UL = ({ items }: { items: string[] }) => (
  <ul className="space-y-2 mt-2">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-2.5">
        <span className="text-jblue mt-0.5 shrink-0">▸</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const sections = [
  {
    heading: "Acceptance of Terms",
    content: (
      <>
        <P>By accessing our website at juniortech.school, enrolling in any course or coaching program, or using any of our services, you — and where applicable, the parent or guardian acting on behalf of a minor — agree to be bound by these Terms of Service.</P>
        <P>If you do not agree with any part of these terms, please do not use our services. JuniorTech reserves the right to modify these terms at any time. Continued use after changes constitutes acceptance.</P>
        <P>These terms apply to all users including students, parents, guardians, and any other visitors to the platform.</P>
      </>
    ),
  },
  {
    heading: "Eligibility & Parental Responsibility",
    content: (
      <>
        <P>JuniorTech courses are designed for students aged <strong className="text-white">10 to 16 years old</strong>. The following conditions apply:</P>
        <UL items={[
          "Students under 18 must be enrolled by a parent or legal guardian",
          "The enrolling parent/guardian is responsible for ensuring the student meets age requirements",
          "The parent/guardian accepts these terms on behalf of the minor student",
          "Parents/guardians are responsible for supervising their child's use of course materials",
          "Students aged 16 or over may enroll independently with parental notification",
        ]} />
      </>
    ),
  },
  {
    heading: "Course Enrollment & Access",
    content: (
      <>
        <P>When you enroll in a JuniorTech course:</P>
        <UL items={[
          "Access to course materials is granted to the enrolled student only — it is non-transferable",
          "Course access begins on the confirmed start date communicated after enrollment",
          "Each enrollment covers one student for one course or coaching package",
          "Course materials, videos, and resources are for personal, non-commercial use only",
          "Sharing login credentials or course materials with others is strictly prohibited",
          "JuniorTech reserves the right to terminate access if these terms are violated",
        ]} />
      </>
    ),
  },
  {
    heading: "Payment & Fees",
    content: (
      <>
        <P>All fees are clearly listed on our courses and coaching pages. JuniorTech does <strong className="text-white">not</strong> use a third-party payment processor. All payments are made directly to JuniorTech. Payment terms:</P>
        <UL items={[
          "Full payment is required before course or coaching access is granted",
          "Prices are listed in Nigeria Naira (NGN) — equivalent local currency amounts will be confirmed by our team on request",
          "Payment is accepted via direct bank transfer or mobile money to details provided by JuniorTech upon enrollment",
          "A payment receipt or transfer confirmation must be sent to juniortech.school@gmail.comto confirm your enrollment",
          "Course access is activated only after payment has been received and confirmed by our team",
          "JuniorTech does not collect, store, or process any card or wallet credentials",
          "JuniorTech reserves the right to adjust pricing for future enrollments — existing enrollments are not affected",
        ]} />
        <P>If you have made a payment and have not received confirmation within 24 hours, please contact us at <span className="text-jblue-light">juniortech.school@gmail.com</span> with your payment receipt attached.</P>
      </>
    ),
  },
  {
    heading: "Code of Conduct",
    content: (
      <>
        <P>All students and parents/guardians agree to uphold a respectful, safe learning environment. The following are strictly prohibited:</P>
        <UL items={[
          "Harassment, bullying, or disrespectful behaviour toward instructors or other students",
          "Sharing inappropriate content in any class, session, or communication channel",
          "Cheating, plagiarism, or submitting another person's work as your own",
          "Attempting to access other students' accounts or course materials",
          "Recording sessions without explicit prior permission from JuniorTech",
          "Any conduct that disrupts the learning experience of others",
        ]} />
        <P>Violations may result in removal from the course without a refund at JuniorTech's discretion.</P>
      </>
    ),
  },
  {
    heading: "Intellectual Property",
    content: (
      <>
        <P>All content on the JuniorTech platform — including course materials, videos, lesson plans, code examples, and design — is owned by JuniorTech Virtual Tech School and protected by copyright.</P>
        <UL items={[
          "Materials are licensed to enrolled students for personal learning only",
          "Redistribution, resale, or republishing of any course content is prohibited",
          "Students retain ownership of all original work they create during courses",
          "By submitting projects, students grant JuniorTech a non-exclusive licence to display their work as examples (with parental consent for under-18s)",
        ]} />
      </>
    ),
  },
  {
    heading: "Private Coaching Sessions",
    content: (
      <>
        <P>Additional terms apply to private 1-on-1 coaching bookings:</P>
        <UL items={[
          "Sessions must be scheduled at least 24 hours in advance",
          "Cancellations with less than 12 hours' notice forfeit that session",
          "Unused sessions in a package expire 6 months after purchase",
          "Sessions are conducted via video call — both student and instructor must have a working camera and microphone",
          "Session recordings are provided to the enrolled student/parent only and must not be shared",
          "JuniorTech reserves the right to reassign an instructor if necessary, with advance notice where possible",
        ]} />
      </>
    ),
  },
  {
    heading: "Limitation of Liability",
    content: (
      <>
        <P>JuniorTech provides educational content on an &quot;as is&quot; basis. While we work hard to ensure quality, we make no guarantees regarding:</P>
        <UL items={[
          "Specific learning outcomes or employment results",
          "Uninterrupted or error-free access to the platform",
          "The accuracy or completeness of third-party tools or resources we recommend",
        ]} />
        <P>To the maximum extent permitted by law, JuniorTech shall not be liable for indirect, incidental, or consequential damages arising from use of our services. Our total liability shall not exceed the fees paid by the user in the 3 months preceding any claim.</P>
      </>
    ),
  },
  {
    heading: "Governing Law",
    content: (
      <>
        <P>These Terms of Service are governed by the laws of the Federal Republic of Nigeria. Any disputes arising from these terms shall first be attempted to be resolved through good-faith negotiation. Where that fails, disputes shall be subject to the exclusive jurisdiction of the courts of Nigeria.</P>
        <P>If you are accessing our services from outside Nigeria, local laws may also apply.</P>
      </>
    ),
  },
  {
    heading: "Contact",
    content: (
      <>
        <P>If you have any questions about these Terms of Service, please contact us:</P>
        <UL items={[
          "Email: juniortech.school@gmail.com",
          "General enquiries: juniortech.school@gmail.com",
          "Website: juniortech.school/contact",
        ]} />
      </>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalLayout
      badge="📋 Legal"
      title="Terms of Service"
      subtitle="These terms govern your use of JuniorTech's website, courses, and coaching services. Please read them carefully."
      lastUpdated="May 2025"
      sections={sections}
      relatedLinks={[
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Parental Consent", href: "/parental-consent" },
        { label: "Refund Policy", href: "/refund-policy" },
      ]}
    />
  );
}
