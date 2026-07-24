"use client";

import { useState } from "react";
import { formatDate } from "@/lib/data";
import type { Resource } from "@/lib/data";
import PageHeader from "@/components/pageHeader";
import Badge from "@/components/badge";
import { useResources } from "@/lib/hooks/useResources";

const typeIcon: Record<Resource["type"], string> = {
  PDF: "📄", Video: "🎬", Slides: "📊", Code: "💻", Link: "🔗",
};

export default function AdminResourcesPage() {
  const { data: resources, loading, error, add, remove } = useResources();
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "", description: "", course: "Basic" as Resource["course"],
    type: "PDF" as Resource["type"], url: "", month: 1 as 1 | 2 | 3,
  });

  async function handleAdd() {
    if (!form.title || !form.url) return;
    setSaving(true);
    try {
      await add({ ...form, uploadedDate: new Date().toISOString().split("T")[0] });
      setForm({ title: "", description: "", course: "Basic", type: "PDF", url: "", month: 1 });
      setShowForm(false);
    } catch (err) {
      console.error("Failed to add resource:", err);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      await remove(id);
    } catch (err) {
      console.error("Failed to delete resource:", err);
    }
  }

  const sel = <K extends keyof typeof form>(label: string, key: K, opts: string[]) => (
    <div>
      <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>{label}</label>
      <select value={form[key] as string} onChange={(e) => setForm((f) => ({ ...f, [key]: key === "month" ? Number(e.target.value) : e.target.value }))}
        className="w-full px-3 py-2.5 rounded-lg text-sm outline-none appearance-none"
        style={{ background: "#09111f", border: "1px solid rgba(245,166,35,0.25)", color: "#fff" }}>
        {opts.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <>
      <PageHeader
        title="Resources"
        subtitle="Upload and manage course materials for students."
        action={
          <button onClick={() => setShowForm(!showForm)}
            className="font-bold text-sm px-4 py-2.5 rounded-lg"
            style={{ background: "linear-gradient(135deg,#F5A623,#d4891a)", color: "#09111f" }}>
            + Add Resource
          </button>
        }
      />

      {showForm && (
        <div className="rounded-xl p-6 mb-6" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.25)" }}>
          <h3 className="font-bold text-white mb-5">Add New Resource</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>Title</label>
              <input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ background: "#09111f", border: "1px solid rgba(245,166,35,0.25)", color: "#fff" }} />
            </div>
            {sel("Course", "course", ["Basic", "Advanced", "All"])}
            {sel("Type", "type", ["PDF", "Video", "Slides", "Code", "Link"])}
            {sel("Month", "month", ["1", "2", "3"])}
            <div className="sm:col-span-2">
              <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>URL / Link</label>
              <input type="url" value={form.url} onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ background: "#09111f", border: "1px solid rgba(245,166,35,0.25)", color: "#fff" }} />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>Description</label>
            <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={2} className="w-full px-3 py-2.5 rounded-lg text-sm outline-none resize-none"
              style={{ background: "#09111f", border: "1px solid rgba(245,166,35,0.25)", color: "#fff" }} />
          </div>
          <div className="flex gap-3">
            <button onClick={handleAdd} disabled={saving}
              className="font-bold text-sm px-5 py-2.5 rounded-lg disabled:opacity-60"
              style={{ background: "linear-gradient(135deg,#F5A623,#d4891a)", color: "#09111f" }}>
              {saving ? "Saving..." : "Save Resource"}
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
        <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>Loading resources...</p>
      )}

      {!loading && error && (
        <p className="text-sm text-center py-10" style={{ color: "#f87171" }}>Failed to load resources: {error}</p>
      )}

      {!loading && !error && (
        <div className="space-y-3">
          {resources.map((res) => (
            <div key={res.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl"
              style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.1)" }}>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0"
                  style={{ background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.12)" }}>
                  {typeIcon[res.type]}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-white text-sm">{res.title}</p>
                    <Badge label={res.type} variant="gold" />
                    <Badge label={res.course} variant={res.course === "Basic" ? "blue" : res.course === "Advanced" ? "gold" : "gray"} />
                    <Badge label={`Month ${res.month}`} variant="gray" />
                  </div>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(148,163,184,0.5)" }}>{res.description}</p>
                  <p className="text-xs mt-0.5 font-mono" style={{ color: "rgba(148,163,184,0.3)" }}>Added {formatDate(res.uploadedDate)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a href={res.url} target="_blank" rel="noopener noreferrer"
                  className="text-xs px-3 py-1.5 rounded-lg"
                  style={{ background: "rgba(43,127,232,0.1)", border: "1px solid rgba(43,127,232,0.2)", color: "#60AAFF" }}>
                  View
                </a>
                <button onClick={() => handleDelete(res.id)}
                  className="text-xs px-3 py-1.5 rounded-lg"
                  style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.15)", color: "#f87171" }}>
                  Delete
                </button>
              </div>
            </div>
          ))}

          {resources.length === 0 && (
            <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>No resources added yet.</p>
          )}
        </div>
      )}
    </>
  );
}