// this file is used for wrapper around the auth api request
// if there is update to the auth, it'll be more convenient to update here
import { apiRequest, ApiError } from "./api";
import { tokenResponseSchema, meProfileResponseSchema, type TokenResponse } from "#lib/schemas.ts";
import { z } from "zod";

// just extending the basic ApiError for now
export { ApiError as AuthApiError };

export async function authApiRequest<T extends z.ZodType>(
  path: string,
  payload: Record<string, string>,
  responseSchema: T,
): Promise<z.infer<T>> {
  return apiRequest(path, { method: "POST", body: payload, responseSchema });
}

export function refreshAuthTokens(refreshToken: string): Promise<TokenResponse> {
  return authApiRequest("/api/auth/refresh", { refresh_token: refreshToken }, tokenResponseSchema);
}

export async function authenticate(accessToken: string | undefined): Promise<boolean> {
  if (!accessToken) return false;
  try {
    await apiRequest("/api/users/me", { accessToken: accessToken, responseSchema: meProfileResponseSchema });
    return true;
  } catch {
    return false;
  }
}
