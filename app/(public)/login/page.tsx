"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const studentLoginSchema = z.object({
  email: z.email("Please enter a valid email"),
});

type StudentLogin = z.infer<typeof studentLoginSchema>;

export default function StudentLogin() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StudentLogin>({
    resolver: zodResolver(studentLoginSchema),
  });

  const onSubmit = async (data: StudentLogin) => {
    console.log(data);

    // Firebase Email Link Authentication
  };

  return (
    <div className="flex items-center justify-center h-screen" >
    <div className="max-w-md mx-auto rounded-2xl bg-white  p-8 shadow-lg">
      <h1 className="text-3xl font-bold text-[#0e1f3d] ">Student Login</h1>

      <p className="mt-2 text-gray-500">
        Enter your email to receive a secure login link.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 mt-8"
      >
        <div>
          <label className="text-[#0e1f3d]">Email</label>

          <input
            {...register("email")}
            className="mt-2 w-full rounded-lg border text-[#0e1f3d] p-3"
          />

          {errors.email && (
            <p className="text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <button className="w-full rounded-lg bg-[#0A2947] py-3 text-white">
          Send Login Link
        </button>
      </form>
    </div>
    </div>
  );
}