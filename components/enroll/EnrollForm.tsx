"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { db } from "@/lib/firebase.config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { courses, coachingPlans } from "@/lib/courses";

// ─── Option list ──────────────────────────────────────────────────────────────
const allOptions = [
  ...courses.map((c) => ({
    id: c.id,
    label: c.title,
    sub: `${c.level} · ${c.duration} · ₦${c.price.toLocaleString()}`,
    price: c.price,
    isGold: c.level === "Advanced",
  })),
  ...coachingPlans.map((p) => ({
    id: `coaching-${p.id}`,
    label: `Private Coaching — ${p.title}`,
    sub: `${p.duration} · ₦${p.price.toLocaleString()}`,
    price: p.price,
    isGold: p.highlight,
  })),
];

// ─── Schema ───────────────────────────────────────────────────────────────────
const enrollmentSchema = z.object({
  program: z.string().min(1, "Please select a program"),
  parentName: z.string().min(2, "Parent/Guardian name must be at least 2 characters"),
  childName: z.string().min(2, "Child's name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  childAge: z.string().min(1, "Please select child's age"),
  experience: z.string().min(1, "Please select experience level"),
  additionalInfo: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must give consent to proceed",
  }),
});

type EnrollmentFormData = z.infer<typeof enrollmentSchema>;

