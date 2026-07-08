import { courses, coachingPlans } from "@/lib/courses";

const PAYSTACK_BASE = "https://api.paystack.co";

export function getAmountKobo(program: string): number {
  if (program.startsWith("coaching-")) {
    const planId = program.replace("coaching-", "");
    const plan = coachingPlans.find((p) => p.id === planId);
    if (!plan) throw new Error(`Unknown coaching plan: ${program}`);
    return plan.price * 100;
  }

  const course = courses.find((c) => c.id === program);
  if (!course) throw new Error(`Unknown course: ${program}`);
  return course.price * 100;
}

export async function initializePaystackTransaction(params: {
  email: string;
  amountKobo: number;
  reference: string;
  callbackUrl: string;
}) {
  const res = await fetch(`${PAYSTACK_BASE}/transaction/initialize`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env. NEXT_PUBLIC_PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: params.email,
      amount: params.amountKobo,
      reference: params.reference,
      callback_url: params.callbackUrl,
    }),
  });

  const data = await res.json();
  if (!res.ok || !data.status) {
    throw new Error(data.message || "Failed to initialize Paystack transaction");
  }
  return data.data as { authorization_url: string; access_code: string; reference: string };
}


export async function verifyPaystackTransaction(reference: string) {
  const res = await fetch(`${PAYSTACK_BASE}/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${process.env.NEXT_PUBLIC_PAYSTACK_SECRET_KEY}` },
  });
  const data = await res.json();
  if (!res.ok || !data.status) {
    throw new Error(data.message || "Failed to verify transaction");
  }
  return data.data as { status: string; reference: string; amount: number; customer: { email: string } };
}