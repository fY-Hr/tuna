import { redirect } from "@sveltejs/kit";
import type { Handle } from "@sveltejs/kit/hooks";
import { AuthApiError, refreshAuthTokens } from "#lib/server/auth.ts";
import { setAuthCookies, clearAuthCookies } from "#lib/server/session.ts";

export const handle: Handle = async ({ event, resolve }) => {
  const { cookies } = event;
  let accessToken = cookies.get("session");
  const refreshToken = cookies.get("refresh");

  // this hooks refresh if the accessToken is missing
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

  const pathname = event.url.pathname;

  // found an edge cases where user can be opening 2 login/register pages at the same time
  // if the user is already authenticated, any request to login/register should redirect to home
  if (accessToken && (pathname === "/auth/login" || pathname === "/auth/signup")) {
    redirect(303, "/home");
  }

  return resolve(event);
};

// flow note:
// - hooks check if the accessToken is missing and refresh it if possible
// - store accessToken in event.locals
// - routes/+layout.server.ts is checking wether the token is valid
//    > the only redirection is when the user authenticated and try to access login or signup
// - routes/(app)/+layout.server.ts is checking the token is stale or not.
//    > the only redirection is when the refresh token is not valid anymore
