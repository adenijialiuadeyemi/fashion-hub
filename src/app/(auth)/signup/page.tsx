"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FcGoogle } from "react-icons/fc";
import { z } from "zod";
import FrontendLayout from "@/components/layouts/FrontendLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { signInWithGoogle } from "@/services/signinWithGoogle";

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long."),
  email: z.email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters long."),
});

type SignUpFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignUpFormValues) => {
    // console.log(data);
    const {error} = await authClient.signUp.email({
      name: data.name,
      email:data.email,
      password: data.password
    })
    if (error){
      toast.error(error.message as string)
    }
    toast.success("Registration Successful")
    router.replace("/account")
  };

  return (
    <FrontendLayout>
      <section className="flex min-h-[70vh] items-center justify-center py-16">
        <div className="w-full max-w-md">
          {/* header */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-foreground">Create Account</h2>
            <p className="mt-3 text-muted-foreground">
              Join us and start shopping your favorite styles.
            </p>
          </div>

          {/* form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-8">
            <Input
              {...register("name")}
              label="Full Name"
              placeholder="John Doe"
              type="text"
              error={errors.name?.message}
            />

            <Input
              {...register("email")}
              label="Email Address"
              placeholder="john@gmail.com"
              type="text"
              error={errors.email?.message}
            />

            <Input
              {...register("password")}
              label="Password"
              placeholder="Create a Password"
              type="password"
              error={errors.password?.message}
            />

            <Button fullWidth disabled={isSubmitting}>
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </Button>

            <Button
            onClick={signInWithGoogle}
              type="button"
              variant="outline"
              fullWidth
              leftIcon={<FcGoogle size={18} />}
            >
              Continue with Google
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/signin" className="font-semibold text-foreground hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </section>
    </FrontendLayout>
  );
}