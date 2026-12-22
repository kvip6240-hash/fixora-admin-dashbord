import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { resetAdminPassword, verifyAdminResetToken } from "@/lib/admin-password";
import {
  PasswordPage,
  PasswordNotice,
  passwordInputClass,
  passwordButtonClass,
} from "@/components/password-page";

export const Route = createFileRoute("/reset-password")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === "string" ? search.token : "",
  }),
  component: ResetPasswordPage,
  head: () => ({ meta: [{ title: "Reset password — Versal Axis Admin" }] }),
});

function ResetPasswordPage() {
  const { token } = Route.useSearch();
  return <ResetForm key={token} token={token} />;
}

function ResetForm({ token }: { token: string }) {
  const [verification, setVerification] = useState<"checking" | "valid" | "invalid">(
    token ? "checking" : "invalid",
  );
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    verifyAdminResetToken(token, controller.signal).then(
      () => {
        if (!controller.signal.aborted) setVerification("valid");
      },
      (err: unknown) => {
        if (controller.signal.aborted) return;
        setVerification("invalid");
        setError(err instanceof Error ? err.message : "Unable to verify reset link.");
      },
    );
    return () => controller.abort();
  }, [token]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (loading || verification !== "valid") return;
    setError("");
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmation) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await resetAdminPassword(token, password);
      setPassword("");
      setConfirmation("");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to reset password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PasswordPage
      title="Reset password"
      description="Choose a new password for your admin account."
    >
      {done ? (
        <PasswordNotice success message="Your password has been reset. You can now sign in." />
      ) : verification === "checking" ? (
        <p role="status" className="text-sm text-muted-foreground">
          Verifying reset link...
        </p>
      ) : verification === "invalid" ? (
        <>
          <PasswordNotice message={error || "This reset link is missing or invalid."} />
          <Link to="/forgot-password" className="text-sm text-primary hover:underline">
            Request a new link
          </Link>
        </>
      ) : (
        <>
          {error && <PasswordNotice message={error} />}
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="new-password" className="text-sm font-medium">
                New password
              </label>
              <input
                id="new-password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={loading}
                className={passwordInputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="confirm-password" className="text-sm font-medium">
                Confirm password
              </label>
              <input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                required
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
                disabled={loading}
                className={passwordInputClass}
              />
            </div>
            <button type="submit" disabled={loading} className={passwordButtonClass}>
              {loading ? "Resetting..." : "Reset password"}
            </button>
          </form>
        </>
      )}
    </PasswordPage>
  );
}
