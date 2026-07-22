"use client";

import { useEffect, useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase.config";
import { formatDate } from "@/lib/data";
import PageHeader from "@/components/pageHeader";
import Badge from "@/components/badge";
import { useStudentDashboard } from "@/lib/hooks/useStudentDashboard";

function initials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

export default function ProfilePage() {
  const { data: student, loading } = useStudentDashboard();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ childName: "", parentName: "" });

  useEffect(() => {
    if (student) {
      setForm({ childName: student.childName, parentName: student.parentName });
    }
  }, [student]);

  async function handleSave() {
    if (!student) return;
    setSaving(true);
    try {
      await updateDoc(doc(db, "enrollments", student.id), {
        childName: form.childName,
        parentName: form.parentName,
      });
      setSaved(true);
      setEditing(false);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error("Failed to update profile:", err);
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>Loading your profile...</p>;
  }

  if (!student) {
    return <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>No enrollment found for this account.</p>;
  }

  // const courseLevel = student.program.includes("advanced") ? "Advanced" : "Basic";

  const field = (label: string, key: keyof typeof form, type = "text") => (
    <div>
      <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>{label}</label>
      {editing ? (
        <input
          type={type}
          value={form[key]}
          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
          className="w-full px-4 py-2.5 rounded-lg text-sm text-white outline-none transition-colors"
          style={{ background: "#09111f", border: "1px solid rgba(43,127,232,0.3)", color: "#fff" }}
        />
      ) : (
        <p className="text-white text-sm py-2.5">{form[key]}</p>
      )}
    </div>
  );

  return (
    <>
      <PageHeader
        title="My Profile"
        subtitle="View and update your personal details."
        action={
          <div className="flex items-center gap-2">
            {saved && <span className="text-xs text-green-400">✓ Saved</span>}
            {editing ? (
              <>
                <button onClick={() => setEditing(false)} disabled={saving}
                  className="text-sm px-4 py-2 rounded-lg disabled:opacity-60"
                  style={{ background: "rgba(148,163,184,0.08)", border: "1px solid rgba(148,163,184,0.15)", color: "#94a3b8" }}>
                  Cancel
                </button>
                <button onClick={handleSave} disabled={saving}
                  className="text-sm font-bold px-4 py-2 rounded-lg disabled:opacity-60"
                  style={{ background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)", color: "#fff" }}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </>
            ) : (
              <button onClick={() => setEditing(true)}
                className="text-sm font-bold px-4 py-2 rounded-lg"
                style={{ background: "rgba(43,127,232,0.12)", border: "1px solid rgba(43,127,232,0.25)", color: "#60AAFF" }}>
                ✏️ Edit Profile
              </button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: avatar + course info */}
        <div className="space-y-5">
          <div className="rounded-xl p-6 text-center" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.15)" }}>
            <div className="w-20 h-20 rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-4"
              style={{ background: "rgba(43,127,232,0.15)", color: "#2B7FE8", border: "2px solid rgba(43,127,232,0.3)" }}>
              {initials(form.childName)}
            </div>
            <p className="font-bold text-white text-lg">{form.childName}</p>
            <p className="text-sm mt-1" style={{ color: "rgba(148,163,184,0.6)" }}>Age {student.childAge}</p>
            <div className="mt-3 flex justify-center">
              <Badge label={student.paymentStatus === "paid" ? "Active" : student.paymentStatus} variant={student.paymentStatus === "paid" ? "green" : "gray"} />
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <p className="text-xs font-mono mb-4" style={{ color: "rgba(148,163,184,0.4)" }}>ENROLLMENT INFO</p>
            <div className="space-y-3">
              {[
                { label: "Course", value: student.programTitle },
                { label: "Enrolled", value: student.paidAt ? formatDate(student.paidAt.toISOString()) : "—" },
                { label: "Duration", value: "3 Months" },
                { label: "Format", value: "100% Online" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-start justify-between">
                  <span className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>{label}</span>
                  <span className="text-xs text-white text-right max-w-[60%]">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: editable form */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <p className="text-xs font-mono mb-5" style={{ color: "rgba(148,163,184,0.4)" }}>STUDENT DETAILS</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {field("Full Name", "childName")}
              <div>
                <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>Email Address</label>
                <p className="text-white text-sm py-2.5">{student.email}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <p className="text-xs font-mono mb-5" style={{ color: "rgba(148,163,184,0.4)" }}>PARENT / GUARDIAN DETAILS</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {field("Parent / Guardian Name", "parentName")}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}