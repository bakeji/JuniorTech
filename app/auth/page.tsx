"use client";



import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { app } from "@/lib/firebase.config"; // adjust to your firebase init path
import { getAuth, isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";

export default function AuthConfirmPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"verifying" | "success" | "error">("verifying");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const confirm = async () => {
      const auth = getAuth(app)
      if (!isSignInWithEmailLink(auth, window.location.href)) {
        setStatus("error");
        setErrorMsg("Invalid or expired sign-in link. Please request a new one.");
        return;
      }

      // Retrieve the email saved during enrollment
      let email = window.localStorage.getItem("juniortech_signin_email");

      if (!email) {
        // Fallback: ask the user to enter their email
        // (happens if they opened the link on a different device)
        email = window.prompt("Please enter the email you used to enroll:") ?? "";
      }

      if (!email) {
        setStatus("error");
        setErrorMsg("Email address is required to complete sign-in.");
        return;
      }

      try {
        await signInWithEmailLink(auth, email, window.location.href);
        window.localStorage.removeItem("juniortech_signin_email");
        setStatus("success");

        // Redirect to dashboard after a brief moment
        setTimeout(() => router.push("/dashboard"), 1500);
      } catch (err) {
        console.error("Sign-in error:", err);
        setStatus("error");
        setErrorMsg("Sign-in failed. The link may have expired. Please re-enroll or contact support.");
      }
    };

    confirm();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#060f1e]">
      <div className="text-center px-6 max-w-sm">
        {status === "verifying" && (
          <>
            <div className="w-12 h-12 rounded-full border-2 border-jblue/30 border-t-jblue animate-spin mx-auto mb-5" />
            <p className="text-blue-200/60 text-sm font-code">Verifying your link...</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="w-14 h-14 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-2xl mx-auto mb-5">
              ✓
            </div>
            <h2 className="font-display text-xl font-bold text-white mb-2">You&apos;re signed in!</h2>
            <p className="text-blue-200/50 text-sm">Redirecting to your dashboard...</p>
          </>
        )}

        {status === "error" && (
          <>
            <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-2xl mx-auto mb-5">
              ✕
            </div>
            <h2 className="font-display text-xl font-bold text-white mb-2">Sign-in failed</h2>
            <p className="text-blue-200/50 text-sm mb-5">{errorMsg}</p>
            <button
              onClick={() => router.push("/")}
              className="text-jblue text-sm underline underline-offset-4"
            >
              Back to home
            </button>
          </>
        )}
      </div>
    </div>
  );
}