import { API_BASE_URL } from "$app/env/private";
import { AuthApiError, authApiRequest } from "#lib/server/auth.ts";
import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { z } from "zod";

export const actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const username = data.get("username")?.toString();
    const email = data.get("email")?.toString();
    const password = data.get("password")?.toString();
    const confirmPassword = data.get("confirmPassword")?.toString();

    const signupResponseSchema = z.object({
      username: z.string().min(1),
      email: z.string().email(),
      message: z.string().optional(),
    })

    if (!username || !email || !password) {
      return fail(400, {
        missing: true,
        message: "All fields need to be filled out",
        username,
        email,
      });
    }

    if (password !== confirmPassword) {
      return fail(400, { message: "Passwords do not match", username, email });
    }

    try {
      await authApiRequest(`api/auth/register`, { username, email, password }, signupResponseSchema);
    } catch (err) {
      if (err instanceof AuthApiError) {
        return fail(err.status, { message: err.message, username, email });
      }

      console.error("Registration request failed: ", err);
      return fail(500, { message: "Registration failed", username, email });
    }

    redirect(303, "/auth/login");
  },
} satisfies Actions;
