"use client";
import { useState } from "react";
import PageHeader from "@/components/pageHeader";
import Badge from "@/components/badge";
import { formatDate } from "@/lib/data";
import type { ClassSession } from "@/lib/data";
import { useClasses } from "@/lib/hooks/useClasses";

export default function AdminClassesPage() {
  const { data: sessions, loading, error, add, remove } = useClasses();
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "", course: "Basic" as "Basic" | "Advanced", instructor: "",
    date: "", time: "", duration: "1.5 hours", meetLink: "",
  });

  async function handleAdd() {
    if (!form.title || !form.date || !form.meetLink) return;
    setSaving(true);
    try {
      await add({ ...form, status: "Upcoming" });
      setForm({ title: "", course: "Basic", instructor: "", date: "", time: "", duration: "1.5 hours", meetLink: "" });
      setShowForm(false);
    } catch (err) {
      console.error("Failed to add class:", err);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await remove(id);
    } catch (err) {
      console.error("Failed to delete class:", err);
    }
  }

  const input = (label: string, key: keyof typeof form, type = "text", opts?: string[]) => (
    <div>
      <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>{label}</label>
      {opts ? (
        <select value={form[key]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
          className="w-full px-3 py-2.5 rounded-lg text-sm outline-none appearance-none"
          style={{ background: "#09111f", border: "1px solid rgba(245,166,35,0.25)", color: "#fff" }}>
          {opts.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} value={form[key]} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
          className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
          style={{ background: "#09111f", border: "1px solid rgba(245,166,35,0.25)", color: "#fff" }} />
      )}
    </div>
  );

  return (
    <>
      <PageHeader
        title="Class Management"
        subtitle="Schedule classes, add meet links and manage sessions."
        action={
          <button onClick={() => setShowForm(!showForm)}
            className="font-bold text-sm px-4 py-2.5 rounded-lg"
            style={{ background: "linear-gradient(135deg,#F5A623,#d4891a)", color: "#09111f" }}>
            + Add Class
          </button>
        }
      />

      {showForm && (
        <div className="rounded-xl p-6 mb-6" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.25)" }}>
          <h3 className="font-bold text-white mb-5">Schedule New Class</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {input("Class Title", "title")}
            {input("Course", "course", "text", ["Basic", "Advanced"])}
            {input("Instructor", "instructor")}
            {input("Date", "date", "date")}
            {input("Time", "time", "time")}
            {input("Duration", "duration", "text", ["1 hour", "1.5 hours", "2 hours"])}
          </div>
          {input("Google Meet / Zoom Link", "meetLink", "url")}
          <div className="flex gap-3 mt-5">
            <button onClick={handleAdd} disabled={saving}
              className="font-bold text-sm px-5 py-2.5 rounded-lg disabled:opacity-60"
              style={{ background: "linear-gradient(135deg,#F5A623,#d4891a)", color: "#09111f" }}>
              {saving ? "Saving..." : "Save Class"}
            </button>
            <button onClick={() => setShowForm(false)}
              className="text-sm px-5 py-2.5 rounded-lg"
              style={{ background: "rgba(148,163,184,0.08)", border: "1px solid rgba(148,163,184,0.15)", color: "#94a3b8" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {loading && (
        <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>Loading classes...</p>
      )}

      {!loading && error && (
        <p className="text-sm text-center py-10" style={{ color: "#f87171" }}>Failed to load classes: {error}</p>
      )}

      {!loading && !error && (
        <div className="space-y-3">
          {sessions.map((cls) => (
            <div key={cls.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl"
              style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.1)" }}>
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-xl flex flex-col items-center justify-center"
                  style={{ background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.15)" }}>
                  <span className="text-xs font-mono" style={{ color: "#F5A623" }}>
                    {new Date(cls.date).toLocaleString("en-GB", { month: "short" }).toUpperCase()}
                  </span>
                  <span className="font-bold text-white">{new Date(cls.date).getDate()}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <p className="font-semibold text-white">{cls.title}</p>
                    <Badge label={cls.course} variant={cls.course === "Basic" ? "blue" : "gold"} />
                    <Badge label={cls.status} variant={cls.status === "Upcoming" ? "green" : cls.status === "Live" ? "red" : "gray"} />
                  </div>
                  <p className="text-xs" style={{ color: "rgba(148,163,184,0.55)" }}>
                    {formatDate(cls.date)} · {cls.time} · {cls.duration} · {cls.instructor}
                  </p>
                  <p className="text-xs mt-0.5 font-mono truncate max-w-xs" style={{ color: "rgba(43,127,232,0.7)" }}>
                    {cls.meetLink}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a href={cls.meetLink} target="_blank" rel="noopener noreferrer"
                  className="text-xs px-3 py-1.5 rounded-lg font-semibold"
                  style={{ background: "rgba(43,127,232,0.1)", border: "1px solid rgba(43,127,232,0.2)", color: "#60AAFF" }}>
                  Open Link
                </a>
                <button onClick={() => handleDelete(cls.id)}
                  className="text-xs px-3 py-1.5 rounded-lg"
                  style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.15)", color: "#f87171" }}>
                  Delete
                </button>
              </div>
            </div>
          ))}

          {sessions.length === 0 && (
            <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>No classes scheduled yet.</p>
          )}
        </div>
      )}
    </>
  );
}