import { useState } from "react";
import { Form, Formik } from "formik";
import { UserPlus } from "lucide-react";
import * as Yup from "yup";
import { Button } from "@/components/Button";
import { useAuth } from "../context";
import { AuthCard, AuthField } from "./AuthCard";

const signupSchema = Yup.object().shape({
  name: Yup.string().min(2, "Name must be at least 2 characters"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
});

export const SignupForm = ({ onSwitchToLogin }: { onSwitchToLogin: () => void }) => {
  const { register, googleLogin } = useAuth();
  const [error, setError] = useState("");

  const run = async (action: () => Promise<void>, fallback: string) => {
    try {
      setError("");
      await action();
    } catch (err: any) {
      setError(err?.message || fallback);
    }
  };

  return (
    <AuthCard
      title="Create Account"
      subtitle="Begin your spiritual journey"
      error={error}
      onGoogle={(credential) => run(() => googleLogin(credential), "Google signup failed. Please try again.")}
      onGoogleError={() => setError("Google signup failed. Please try again.")}
      footer={
        <>
          Already have an account?{" "}
          <button type="button" onClick={onSwitchToLogin} className="font-semibold text-primary-text hover:underline">Sign in</button>
        </>
      }
    >
      <Formik
        initialValues={{ name: "", email: "", password: "", confirmPassword: "" }}
        validationSchema={signupSchema}
        onSubmit={(v) => run(() => register(v.email, v.password, v.name), "Failed to create account. Please try again.")}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-5" noValidate>
            <AuthField name="name" label="Name (optional)" autoComplete="name" placeholder="Your name" />
            <AuthField name="email" label="Email" type="email" autoComplete="email" placeholder="your@email.com" />
            <AuthField name="password" label="Password" type="password" autoComplete="new-password" />
            <AuthField name="confirmPassword" label="Confirm password" type="password" autoComplete="new-password" />
            <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
              {!isSubmitting && <UserPlus className="h-4 w-4" aria-hidden />}
              Create Account
            </Button>
          </Form>
        )}
      </Formik>
    </AuthCard>
  );
};
