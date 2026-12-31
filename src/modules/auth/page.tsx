import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { LoginForm } from "./components/LoginForm";
import { SignupForm } from "./components/SignupForm";

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <PageLayout title={`${isLogin ? "Sign in" : "Create account"} - AhlDhikr Hub`} className="max-w-md">
      {isLogin ? (
        <LoginForm onSwitchToRegister={() => setIsLogin(false)} />
      ) : (
        <SignupForm onSwitchToLogin={() => setIsLogin(true)} />
      )}
    </PageLayout>
  );
};
