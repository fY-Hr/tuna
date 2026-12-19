import type { Handle } from "@sveltejs/kit/hooks";
import { AuthApiError, authApiRequest } from "#lib/server/auth.ts";
import { tokenResponseSchema, setAuthCookies, clearAuthCookies } from "#lib/server/session.ts";

export const handle: Handle = async ({ event, resolve }) => {
  const { cookies } = event;
  let accessToken = cookies.get("session");
  const refreshToken = cookies.get("refresh");

  if (!accessToken && refreshToken) {
    try {
      const tokens = await authApiRequest("/api/auth/refresh", { refresh_token: refreshToken }, tokenResponseSchema)
      setAuthCookies(cookies, tokens);
      accessToken = tokens.access_token;
    } catch (err) {
      // the session is already ovah
      if (err instanceof AuthApiError && (err.status === 401 || err.status === 403)) {
        clearAuthCookies(cookies);
      } else {
        console.error("Token refresh failed: ", err);
      }
    }
  }

  event.locals.accessToken = accessToken;
  return resolve(event);
};
