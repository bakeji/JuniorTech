"use client";

import { useState } from "react";
import {  useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from "zod";
import emailjs from "@emailjs/browser";
import SectionHeading from "@/components/shared/SectionHeading";
import { toast } from "sonner";

const contactSchema = z.object({
  parentName: z.string().min(2, "Name must be at least 2 characters"),
  childAge: z.number().min(10, "Child must be at least 10 years old").max(16, "Child must be 16 years or younger"),
  email: z.email("Please enter a valid email address"),
  topic: z.string().min(1, "Please select a topic"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver : zodResolver(contactSchema),
  });

 const onSubmit = async (data: ContactFormData) => {
  setIsSubmitting(true);

  try {
 
    
    await emailjs.send(
      process.env.NEXT_PUBLIC_SERVICE_ID!,
      process.env.NEXT_PUBLIC_CONTACT_ID!,
      {
        parentName: data.parentName,
        email: data.email,
        childAge: data.childAge,
        topic: data.topic,
        message: data.message
      },
      process.env.NEXT_PUBLIC_PUBLIC_KEY!
    );

    toast.success(
      "Message sent successfully! We'll get back to you within 24 hours.",
      {
        duration: 5000,
        position: "top-center",
      }
    );
     reset();
  } catch (error) {
    console.error("EmailJS Error:", error);

    toast.error(
      "Failed to send message. Please try again.",
      {
        duration: 5000,
        position: "top-center",
      }
    );
  } finally {
    setIsSubmitting(false);
  }
};



  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <SectionHeading
              label="Contact Us"
              title={
                <>
                  We&apos;d Love to <span className="text-jgold">Hear From You</span>
                </>
              }
              subtitle="Questions about courses, private coaching, or anything else? We're here for parents and students alike."
            />
            <div className="space-y-5 mt-6">
              {[
                { icon: "✉️", label: "Email", value: "juniortech.school@gmail.com" },
                { icon: "📞", label: "WhatsApp", value: "+234 810 533 5980" },
                { icon: "🕐", label: "Response Time", value: "Within 24 hours" },
                { icon: "🌍", label: "Format", value: "100% Online and Global" },
                { icon: "🎒", label: "Students We Teach", value: "Ages 10–16" },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-navy-mid border border-jblue/20 flex items-center justify-center text-lg shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="font-code text-xs text-blue-300/40">{label}</p>
                    <p className="text-white text-sm font-semibold">{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div
              className="mt-8 p-5 rounded-xl"
              style={{ background: "rgba(245,166,35,0.07)", border: "1px solid rgba(245,166,35,0.2)" }}
            >
              <p className="font-code text-xs text-jgold mb-2">💡 For Parents</p>
              <p className="text-blue-200/60 text-sm">
                Not sure which course is right for your child? Tell us their age and current experience level and
                we&apos;ll recommend the best starting point.
              </p>
            </div>
          </div>

          <div className="bg-navy-mid border border-jblue/20 rounded-2xl p-8">
            <h3 className="font-display font-bold text-white text-xl mb-6">Send a Message</h3>
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-code text-xs text-blue-300/40 mb-2">
                    Your Name (Parent/Guardian)
                  </label>
                  <input
                    type="text"
                    placeholder="Jane Doe"
                    {...register("parentName")}
                    className="w-full bg-navy border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-blue-300/20"
                  />
                  {errors.parentName && (
                    <p className="text-red-400 text-xs mt-1">{errors.parentName.message}</p>
                  )}
                </div>
                <div>
                  <label className="block font-code text-xs text-blue-300/40 mb-2">Child&apos;s Age</label>
                  <input
                    type="number"
                    min="10"
                    max="16"
                    placeholder="e.g. 13"
                    {...register("childAge", {valueAsNumber: true})}
                    className="w-full bg-navy border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-blue-300/20"
                  />
                  {errors.childAge && <p className="text-red-400 text-xs mt-1">{errors.childAge.message}</p>}
                </div>
              </div>
              <div>
                <label className="block font-code text-xs text-blue-300/40 mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="parent@example.com"
                  {...register("email")}
                  className="w-full bg-navy border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors placeholder:text-blue-300/20"
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block font-code text-xs text-blue-300/40 mb-2">What can we help with?</label>
                <select
                  {...register("topic")}
                  className="w-full bg-[#0a1628] border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors appearance-none"
                >
                  <option value="">Select a topic</option>
                  <option value="basic-web-dev">Course enquiry — Basic Web Dev</option>
                  <option value="advanced-web-dev">Course enquiry — Advanced Web Dev</option>
                  <option value="private-coaching">Private Coaching enquiry</option>
                  <option value="enrollment">Enrollment help</option>
                  <option value="support">Technical support</option>
                  <option value="other">Other</option>
                </select>
                {errors.topic && <p className="text-red-400 text-xs mt-1">{errors.topic.message}</p>}
              </div>
              <div>
                <label className="block font-code text-xs text-blue-300/40 mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your child and what you're hoping to achieve..."
                  {...register("message")}
                  className="w-full bg-navy border border-jblue/20 focus:border-jblue/50 rounded-lg px-4 py-3 text-white text-sm outline-none transition-colors resize-none placeholder:text-blue-300/20"
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full font-bold py-3 rounded-lg transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
                    <span>Sending...</span>
                  </>
                ) : (
                  "Send Message →"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}