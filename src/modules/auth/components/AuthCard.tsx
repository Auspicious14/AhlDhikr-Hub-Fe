import { ReactNode, useState } from "react";
import { ErrorMessage, Field } from "formik";
import { Eye, EyeOff } from "lucide-react";
import { useTheme } from "next-themes";
import { GoogleLogin } from "@react-oauth/google";
import { Card } from "@/components/Card";
import { controlClass } from "@/components/Input";
import { cn } from "@/lib/cn";

export const AuthField = ({ name, label, type = "text", ...props }: { name: string; label: string; type?: string; placeholder?: string; autoComplete?: string }) => {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-semibold">{label}</label>
      <div className="relative">
        <Field id={name} name={name} type={isPassword && visible ? "text" : type} className={cn(controlClass, "h-12", isPassword && "pe-12")} {...props} />
        {isPassword && (
          <button type="button" onClick={() => setVisible((v) => !v)} aria-label={visible ? "Hide password" : "Show password"} className="absolute end-1 top-1 flex h-10 w-10 items-center justify-center rounded-lg text-fg-muted hover:text-fg">
            {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        )}
      </div>
      <ErrorMessage name={name} component="p" className="mt-1 text-sm text-danger" />
    </div>
  );
};

interface AuthCardProps {
  title: string;
  subtitle: string;
  error: string;
  children: ReactNode;
  onGoogle: (credential: string) => void;
  onGoogleError: () => void;
  footer: ReactNode;
  oneTap?: boolean;
}

/** Shared frame for the sign-in and sign-up forms. */
export const AuthCard = ({ title, subtitle, error, children, onGoogle, onGoogleError, footer, oneTap }: AuthCardProps) => {
  const { resolvedTheme } = useTheme();

  return (
    <Card padding="lg">
      <div className="mb-8 text-center">
        <h1 className="text-3xl">{title}</h1>
        <p className="mt-2 text-fg-muted">{subtitle}</p>
      </div>
      {error && (
        <p role="alert" className="mb-6 rounded-button border border-danger/40 bg-danger/10 p-4 text-sm text-danger">{error}</p>
      )}
      {children}
      <div className="my-6 flex items-center gap-3 text-sm text-fg-muted">
        <span className="h-px flex-1 bg-line" />
        Or continue with
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="flex justify-center">
        <GoogleLogin
          onSuccess={(response) => onGoogle(response.credential!)}
          onError={onGoogleError}
          theme={resolvedTheme === "dark" ? "filled_black" : "outline"}
          useOneTap={oneTap}
        />
      </div>
      <p className="mt-6 text-center text-sm text-fg-muted">{footer}</p>
    </Card>
  );
};
