import { fail, redirect } from "@sveltejs/kit";
import { AuthApiError, authApiRequest } from "#lib/server/auth";
import type { Actions } from "./$types";
import { dev } from "$app/env";

export const actions = {
  default: async ({ request, cookies }) => {
    const data = await request.formData();
    const username = data.get("username")?.toString();
    const password = data.get("password")?.toString();

    if (!username || !password) {
      return fail(400, { missing: true, message: "All fields need to be filled out", username });
    }

    try {
			const body = await authApiRequest("api/auth/login", { username, password });

			const refreshToken: string | undefined = body?.refresh_token;
			const accessToken: string | undefined = body?.access_token;

			if(!accessToken || !refreshToken) return fail(502, { message: "Invalid response from API", username });

      cookies.set("session", accessToken, {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: !dev,
        maxAge: body?.expires_in,
      });
      cookies.set("refresh", refreshToken, {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: !dev,
        maxAge: 60 * 60 * 24 * 7,
      });

    } catch (err) {
      if (err instanceof AuthApiError) {
        return fail(err.status, { message: err.message, username });
      }

      console.error("Login request failed: ", err)
      return fail(500, { message: "Could not connect to API service", username });
    }

    redirect(303, "/home");
  },
} satisfies Actions;
