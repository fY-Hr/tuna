import { redirect, type RequestEvent } from "@sveltejs/kit";
import { ApiError } from "#lib/server/api.ts";
import { refreshAuthTokens } from "#lib/server/auth.ts";
import { setAuthCookies, clearAuthCookies } from "#lib/server/session.ts";

export async function requestWithAuthRefresh<T>(
  event: Pick<RequestEvent, "locals" | "cookies">,
  callback: (token: string) => Promise<T>,
) {
  try {
    const data = await callback(event.locals.accessToken || "");
    return { data };
  } catch (err) {
    const apiError = (err instanceof ApiError && (err.status === 401 || err.status === 403));
    if (!apiError) {
      throw err;
    }
  }

  const refreshToken = event.cookies.get("refresh");
  if (refreshToken) {
    try {
      const tokens = await refreshAuthTokens(refreshToken);

      setAuthCookies(event.cookies, tokens);
      const data = await callback(tokens.access_token);
      event.locals.accessToken = tokens.access_token; // if refresh succeeded, updating the access token in locals
      return { data };

    } catch (refreshErr) {
      const refreshRejected = refreshErr instanceof ApiError && (refreshErr.status === 401 || refreshErr.status === 403);
      if (!refreshRejected) {
        throw refreshErr;
      }
    }
  }

  // if the refresh token is not valid anymore, clear the cookies and redirect to login
  clearAuthCookies(event.cookies);
  redirect(303, "/auth/login");
}
