import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { forgotAdminPassword } from "@/lib/admin-password";
import {
  PasswordPage,
  PasswordNotice,
  passwordInputClass,
  passwordButtonClass,
} from "@/components/password-page";

export const Route = createFileRoute("/forgot-password")({
  component: ForgotPasswordPage,
  head: () => ({ meta: [{ title: "Forgot password — Versal Axis Admin" }] }),
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      await forgotAdminPassword(email.trim());
      setSent(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to send reset link.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PasswordPage
      title="Forgot password"
      description="Enter your admin email to request a reset link."
    >
      {sent ? (
        <PasswordNotice
          success
          message="If an account exists for this email, you will receive a password reset link."
        />
      ) : (
        <>
          {error && <PasswordNotice message={error} />}
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="reset-email" className="text-sm font-medium">
                Email address
              </label>
              <input
                id="reset-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={loading}
                className={passwordInputClass}
              />
            </div>
            <button type="submit" disabled={loading} className={passwordButtonClass}>
              {loading ? "Sending..." : "Send reset link"}
            </button>
          </form>
        </>
      )}
    </PasswordPage>
  );
}
