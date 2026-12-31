import { useState } from "react";
import { Form, Formik } from "formik";
import { LogIn } from "lucide-react";
import * as Yup from "yup";
import { Button } from "@/components/Button";
import { useAuth } from "../context";
import { AuthCard, AuthField } from "./AuthCard";

const loginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

export const LoginForm = ({ onSwitchToRegister }: { onSwitchToRegister: () => void }) => {
  const { login, googleLogin } = useAuth();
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
      title="Welcome Back"
      subtitle="Sign in to continue your journey"
      error={error}
      oneTap
      onGoogle={(credential) => run(() => googleLogin(credential), "Google login failed. Please try again.")}
      onGoogleError={() => setError("Google login failed. Please try again.")}
      footer={
        <>
          Don&apos;t have an account?{" "}
          <button type="button" onClick={onSwitchToRegister} className="font-semibold text-primary-text hover:underline">Sign up</button>
        </>
      }
    >
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={loginSchema}
        onSubmit={(v) => run(() => login(v.email, v.password), "Failed to login. Please try again.")}
      >
        {({ isSubmitting }) => (
          <Form className="space-y-5" noValidate>
            <AuthField name="email" label="Email" type="email" autoComplete="email" placeholder="your@email.com" />
            <AuthField name="password" label="Password" type="password" autoComplete="current-password" />
            <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
              {!isSubmitting && <LogIn className="h-4 w-4 rtl:rotate-180" aria-hidden />}
              Sign In
            </Button>
          </Form>
        )}
      </Formik>
    </AuthCard>
  );
};
