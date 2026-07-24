"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import PageHeader from "@/components/pageHeader";
import { useAdminProfile } from "@/lib/hooks/useAdminProfile";

export default function AdminSettingsPage() {
  const { profile, loading, updateName, changePassword } = useAdminProfile();

  const [name, setName] = useState("");
  const [savingName, setSavingName] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [changingPassword, setChangingPassword] = useState(false);

  useEffect(() => {
    if (profile) setName(profile.name);
  }, [profile]);

  async function handleNameSave() {
    setSavingName(true);
    try {
      await updateName(name);
      toast.success("Name updated.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update name.");
    } finally {
      setSavingName(false);
    }
  }

  async function handlePasswordChange() {
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New passwords don't match.");
      return;
    }

    setChangingPassword(true);
    try {
      await changePassword(currentPassword, newPassword);
      toast.success("Password updated.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      console.error(err);
      if (err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        toast.error("Current password is incorrect.");
      } else {
        toast.error("Failed to update password.");
      }
    } finally {
      setChangingPassword(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>Loading settings...</p>;
  }

  if (!profile) {
    return <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>Not signed in.</p>;
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your admin account details." />

      <div className="max-w-xl space-y-6">
        {/* Profile */}
        <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.15)" }}>
          <p className="text-xs font-mono mb-5" style={{ color: "rgba(148,163,184,0.4)" }}>PROFILE</p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>Email</label>
              <p className="text-white text-sm py-2.5">{profile.email}</p>
            </div>
            <div>
              <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>Display Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ background: "#09111f", border: "1px solid rgba(245,166,35,0.25)", color: "#fff" }}
              />
            </div>
            <button
              onClick={handleNameSave}
              disabled={savingName}
              className="font-bold text-sm px-5 py-2.5 rounded-lg disabled:opacity-60"
              style={{ background: "linear-gradient(135deg,#F5A623,#d4891a)", color: "#09111f" }}
            >
              {savingName ? "Saving..." : "Save Name"}
            </button>
          </div>
        </div>

        {/* Password */}
        <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.15)" }}>
          <p className="text-xs font-mono mb-5" style={{ color: "rgba(148,163,184,0.4)" }}>CHANGE PASSWORD</p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ background: "#09111f", border: "1px solid rgba(245,166,35,0.25)", color: "#fff" }}
              />
            </div>
            <div>
              <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ background: "#09111f", border: "1px solid rgba(245,166,35,0.25)", color: "#fff" }}
              />
            </div>
            <div>
              <label className="block text-xs font-mono mb-1.5" style={{ color: "rgba(148,163,184,0.5)" }}>Confirm New Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ background: "#09111f", border: "1px solid rgba(245,166,35,0.25)", color: "#fff" }}
              />
            </div>
            <button
              onClick={handlePasswordChange}
              disabled={changingPassword}
              className="font-bold text-sm px-5 py-2.5 rounded-lg disabled:opacity-60"
              style={{ background: "linear-gradient(135deg,#F5A623,#d4891a)", color: "#09111f" }}
            >
              {changingPassword ? "Updating..." : "Update Password"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}