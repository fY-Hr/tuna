import { redirect } from "@sveltejs/kit";
import type { Handle } from "@sveltejs/kit/hooks";
import { AuthApiError, refreshAuthTokens } from "#lib/server/auth.ts";
import { setAuthCookies, clearAuthCookies } from "#lib/server/session.ts";


export const handle: Handle = async ({ event, resolve }) => {
  const { cookies } = event;
  const pathname = event.url.pathname;
  let accessToken = cookies.get("session");
  const refreshToken = cookies.get("refresh");

  // This hook refreshes the access token if it is missing.
  if (!accessToken && refreshToken) {
    try {
      const tokens = await refreshAuthTokens(refreshToken);
      setAuthCookies(cookies, tokens);
      accessToken = tokens.access_token;
    } catch (err) {
      // the session is already ovah
      if (err instanceof AuthApiError && (err.status === 401 || err.status === 403)) {
        clearAuthCookies(cookies);
      } else {
        console.error("Token refresh failed: ", err);
      }
      accessToken = undefined;
    }
  }

  event.locals.accessToken = accessToken;

  const isAuthRoute =
    pathname === "/auth/login" ||
    pathname === "/auth/signup";

  if (accessToken && isAuthRoute) {
    redirect(303, "/home");
  }

  return resolve(event);
};
