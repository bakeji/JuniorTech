"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function EnrollCallbackPage() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference");
  const [status, setStatus] = useState<"checking" | "success" | "failed">("checking");

  useEffect(() => {
    if (!reference) {
      setStatus("failed");
      return;
    }

    fetch(`/api/paystack/verify?reference=${encodeURIComponent(reference)}`)
      .then((res) => res.json())
      .then((data) => setStatus(data.success ? "success" : "failed"))
      .catch(() => setStatus("failed"));
  }, [reference]);

  return (
    <div className="min-h-screen flex items-center justify-center px-6 text-center">
      {status === "checking" && <p className="text-blue-200/70">Confirming your payment...</p>}
      {status === "success" && (
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Payment Successful 🎉</h1>
          <p className="text-blue-200/70">Check your email for a sign-in link to your dashboard.</p>
        </div>
      )}
      {status === "failed" && (
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Payment Not Confirmed</h1>
          <p className="text-blue-200/70">If you were charged, contact support with your reference: {reference}</p>
        </div>
      )}
    </div>
  );
}