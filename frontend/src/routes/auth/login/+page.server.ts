import { fail, redirect } from "@sveltejs/kit";
import { AuthApiError, authApiRequest } from "#lib/server/auth.ts";
import { setAuthCookies } from "#lib/server/session.ts";
import type { Actions } from "./$types";
import { z } from "zod";

export const actions = {
  default: async ({ request, cookies }) => {
    const data = await request.formData();
    const username = data.get("username")?.toString();
    const password = data.get("password")?.toString();

    const loginResponseSchema = z.object({
      access_token: z.string().min(1),
      refresh_token: z.string().min(1),
      expires_in: z.number().int().positive(),
      message: z.string().optional()
    })

    if (!username || !password) {
      return fail(400, { missing: true, message: "All fields need to be filled out", username });
    }

    try {
      const body = await authApiRequest("api/auth/login", { username, password }, loginResponseSchema);
      setAuthCookies(cookies, body);
    } catch (err) {
      if (err instanceof AuthApiError) {
        return fail(err.status, { message: err.message, username });
      }

      console.error("Login request failed: ", err);
      return fail(500, { message: "Could not connect to API service", username });
    }

    redirect(303, "/home");
  },
} satisfies Actions;
