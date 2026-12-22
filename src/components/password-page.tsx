import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Building2 } from "lucide-react";

export function PasswordPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-[420px]">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-lg mb-4">
            <Building2 className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
        <div className="bg-card border border-border rounded-2xl shadow-[var(--shadow-elevated)] p-8">
          {children}
          <div className="mt-6 text-center">
            <Link to="/login" className="text-sm text-primary hover:underline">
              Back to sign in
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export const passwordInputClass =
  "w-full h-10 px-3 rounded-lg border border-border bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary";
export const passwordButtonClass =
  "w-full h-10 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-60";

export function PasswordNotice({
  message,
  success = false,
}: {
  message: string;
  success?: boolean;
}) {
  return (
    <p
      role={success ? "status" : "alert"}
      className={`mb-4 text-sm ${success ? "text-foreground" : "text-destructive"}`}
    >
      {message}
    </p>
  );
}