// ─── Component ────────────────────────────────────────────────────────────────
export default function EnrollForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselected = searchParams.get("course") || "";
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<EnrollmentFormData>({
    resolver: zodResolver(enrollmentSchema),
    defaultValues: {
      program: preselected,
      consent: false,
    },
  });

  const selectedProgram = watch("program");
  const selectedOption = allOptions.find((o) => o.id === selectedProgram);

  // ─── Submit ───────────────────────────────────────────────────────────────
  const onSubmit = async (data: EnrollmentFormData) => {
    if (!selectedOption) {
      toast.error("Please select a valid program.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Save enrollment to Firestore — status is "pending" until payment is confirmed.
      // After Nomba payment succeeds, update this document with payment details
      // and change status to "paid", then create the auth account and send magic link.
      const enrollmentRef = await addDoc(collection(db, "enrollments"), {
        // Program
        programId: data.program,
        programLabel: selectedOption.label,
        programPrice: selectedOption.price,

        // Student / parent
        parentName: data.parentName,
        childName: data.childName,
        email: data.email,
        childAge: data.childAge,
        experience: data.experience,
        additionalInfo: data.additionalInfo ?? "",
        consent: data.consent,

        // Payment
        status: "pending",
        createdAt: serverTimestamp(),
      });

      // Pass enrollment context to the payment page via sessionStorage.
      // The payment page reads this to show an order summary and to know
      // which Firestore document to update after payment is confirmed.
      sessionStorage.setItem(
        "jt_enrollment",
        JSON.stringify({
          enrollmentId: enrollmentRef.id,
          programLabel: selectedOption.label,
          programPrice: selectedOption.price,
          parentName: data.parentName,
          childName: data.childName,
          email: data.email,
        })
      );

      router.push("/payment");
    } catch (error) {
      console.error("Enrollment error:", error);
      toast.error("Something went wrong. Please try again.", {
        duration: 5000,
        position: "top-center",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ─── UI ───────────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Program selector */}
      <div>
        <label className="block font-code text-xs text-blue-300/40 mb-3">
          Choose Your Program <span className="text-jgold">*</span>
        </label>
        <div className="grid grid-cols-1 gap-3">
          {allOptions.map(({ id, label, sub, isGold }) => (
            <button
              key={id}
              type="button"
              onClick={() => setValue("program", id, { shouldValidate: true })}
              className={`text-left cursor-pointer p-4 rounded-xl border transition-all duration-200 ${
                selectedProgram === id
                  ? isGold
                    ? "border-[#F5A623] bg-[#FFB84D] text-white"
                    : "border-[#2B7FE8] bg-[#4A9BFF]"
                  : "border-jblue/15 bg-[#0e1f3d] hover:border-[#60AAFF]"
              }`}
            >
              <div className="flex items-center justify-between">
                <p className="font-sans font-semibold text-white text-sm">{label}</p>
                <span
                  className="font-code text-xs"
                  style={{ color: isGold ? "#F5A623" : "#4A9BFF" }}
                >
                  {sub}
                </span>
              </div>
            </button>
          ))}
        </div>
        {errors.program && (
          <p className="text-red-400 text-xs mt-2">{errors.program.message}</p>
        )}
      </div>

      {/* Price summary */}
      {selectedOption && (
        <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-jblue/10 border border-jblue/20">
          <span className="font-code text-xs text-blue-300/60">Total due</span>
          <span className="font-bold text-white text-sm">
            ₦{selectedOption.price.toLocaleString()}
          </span>
        </div>
      )}

      {/* Personal info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-code text-xs text-blue-300/40 mb-2">
            Parent / Guardian Name *
          </label>
          <input
            type="text"
            {...register("parentName")}
            className="w-full bg-navy border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors"
          />
          {errors.parentName && (
            <p className="text-red-400 text-xs mt-1">{errors.parentName.message}</p>
          )}
        </div>
        <div>
          <label className="block font-code text-xs text-blue-300/40 mb-2">
            Child&apos;s First Name *
          </label>
          <input
            type="text"
            {...register("childName")}
            className="w-full bg-navy border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors"
          />
          {errors.childName && (
            <p className="text-red-400 text-xs mt-1">{errors.childName.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-code text-xs text-blue-300/40 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            {...register("email")}
            className="w-full bg-navy border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors"
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block font-code text-xs text-blue-300/40 mb-2">
            Child&apos;s Age *
          </label>
          <select
            {...register("childAge")}
            className="w-full bg-navy border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors appearance-none"
          >
            <option value="">Select age</option>
            {Array.from({ length: 7 }, (_, i) => i + 10).map((a) => (
              <option key={a} value={a}>
                {a} years old
              </option>
            ))}
          </select>
          {errors.childAge && (
            <p className="text-red-400 text-xs mt-1">{errors.childAge.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block font-code text-xs text-blue-300/40 mb-2">
          Child&apos;s Coding Experience *
        </label>
        <select
          {...register("experience")}
          className="w-full bg-[#0a1628] border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors"
        >
          <option value="">Select experience level</option>
          <option value="beginner">Complete beginner — never coded before</option>
          <option value="some-html-css">Some HTML/CSS exposure</option>
          <option value="html-css-comfortable">
            Comfortable with HTML &amp; CSS, learning JavaScript
          </option>
          <option value="js-basics">
            Knows JavaScript basics, ready for frameworks
          </option>
        </select>
        {errors.experience && (
          <p className="text-red-400 text-xs mt-1">{errors.experience.message}</p>
        )}
      </div>

      <div>
        <label className="block font-code text-xs text-blue-300/40 mb-2">
          Anything else we should know? (optional)
        </label>
        <textarea
          rows={3}
          {...register("additionalInfo")}
          className="w-full bg-navy border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors resize-none"
        />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input type="checkbox" id="consent" {...register("consent")} className="mt-1" />
          <label htmlFor="consent" className="text-blue-200/50 text-xs leading-relaxed">
            I confirm I am the parent or legal guardian of the student and give consent for
            them to participate in JuniorTech courses.
          </label>
        </div>
        {errors.consent && (
          <p className="text-red-400 text-xs mt-1">{errors.consent.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full font-bold py-3.5 rounded-lg transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed text-sm flex items-center justify-center gap-2"
        style={{ background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)", color: "#fff" }}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Processing...</span>
          </>
        ) : (
          "Continue to Payment →"
        )}
      </button>

      <p className="text-blue-300/30 text-xs text-center font-code">
        You&apos;ll receive access to your dashboard after payment is confirmed.
      </p>
    </form>
  );
}