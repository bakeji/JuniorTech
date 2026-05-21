import type { Metadata } from "next";
import LegalLayout from "@/components/legalLayout";
import React from "react";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "JuniorTech's refund policy — how refunds work for courses and coaching packages.",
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

const Table = ({ rows }: { rows: { scenario: string; eligibility: string; amount: string }[] }) => (
  <div className="overflow-x-auto mt-3">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="border-b border-jblue/20">
          <th className="text-left text-white font-display font-bold py-2 pr-6">Scenario</th>
          <th className="text-left text-white font-display font-bold py-2 pr-6">Eligible?</th>
          <th className="text-left text-white font-display font-bold py-2">Refund Amount</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-jblue/10">
        {rows.map(({ scenario, eligibility, amount }) => (
          <tr key={scenario}>
            <td className="py-2.5 pr-6 text-blue-200/65">{scenario}</td>
            <td className="py-2.5 pr-6">
              <span className={`font-code text-xs px-2 py-0.5 rounded-full border ${
                eligibility === "Yes"
                  ? "text-green-400 bg-green-400/10 border-green-400/25"
                  : eligibility === "Partial"
                  ? "text-jgold bg-jgold/10 border-jgold/25"
                  : "text-red-400 bg-red-400/10 border-red-400/25"
              }`}>
                {eligibility}
              </span>
            </td>
            <td className="py-2.5 text-blue-200/65">{amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const sections = [
  {
    heading: "Our Commitment to Fairness",
    content: (
      <>
        <P>At JuniorTech, we want every family to feel confident when enrolling. We understand that circumstances change, and we aim to handle all refund requests with fairness, transparency, and good judgment.</P>
        <P>All payments are made directly to JuniorTech — no third-party payment processors are involved. Refunds are issued manually by our team using the same payment method you used to pay (bank transfer, mobile money, etc.), or an agreed alternative.</P>
        <P>If you have any concerns about a payment or need to discuss a refund, we encourage you to contact us as early as possible — the sooner we know, the more we can help.</P>
      </>
    ),
  },
  {
    heading: "How Payments Work",
    content: (
      <>
        <P>JuniorTech does not use a third-party payment platform. All fees are paid directly to JuniorTech via:</P>
        <UL items={[
          "Bank transfer to our provided account details",
          "Mobile money (where applicable)",
          "Any other direct payment method agreed upon during enrollment",
        ]} />
        <P>Once payment is confirmed and received, our team will activate your child's course access and send a confirmation email. Please retain your payment receipt or transfer confirmation — you will need it if you ever request a refund.</P>
        <P>If you have made a payment and have not heard from us within 24 hours, please contact us at <span className="text-jblue-light">juniortech.school@gmail.com</span>.</P>
      </>
    ),
  },
  {
    heading: "Course Refund Policy",
    content: (
      <>
        <P>The following refund schedule applies to all standard course enrollments (Basic Web Development and Advanced Web Development):</P>
        <Table rows={[
          { scenario: "Request before course starts", eligibility: "Yes", amount: "100% full refund" },
          { scenario: "Request within 7 days of course start", eligibility: "Yes", amount: "100% full refund" },
          { scenario: "Request between Day 8 and end of Month 1", eligibility: "Partial", amount: "50% refund" },
          { scenario: "Request after Month 1 is completed", eligibility: "No", amount: "No refund" },
          { scenario: "Student removed for code of conduct violation", eligibility: "No", amount: "No refund" },
          { scenario: "Course cancelled by JuniorTech", eligibility: "Yes", amount: "100% full refund" },
        ]} />
        <p className="mt-3">The refund window starts from the date your child&apos;s course access is activated, not the date of payment.</p>
      </>
    ),
  },
  {
    heading: "Private Coaching Refund Policy",
    content: (
      <>
        <P>Refund terms for private coaching packages differ slightly due to the personalised nature of the service:</P>
        <Table rows={[
          { scenario: "Request before any sessions are held", eligibility: "Yes", amount: "100% full refund" },
          { scenario: "Request after 1 session completed", eligibility: "Partial", amount: "Refund for unused sessions only" },
          { scenario: "Request after 2+ sessions completed", eligibility: "Partial", amount: "Refund for unused sessions only" },
          { scenario: "Missed sessions (no notice given)", eligibility: "No", amount: "Session is forfeited" },
          { scenario: "Session cancelled by JuniorTech instructor", eligibility: "Yes", amount: "Full session credit or reschedule" },
          { scenario: "Package cancelled by JuniorTech", eligibility: "Yes", amount: "100% refund for unused sessions" },
        ]} />
        <p className="mt-3">Unused sessions in a coaching package expire <strong className="text-white">6 months</strong> after the purchase date and are not refundable after expiry.</p>
        <p>If you need to cancel a single session, please give at least <strong className="text-white">12 hours&apos; notice</strong> to reschedule without losing the session.</p>
      </>
    ),
  },
  {
    heading: "Exceptional Circumstances",
    content: (
      <>
        <P>We understand that life happens. In the following situations, we will consider refund requests outside our standard policy on a case-by-case basis:</P>
        <UL items={[
          "Serious illness or medical emergency affecting the student or immediate family member",
          "Bereavement of an immediate family member",
          "Prolonged loss of internet access beyond the student's control",
          "Technical failure on JuniorTech's side that prevented course access",
          "Any other genuine exceptional circumstance at JuniorTech's discretion",
        ]} />
        <P>To request a compassionate review, email us at <span className="text-jblue-light">juniortech.school@gmail.com</span> with a brief explanation. We will respond within 3 business days. Supporting documentation may be requested.</P>
      </>
    ),
  },
  {
    heading: "How to Request a Refund",
    content: (
      <>
        <P>To request a refund, follow these steps:</P>
        <UL items={[
          "Step 1 — Email juniortech.school@gmail.com with the subject line: \"Refund Request — [Your Child's Name]\"",
          "Step 2 — Include your full name, the course or package you enrolled in, the date of payment, and your reason for requesting a refund",
          "Step 3 — Attach or reference your payment receipt or transfer confirmation",
          "Step 4 — Our team will review your request and respond within 3 business days",
          "Step 5 — If approved, the refund will be processed within 5–7 business days to the original payment method or agreed alternative",
        ]} />
        <P>We do not accept refund requests via social media or phone. All refund requests must be submitted in writing by email so we have a clear record.</P>
      </>
    ),
  },
  {
    heading: "Non-Refundable Items",
    content: (
      <>
        <P>The following are not eligible for a refund under any circumstances:</P>
        <UL items={[
          "Course materials or resources that have been downloaded or accessed",
          "Certificates of completion that have already been issued",
          "Sessions or months of a course that have been fully delivered",
          "Coaching sessions that were missed without at least 12 hours' notice",
          "Coaching session packages where sessions have expired (6 months after purchase)",
          "Enrollments cancelled due to a code of conduct violation",
        ]} />
      </>
    ),
  },
  {
    heading: "Contact Us",
    content: (
      <>
        <P>If you have any questions about this refund policy or want to discuss a specific situation before enrolling, we&apos;re always happy to talk:</P>
        <UL items={[
          "Email: juniortech.school@gmail.com",
          "Response time: within 24 hours on business days",
          "For refund requests, use subject line: \"Refund Request — [Child's Name]\"",
        ]} />
        <P>We genuinely want every family to have a great experience with JuniorTech. If something hasn&apos;t gone right, please reach out — we&apos;d rather find a solution than leave anyone unhappy.</P>
      </>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalLayout
      badge="💳 Payments"
      title="Refund Policy"
      subtitle="We want every family to enroll with confidence. Here's exactly how refunds work at JuniorTech — clearly and honestly."
      lastUpdated="May 2025"
      sections={sections}
      relatedLinks={[
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms-of-service" },
        { label: "Parental Consent", href: "/parental-consent" },
      ]}
    />
  );
}
