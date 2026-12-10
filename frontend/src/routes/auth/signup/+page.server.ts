import { API_BASE_URL } from "$app/env/private";
import { AuthApiError, authApiRequest } from "#lib/server/auth";
import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";

export const actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const username = data.get("username")?.toString();
    const email = data.get("email")?.toString();
    const password = data.get("password")?.toString();
    const confirmPassword = data.get("confirmPassword")?.toString();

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
      const res = await authApiRequest(`api/auth/register`, { username, email, password });
    } catch (err) {
      if(err instanceof AuthApiError) {
        return fail(err.status, { message: err.message, username, email });
      }

      console.error("Registration request failed: ", err)
      return fail(500, { message: "Registration failed", username, email});
    }

    redirect(303, "/auth/login");
  },
} satisfies Actions;
