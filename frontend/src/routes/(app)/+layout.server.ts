import { redirect } from "@sveltejs/kit";
import type { LayoutServerLoad } from "./$types";
import { apiRequest, ApiError } from "#lib/server/api.ts";
import { refreshAuthTokens } from "#lib/server/auth.ts";
import { clearAuthCookies, setAuthCookies } from "#lib/server/session.ts";
import { meProfileResponseSchema } from "#lib/schemas.ts";

export const load: LayoutServerLoad = async ({ locals, cookies }) => {
  const accessToken = locals.accessToken;

  if (!accessToken) redirect(303, "/auth/login");

  async function fetchUser (token: string | undefined) {
    return apiRequest("/api/users/me", {
      responseSchema: meProfileResponseSchema,
      accessToken: token,
    });
  }

  // so i got 500 server error because the accessToken is stale,
  // the case is not because the cookies are longer than the token
  // but instead my system clock is bugged and make the token expire before it should
  // that's why i added refreshAuthTokens to refresh the token if this happen

  try {
    const user = await fetchUser(accessToken);
    return { user };
  } catch (err) {
    const apiError = (err instanceof ApiError && (err.status === 401 || err.status === 403));
    if (!apiError) {
      throw err;
    }

    const refreshToken = cookies.get("refresh");
    if (refreshToken) {
      try {
        const tokens = await refreshAuthTokens(refreshToken);
        setAuthCookies(cookies, tokens);
        const user = await fetchUser(tokens.access_token);
        return { user };
      } catch (refreshErr) {
        // if the refresh token is not valid anymore, clear the cookies and redirect to login
        const refreshRejected = refreshErr instanceof ApiError && (refreshErr.status === 401 || refreshErr.status === 403);
        if (!refreshRejected) {
          throw refreshErr;
        }
      }
    }

    clearAuthCookies(cookies);
    redirect(303, "/auth/login");
  }
}
