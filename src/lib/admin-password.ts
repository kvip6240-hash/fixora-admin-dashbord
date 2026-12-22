import { ApiError, buildApiUrl } from "@/lib/api";

async function postPasswordRequest(
  path: string,
  body: Record<string, string>,
  signal?: AbortSignal,
): Promise<void> {
  let response: Response;
  try {
    response = await fetch(buildApiUrl(path), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ApiError(0, "Unable to connect to the server. Please try again.");
  }

  let data: { success?: boolean; message?: string } = {};
  try {
    data = (await response.json()) ?? {};
  } catch {
    // Some successful responses may have an empty body.
  }
  if (!response.ok || data.success === false) {
    throw new ApiError(response.status, data.message || "The request failed. Please try again.");
  }
}

export function forgotAdminPassword(email: string) {
  return postPasswordRequest("/api/admin/forgot-password", { email });
}

export function verifyAdminResetToken(token: string, signal?: AbortSignal) {
  return postPasswordRequest("/api/admin/reset-password/verify", { token }, signal);
}

export function resetAdminPassword(token: string, newPassword: string) {
  return postPasswordRequest("/api/admin/reset-password", { token, newPassword });
}
