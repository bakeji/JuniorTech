"use client";

import { useState } from "react";
import { currentStudent, formatDate } from "@/lib/data";
import PageHeader from "@/components/pageHeader";
import Badge from "@/components/badge";

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: currentStudent.name,
    email: currentStudent.email,
    phone: currentStudent.phone,
    parentName: currentStudent.parentName,
    parentEmail: currentStudent.parentEmail,
  });
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  }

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
                <button onClick={() => setEditing(false)}
                  className="text-sm px-4 py-2 rounded-lg"
                  style={{ background: "rgba(148,163,184,0.08)", border: "1px solid rgba(148,163,184,0.15)", color: "#94a3b8" }}>
                  Cancel
                </button>
                <button onClick={handleSave}
                  className="text-sm font-bold px-4 py-2 rounded-lg"
                  style={{ background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)", color: "#fff" }}>
                  Save Changes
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
          {/* Avatar card */}
          <div className="rounded-xl p-6 text-center" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.15)" }}>
            <div className="w-20 h-20 rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-4"
              style={{ background: "rgba(43,127,232,0.15)", color: "#2B7FE8", border: "2px solid rgba(43,127,232,0.3)" }}>
              {currentStudent.avatar}
            </div>
            <p className="font-bold text-white text-lg">{form.name}</p>
            <p className="text-sm mt-1" style={{ color: "rgba(148,163,184,0.6)" }}>Age {currentStudent.age}</p>
            <div className="mt-3 flex justify-center">
              <Badge label={currentStudent.status} variant={currentStudent.status === "Active" ? "green" : "gray"} />
            </div>
          </div>

          {/* Course info card */}
          <div className="rounded-xl p-5" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <p className="text-xs font-mono mb-4" style={{ color: "rgba(148,163,184,0.4)" }}>ENROLLMENT INFO</p>
            <div className="space-y-3">
              {[
                { label: "Course", value: `${currentStudent.course} Web Development` },
                { label: "Enrolled", value: formatDate(currentStudent.enrolledDate) },
                { label: "Duration", value: "3 Months" },
                { label: "Format", value: "100% Online" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-start justify-between">
                  <span className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>{label}</span>
                  <span className="text-xs text-white text-right max-w-[60%]">{value}</span>
                </div>
              ))}
            </div>

            {/* Progress */}
            <div className="mt-5">
              <div className="flex justify-between text-xs mb-1.5">
                <span style={{ color: "rgba(148,163,184,0.5)" }}>Progress</span>
                <span style={{ color: "#F5A623" }}>{currentStudent.progress}%</span>
              </div>
              <div className="h-2 rounded-full" style={{ background: "rgba(43,127,232,0.15)" }}>
                <div className="h-full rounded-full" style={{ width: `${currentStudent.progress}%`, background: "linear-gradient(90deg,#2B7FE8,#F5A623)" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Right: editable form */}
        <div className="lg:col-span-2 space-y-5">
          {/* Student details */}
          <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <p className="text-xs font-mono mb-5" style={{ color: "rgba(148,163,184,0.4)" }}>STUDENT DETAILS</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {field("Full Name", "name")}
              {field("Email Address", "email", "email")}
              {field("Phone Number", "phone", "tel")}
            </div>
          </div>

          {/* Parent / Guardian */}
          <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <p className="text-xs font-mono mb-5" style={{ color: "rgba(148,163,184,0.4)" }}>PARENT / GUARDIAN DETAILS</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {field("Parent / Guardian Name", "parentName")}
              {field("Parent / Guardian Email", "parentEmail", "email")}
            </div>
          </div>

          {/* Change password */}
          <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <p className="text-xs font-mono mb-5" style={{ color: "rgba(148,163,184,0.4)" }}>CHANGE PASSWORD</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>Current Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
                  style={{ background: "#09111f", border: "1px solid rgba(43,127,232,0.2)", color: "#fff" }} />
              </div>
              <div>
                <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>New Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 rounded-lg text-sm outline-none"
                  style={{ background: "#09111f", border: "1px solid rgba(43,127,232,0.2)", color: "#fff" }} />
              </div>
            </div>
            <button className="mt-4 text-sm font-semibold px-4 py-2 rounded-lg"
              style={{ background: "rgba(43,127,232,0.1)", border: "1px solid rgba(43,127,232,0.2)", color: "#60AAFF" }}>
              Update Password
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
