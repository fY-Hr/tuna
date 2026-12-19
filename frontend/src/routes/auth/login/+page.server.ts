import { fail, redirect } from "@sveltejs/kit";
import { AuthApiError, authApiRequest } from "#lib/server/auth.ts";
import { setAuthCookies } from "#lib/server/session.ts";
import { getString } from "#lib/helper/getString.ts";
import type { Actions } from "./$types";
import { z } from "zod";

const loginResponseSchema = z.object({
  access_token: z.string().min(1),
  refresh_token: z.string().min(1),
  expires_in: z.number().int().positive(),
  message: z.string().optional()
})

const loginRequestSchema = z.object({
  username: z.string().min(1, { message: "Username is required" }),
  password: z.string().min(1, { message: "Password is required" }),
})

export const actions = {
  default: async ({ request, cookies }) => {
    const data = await request.formData();

    const input = {
      username: getString(data.get("username")),
      password: getString(data.get("password")),
    }

    const parsed = loginRequestSchema.safeParse(input);

    if (!parsed.success) {
      const { fieldErrors } = z.flattenError(parsed.error);

      return fail(400, {
        username: input.username,
        error: fieldErrors,
      });
    }

    const { username, password } = parsed.data;

    try {
      const body = await authApiRequest("/api/auth/login", { username, password }, loginResponseSchema);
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
