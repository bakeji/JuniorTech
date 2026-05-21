import LegalLayout from "@/components/legalLayout";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "JuniorTech's privacy policy — how we collect, use and protect your data.",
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

import React from "react";

const sections = [
  {
    heading: "Introduction",
    content: (
      <>
        <P>JuniorTech Virtual Tech School (&quot;JuniorTech&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting the privacy of all users of our website and services, with particular care given to the protection of data relating to children under the age of 18.</P>
        <P>This Privacy Policy explains what information we collect, why we collect it, how it is used, and how we protect it. By using our website or enrolling in our courses, you agree to the terms of this policy.</P>
        <P>If you have any questions, contact us at <span className="text-jblue-light">juniortech.school@gmail.com</span>.</P>
      </>
    ),
  },
  {
    heading: "Information We Collect",
    content: (
      <>
        <P>We collect the following categories of information:</P>
        <p className="font-semibold text-white mt-3 mb-1">From Parents / Guardians during enrollment:</p>
        <UL items={[
          "Full name of parent or guardian",
          "Email address and phone number",
          "Child's first name and age",
          "Payment information (bank transfer details or mobile money reference provided directly to JuniorTech — no card data is collected or stored)",
          "Parental consent acknowledgement",
        ]} />
        <p className="font-semibold text-white mt-4 mb-1">From Students during courses:</p>
        <UL items={[
          "Course progress and completion data",
          "Project submissions and work",
          "Session attendance records (for private coaching)",
        ]} />
        <p className="font-semibold text-white mt-4 mb-1">Automatically collected data:</p>
        <UL items={[
          "IP address and browser type",
          "Pages visited and time spent on site",
          "Device type (via cookies and analytics tools)",
        ]} />
      </>
    ),
  },
  {
    heading: "How We Use Your Information",
    content: (
      <>
        <P>We use the information we collect solely for the following purposes:</P>
        <UL items={[
          "Processing course enrollments and payments",
          "Communicating with parents/guardians about course updates, schedules, and student progress",
          "Delivering course content and private coaching sessions",
          "Sending important service notifications (e.g. schedule changes, policy updates)",
          "Improving our curriculum and platform based on usage patterns",
          "Responding to enquiries submitted via our contact form",
          "Complying with legal obligations",
        ]} />
        <P>We do <strong className="text-white">not</strong> sell, rent, or share your personal information with third parties for marketing purposes.</P>
      </>
    ),
  },
  {
    heading: "Children's Privacy (COPPA & GDPR-K Compliance)",
    content: (
      <>
        <P>The protection of children's data is our highest priority. JuniorTech serves students aged 10–16. All enrollments require verifiable parental or guardian consent before a minor's data is collected or processed.</P>
        <UL items={[
          "We do not knowingly collect personal data from children without explicit parental consent",
          "Children's data is never used for advertising or profiling purposes",
          "Student accounts are accessible only to the student and their parent/guardian",
          "Parents may request to review, modify, or delete their child's data at any time by contacting us",
          "We retain student data only as long as necessary to deliver the enrolled course or coaching program",
        ]} />
        <P>If you believe we have inadvertently collected data from a child without proper consent, please contact us immediately at <span className="text-jblue-light">juniortech.school@gmail.com</span>.</P>
      </>
    ),
  },
  {
    heading: "Cookies & Tracking",
    content: (
      <>
        <P>Our website uses cookies and similar technologies to improve your experience. We use:</P>
        <UL items={[
          "Essential cookies — required for the website to function (login sessions, form state)",
          "Analytics cookies — to understand how visitors use our site (we use privacy-respecting analytics)",
          "Preference cookies — to remember settings like language or theme",
        ]} />
        <P>We do not use advertising cookies or third-party tracking pixels. You may disable cookies in your browser settings, though this may affect functionality.</P>
      </>
    ),
  },
  {
    heading: "Data Storage & Security",
    content: (
      <>
        <P>Your data is stored on secure servers with industry-standard protections including:</P>
        <UL items={[
          "SSL/TLS encryption for all data in transit",
          "Encrypted storage for sensitive personal information",
          "Access controls — only authorised staff can access student records",
          "Regular security audits and software updates",
        ]} />
        <P>We retain personal data for as long as your enrollment is active, plus a maximum of 12 months thereafter unless required by law to retain it longer. You may request deletion at any time.</P>
      </>
    ),
  },
  {
    heading: "Your Rights",
    content: (
      <>
        <P>As a parent, guardian, or adult user, you have the right to:</P>
        <UL items={[
          "Access — request a copy of the personal data we hold about you or your child",
          "Correction — ask us to correct any inaccurate or incomplete data",
          "Deletion — request that we delete your or your child's data ('right to be forgotten')",
          "Objection — object to certain types of processing",
          "Portability — request your data in a portable format",
          "Withdrawal of consent — withdraw consent at any time without affecting prior lawful processing",
        ]} />
        <P>To exercise any of these rights, email us at <span className="text-jblue-light">juniortech.school@gmail.com</span>. We will respond within 30 days.</P>
      </>
    ),
  },
  {
    heading: "Third-Party Services",
    content: (
      <>
        <P>JuniorTech does <strong className="text-white">not</strong> use a third-party payment processor. All fees are paid directly to JuniorTech via bank transfer or mobile money. We do not collect, process, or store any card or wallet credentials.</P>
        <P>We do use the following third-party services for other aspects of our operation. Each has their own privacy policy:</P>
        <UL items={[
          "Video conferencing platform — for delivering private coaching sessions",
          "Email service provider — for transactional and notification emails",
          "Analytics platform — for privacy-respecting website analytics",
        ]} />
        <P>We share only the minimum data required with each provider and ensure they meet adequate data protection standards. None of these providers receive payment-related information.</P>
      </>
    ),
  },
  {
    heading: "Changes to This Policy",
    content: (
      <>
        <P>We may update this Privacy Policy from time to time. When we do, we will update the &quot;Last Updated&quot; date at the top of this page and, where changes are material, notify enrolled families via email.</P>
        <P>Continued use of our services after changes are posted constitutes acceptance of the updated policy.</P>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      badge="📄 Legal"
      title="Privacy Policy"
      subtitle="We take the privacy of your family seriously. Here's exactly how we handle your data — plainly and honestly."
      lastUpdated="May 2025"
      sections={sections}
      relatedLinks={[
        { label: "Terms of Service", href: "/terms-of-service" },
        { label: "Parental Consent", href: "/parental-consent" },
        { label: "Refund Policy", href: "/refund-policy" },
      ]}
    />
  );
}
