"use client";
import Badge from "@/components/badge";
import PageHeader from "@/components/pageHeader";
import { formatDate, formatCurrency } from "@/lib/data";
import { useStudentDashboard } from "@/lib/hooks/useStudentDashboard";

function mapPaymentStatus(status: string): "Confirmed" | "Pending" | "Failed" {
  if (status === "paid") return "Confirmed";
  if (status === "pending") return "Pending";
  return "Failed"; // covers "failed" and "mismatch"
}

export default function PaymentPage() {
  const { data: student, loading, error } = useStudentDashboard();

  return (
    <>
      <PageHeader
        title="Payment Receipt"
        subtitle="Your payment history and enrollment confirmation."
      />

      {loading && (
        <div className="rounded-xl p-10 text-center" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
          <p style={{ color: "rgba(148,163,184,0.5)" }}>Loading your receipt...</p>
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl p-10 text-center" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
          <p style={{ color: "#f87171" }}>Failed to load payment records: {error}</p>
        </div>
      )}

      {!loading && !error && !student && (
        <div className="rounded-xl p-10 text-center" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
          <p style={{ color: "rgba(148,163,184,0.5)" }}>No payment records found.</p>
        </div>
      )}

      {!loading && !error && student && (
        <div className="space-y-6">
          <div className="rounded-2xl overflow-hidden"
            style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.18)" }}>

            {/* Receipt header */}
            <div className="px-6 py-5 flex items-center justify-between"
              style={{ background: "linear-gradient(135deg,#0e1f3d,#162a52)", borderBottom: "1px solid rgba(43,127,232,0.15)" }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm"
                  style={{ background: "#2B7FE8", color: "#fff" }}>JT</div>
                <div>
                  <p className="font-bold text-white">JuniorTech Virtual Tech School</p>
                  <p className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>Payment Receipt</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm font-bold" style={{ color: "#F5A623" }}>{student.id}</p>
                <Badge
                  label={mapPaymentStatus(student.paymentStatus)}
                  variant={student.paymentStatus === "paid" ? "green" : student.paymentStatus === "pending" ? "gold" : "red"}
                />
              </div>
            </div>

            {/* Receipt body */}
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-xs font-mono mb-3" style={{ color: "rgba(148,163,184,0.4)" }}>STUDENT DETAILS</p>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>Name</p>
                      <p className="text-white font-semibold text-sm">{student.childName}</p>
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>Email</p>
                      <p className="text-white text-sm">{student.email}</p>
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>Parent / Guardian</p>
                      <p className="text-white text-sm">{student.parentName}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-mono mb-3" style={{ color: "rgba(148,163,184,0.4)" }}>PAYMENT DETAILS</p>
                  <div className="space-y-2">
                    <div>
                      <p className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>Course</p>
                      <p className="text-white font-semibold text-sm">{student.programTitle}</p>
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>Payment Method</p>
                      <p className="text-white text-sm">Paystack</p>
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>Transaction Reference</p>
                      <p className="font-mono text-sm" style={{ color: "#60AAFF" }}>{student.id}</p>
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>Date</p>
                      <p className="text-white text-sm">
                        {student.paidAt ? formatDate(student.paidAt.toISOString()) : "—"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-dashed border-t my-5" style={{ borderColor: "rgba(43,127,232,0.2)" }} />

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>Total Amount Paid</p>
                  <p className="text-3xl font-bold text-white mt-1">
                    ₦{student.amountPaid}
                  </p>
                </div>
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-2 font-semibold text-sm px-5 py-2.5 rounded-lg transition-all"
                  style={{ background: "rgba(43,127,232,0.1)", border: "1px solid rgba(43,127,232,0.25)", color: "#60AAFF" }}>
                  🖨️ Print Receipt
                </button>
              </div>

              {student.paymentStatus === "paid" && (
                <div className="mt-5 p-3 rounded-lg flex items-center gap-2"
                  style={{ background: "rgba(74,222,128,0.07)", border: "1px solid rgba(74,222,128,0.2)" }}>
                  <span className="text-green-400">✓</span>
                  <p className="text-xs" style={{ color: "rgba(74,222,128,0.8)" }}>
                    Payment confirmed by JuniorTech. Course access is active.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}