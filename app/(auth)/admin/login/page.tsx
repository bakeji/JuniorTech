"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const adminSchema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),
});

type AdminLogin = z.infer<typeof adminSchema>;

export default function AdminLogin() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminLogin>({
    resolver: zodResolver(adminSchema),
  });

  const onSubmit = async (data: AdminLogin) => {
    console.log(data);

    // Firebase signInWithEmailAndPassword()
  };

  return (
    <div className="flex items-center justify-center h-screen" >
        <div className="max-w-md mx-auto rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-[#0e1f3d] ">
            Admin Login
        </h1>

        <p className="mt-2 text-gray-500">
            Sign in to manage Junior Tech.
        </p>

        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 mt-8"
        >
            <div>
            <label className="text-[#0e1f3d]" >Email</label>

            <input
                {...register("email")}
                className="mt-2 w-full rounded-lg text-[#0e1f3d] border p-3"
            />

            {errors.email && (
                <p className="text-sm text-red-500">
                {errors.email.message}
                </p>
            )}
            </div>

            <div>
            <label className="text-[#0e1f3d]" >Password</label>

            <input
                type="password"
                {...register("password")}
                className="mt-2 text-[#0e1f3d] w-full rounded-lg border p-3"
            />

            {errors.password && (
                <p className="text-sm text-red-500">
                {errors.password.message}
                </p>
            )}
            </div>

            <button className="w-full rounded-lg bg-[#0A2947] py-3 text-white">
            Login
            </button>
        </form>
        </div>
    </div>
  );
}