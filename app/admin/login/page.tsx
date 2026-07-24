"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { app, db } from "@/lib/firebase.config";

const adminSchema = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type AdminLogin = z.infer<typeof adminSchema>;

export default function AdminLogin() {
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminLogin>({
    resolver: zodResolver(adminSchema),
  });

  const onSubmit = async (data: AdminLogin) => {
    setAuthError(null);
    const auth = getAuth(app);

    try {
      const credential = await signInWithEmailAndPassword(auth, data.email, data.password);
      const uid = credential.user.uid;

      const adminRef = doc(db, "admins", uid);
      const snap = await getDoc(adminRef);

      if (!snap.exists()) {
        // First login — create the admin profile doc
        await setDoc(adminRef, {
          email: credential.user.email,
          name: "",
          createdAt: serverTimestamp(),
        });
      }

      router.push("/admin");
    } catch (err: any) {
      console.error("Admin sign-in error:", err);
      if (["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found"].includes(err.code)) {
        setAuthError("Incorrect email or password.");
      } else if (err.code === "auth/too-many-requests") {
        setAuthError("Too many attempts. Please wait a moment and try again.");
      } else {
        setAuthError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="max-w-md mx-auto rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-[#0e1f3d]">Admin Login</h1>
        <p className="mt-2 text-gray-500">Sign in to manage Junior Tech.</p>

        {authError && (
          <p className="mt-4 text-sm text-red-500 bg-red-50 rounded-lg p-3">{authError}</p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-8">
          <div>
            <label className="text-[#0e1f3d]">Email</label>
            <input {...register("email")} className="mt-2 w-full rounded-lg text-[#0e1f3d] border p-3" />
            {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-[#0e1f3d]">Password</label>
            <input type="password" {...register("password")} className="mt-2 text-[#0e1f3d] w-full rounded-lg border p-3" />
            {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
          </div>

          <button disabled={isSubmitting} className="w-full rounded-lg bg-[#0A2947] py-3 text-white disabled:opacity-60">
            {isSubmitting ? "Signing in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}