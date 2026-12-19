import { AuthApiError, authApiRequest } from "#lib/server/auth.ts";
import { fail, redirect } from "@sveltejs/kit";
import { getString } from "#lib/helper/getString.ts";
import type { Actions } from "./$types";
import { z } from "zod";

const signupResponseSchema = z.object({
  username: z.string().min(1),
  email: z.string().email(),
  message: z.string().optional(),
})

const signupRequestSchema = z.object({
  username: z.string().min(3, { message: "Username must be at least 3 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"]
})

export const actions = {
  default: async ({ request }) => {
    const data = await request.formData();

    const input = {
      username: getString(data.get("username")),
      email: getString(data.get("email")),
      password: getString(data.get("password")),
      confirmPassword: getString(data.get("confirmPassword"))
    }

    const parsed = signupRequestSchema.safeParse(input);

    if (!parsed.success) {
      const { fieldErrors } = z.flattenError(parsed.error);

      return fail(400, {
        username: input.username,
        email: input.email,
        errors: fieldErrors
      });
    }

    const { username, email, password } = parsed.data;

    try {
      await authApiRequest(`/api/auth/register`, { username, email, password }, signupResponseSchema);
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
