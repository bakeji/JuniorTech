"use client";

// app/payment/page.tsx
//
// On load: reads enrollment from sessionStorage, then calls
// /api/nomba/create-virtual-account to get a real dynamic virtual account
// locked to the exact program price.

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// ─── Types ────────────────────────────────────────────────────────────────────
interface EnrollmentSession {
  enrollmentId: string;
  programLabel: string;
  programPrice: number;
  parentName: string;
  childName: string;
  email: string;
}

interface VirtualAccount {
  bankName: string;
  bankAccountNumber: string;
  bankAccountName: string;
}

// ─── Copy button ──────────────────────────────────────────────────────────────
function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="text-[10px] font-code px-2 py-1 rounded border border-jblue/30 text-blue-300/50 hover:border-jblue/60 hover:text-blue-300/80 transition-all"
    >
      {copied ? "Copied ✓" : "Copy"}
    </button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function PaymentPage() {
  const router = useRouter();
  const [enrollment, setEnrollment] = useState<EnrollmentSession | null>(null);
  const [virtualAccount, setVirtualAccount] = useState<VirtualAccount | null>(null);
  const [loadingAccount, setLoadingAccount] = useState(true);
  const [accountError, setAccountError] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem("jt_enrollment");
    if (!raw) {
      setNotFound(true);
      return;
    }

    let parsed: EnrollmentSession;
    try {
      parsed = JSON.parse(raw);
    } catch {
      setNotFound(true);
      return;
    }

    setEnrollment(parsed);

    // Create a dynamic virtual account locked to this enrollment's price
    const createAccount = async () => {
      try {
        const res = await fetch("/api/nomba/create-virtual-account", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            enrollmentId: parsed.enrollmentId,
            amount: parsed.programPrice,
            parentName: parsed.parentName,
          }),
        });

        if (!res.ok) throw new Error("Account creation failed");

        const account = await res.json();
        setVirtualAccount(account);
      } catch (err) {
        console.error("Virtual account error:", err);
        setAccountError(true);
      } finally {
        setLoadingAccount(false);
      }
    };

    createAccount();
  }, []);

  // ── No session (direct navigation) ───────────────────────────────────────
  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#060f1e] px-6">
        <div className="text-center max-w-sm">
          <p className="text-blue-200/40 text-sm mb-5">
            No enrollment found. Please fill out the enrollment form first.
          </p>
          <Link
            href="/enroll"
            className="inline-block text-sm font-bold px-5 py-2.5 rounded-lg text-white"
            style={{ background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)" }}
          >
            Go to Enroll
          </Link>
        </div>
      </div>
    );
  }

  // ── Initial load before enrollment is parsed ──────────────────────────────
  if (!enrollment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#060f1e]">
        <div className="w-8 h-8 rounded-full border-2 border-jblue/30 border-t-jblue animate-spin" />
      </div>
    );
  }

  // ─── Payment UI ───────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#060f1e] px-4 py-14 flex flex-col items-center">
      <div className="w-full max-w-md space-y-5">

        {/* Header */}
        <div className="mb-2">
          <p className="font-code text-xs text-blue-300/30 mb-1">Step 2 of 2</p>
          <h1 className="font-display text-2xl font-bold text-white">Complete Payment</h1>
          <p className="text-blue-200/40 text-sm mt-1">
            Transfer the exact amount below to secure your child&apos;s spot.
          </p>
        </div>

        {/* Order summary */}
        <div className="rounded-2xl border border-jblue/15 bg-[#0b1a35] p-5 space-y-4">
          <p className="font-code text-[10px] text-blue-300/30 uppercase tracking-widest">
            Order Summary
          </p>
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-white text-sm font-semibold leading-snug">
                  {enrollment.programLabel}
                </p>
                <p className="font-code text-xs text-blue-300/40 mt-0.5">
                  Student: {enrollment.childName}
                </p>
              </div>
              <p className="text-white font-bold text-sm whitespace-nowrap">
                ₦{enrollment.programPrice.toLocaleString()}
              </p>
            </div>
            <div className="border-t border-jblue/10" />
            <div className="flex items-center justify-between">
              <span className="font-code text-xs text-blue-300/40">Total</span>
              <span className="text-jgold font-bold text-base">
                ₦{enrollment.programPrice.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Email notice */}
        <div className="rounded-xl border border-jblue/20 bg-jblue/5 px-4 py-3.5 flex gap-3">
          <span className="text-jblue mt-0.5 shrink-0">✉</span>
          <div>
            <p className="text-white text-sm font-semibold">{enrollment.email}</p>
            <p className="text-blue-200/45 text-xs mt-1 leading-relaxed">
              Your dashboard access link will be sent to this address once payment
              is confirmed. If this email is wrong,{" "}
              <Link
                href="/enroll"
                className="text-jblue underline underline-offset-2 hover:text-blue-300 transition-colors"
              >
                go back and correct it
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Virtual account card */}
        <div className="rounded-2xl border border-jblue/20 bg-[#0b1a35] overflow-hidden">
          <div className="px-5 pt-5 pb-4">
            <p className="font-code text-[10px] text-blue-300/30 uppercase tracking-widest mb-4">
              Pay via Bank Transfer
            </p>

            {/* Loading state */}
            {loadingAccount && (
              <div className="space-y-4">
                {["Bank", "Account Number", "Account Name"].map((label) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-blue-300/40 text-xs font-code">{label}</span>
                    <div className="h-4 w-32 rounded bg-jblue/10 animate-pulse" />
                  </div>
                ))}
              </div>
            )}

            {/* Error state */}
            {!loadingAccount && accountError && (
              <div className="text-center py-4">
                <p className="text-red-400/70 text-xs mb-3">
                  Could not load account details. Please refresh the page.
                </p>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="text-xs text-jblue underline underline-offset-2"
                >
                  Refresh
                </button>
              </div>
            )}

            {/* Real account details */}
            {!loadingAccount && virtualAccount && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-blue-300/40 text-xs font-code">Bank</span>
                  <span className="text-white text-sm font-semibold">
                    {virtualAccount.bankName}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-blue-300/40 text-xs font-code">Account Number</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white text-sm font-bold tracking-widest font-code">
                      {virtualAccount.bankAccountNumber}
                    </span>
                    <CopyButton value={virtualAccount.bankAccountNumber} />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-blue-300/40 text-xs font-code">Account Name</span>
                  <span className="text-white text-sm font-semibold">
                    {virtualAccount.bankAccountName}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-blue-300/40 text-xs font-code">Amount</span>
                  <div className="flex items-center gap-2">
                    <span className="text-jgold font-bold text-sm font-code">
                      ₦{enrollment.programPrice.toLocaleString()}
                    </span>
                    <CopyButton value={String(enrollment.programPrice)} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Important note */}
          {!loadingAccount && virtualAccount && (
            <div className="border-t border-jblue/10 bg-jblue/5 px-5 py-3">
              <p className="text-blue-200/40 text-xs leading-relaxed">
                Transfer the{" "}
                <span className="text-white font-semibold">
                  exact amount of ₦{enrollment.programPrice.toLocaleString()}
                </span>{" "}
                to avoid delays. Payment is confirmed automatically — no receipt needed.
              </p>
            </div>
          )}
        </div>

        {/* Waiting indicator */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-jblue/15 bg-jblue/5">
          <div className="w-2 h-2 rounded-full bg-jblue/60 animate-pulse shrink-0" />
          <p className="text-blue-300/50 text-xs font-code">
            Waiting for payment confirmation... This page will update automatically.
          </p>
        </div>

        <p className="text-blue-300/25 text-xs text-center font-code">
          Having trouble? Email us at{" "}
          <a
            href="mailto:support@juniortech.ng"
            className="underline underline-offset-2 hover:text-blue-300/50 transition-colors"
          >
            support@juniortech.ng
          </a>
        </p>
      </div>
    </div>
  );
}