"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import {
  getAuth,
  isSignInWithEmailLink,
  sendSignInLinkToEmail,
  signInWithEmailLink,
} from "firebase/auth";
import { collection, query, where, getDocs, limit } from "firebase/firestore";
import { app, db } from "@/lib/firebase.config";

const studentLoginSchema = z.object({
  email: z.email("Please enter a valid email"),
});

type StudentLogin = z.infer<typeof studentLoginSchema>;

const EMAIL_STORAGE_KEY = "juniortech-signin-email";

export default function StudentLogin() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [mode, setMode] = useState<"request" | "completing" | "needEmail" | "sent" | "error">("request");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<StudentLogin>({
    resolver: zodResolver(studentLoginSchema),
  });

  // On load, check if this visit IS someone clicking the emailed link
  useEffect(() => {
    const auth = getAuth(app);

    if (!isSignInWithEmailLink(auth, window.location.href)) {
      return; // normal first visit — show the request form
    }

    setMode("completing");

    const storedEmail = window.localStorage.getItem(EMAIL_STORAGE_KEY);
    const emailFromUrl = searchParams.get("email");
    const email = storedEmail || emailFromUrl;

    if (!email) {
      // Link opened on a different device/browser than it was requested from
      setMode("needEmail");
      return;
    }

    completeSignIn(email);
  }, []);

  async function completeSignIn(email: string) {
    try {
      const auth = getAuth(app);
      await signInWithEmailLink(auth, email, window.location.href);
      window.localStorage.removeItem(EMAIL_STORAGE_KEY);
      router.push("/dashboard");
    } catch (err) {
      console.error("Sign-in error:", err);
      setErrorMsg("This link is invalid or has expired. Please request a new one.");
      setMode("error");
    }
  }

  
   const onSubmit = async (data: StudentLogin) => {
  try {
    const q = query(
      collection(db, "enrollments"),
      where("email", "==", data.email),
      where("paymentStatus", "==", "paid"),
      limit(1)
    );
    const snap = await getDocs(q);

    if (snap.empty) {
      setErrorMsg("We couldn't find a completed enrollment for this email.");
      setMode("error");
      return;
    }

    const auth = getAuth(app);
    await sendSignInLinkToEmail(auth, data.email, {
      url: `${process.env.NEXT_PUBLIC_APP_URL}/login?email=${encodeURIComponent(data.email)}`,
      handleCodeInApp: true,
    });

    window.localStorage.setItem(EMAIL_STORAGE_KEY, data.email);
    setMode("sent");
  } catch (err) {
    console.error("Send link error:", err);
    setErrorMsg("Something went wrong sending your login link. Please try again.");
    setMode("error");
  }
};

  const onConfirmEmail = async (data: StudentLogin) => {
    await completeSignIn(data.email);
  };

  if (mode === "completing") {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-[#0e1f3d]">Signing you in...</p>
      </div>
    );
  }

  if (mode === "needEmail") {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="max-w-md mx-auto rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="text-2xl font-bold text-[#0e1f3d]">Confirm your email</h1>
          <p className="mt-2 text-gray-500">
            Please re-enter the email you used to request this link.
          </p>
          <form onSubmit={handleSubmit(onConfirmEmail)} className="space-y-5 mt-6">
            <input
              {...register("email")}
              className="w-full rounded-lg border text-[#0e1f3d] p-3"
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
            <button
              disabled={isSubmitting}
              className="w-full rounded-lg bg-[#0A2947] py-3 text-white disabled:opacity-60"
            >
              Continue
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (mode === "sent") {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="max-w-md mx-auto rounded-2xl bg-white p-8 shadow-lg text-center">
          <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-2xl mx-auto mb-4">
            ✓
          </div>
          <h1 className="text-2xl font-bold text-[#0e1f3d]">Check your email</h1>
          <p className="mt-2 text-gray-500">
            We've sent a secure sign-in link. Open it on this device to access your dashboard.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="max-w-md mx-auto rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-[#0e1f3d]">Student Login</h1>

        <p className="mt-2 text-gray-500">
          Enter your email to receive a secure login link.
        </p>

        {mode === "error" && errorMsg && (
          <p className="mt-4 text-sm text-red-500 bg-red-50 rounded-lg p-3">{errorMsg}</p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-8">
          <div>
            <label className="text-[#0e1f3d]">Email</label>

            <input
              {...register("email")}
              className="mt-2 w-full rounded-lg border text-[#0e1f3d] p-3"
              placeholder="you@example.com"
            />

            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <button
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#0A2947] py-3 text-white disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Login Link"}
          </button>
        </form>
      </div>
    </div>
  );
}