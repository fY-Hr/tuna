import { redirect } from "@sveltejs/kit";
import type { LayoutServerLoad } from "./$types";
import { apiRequest } from "#lib/server/api.ts";
import { z } from "zod";

const userResponseSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string()
});

export const load: LayoutServerLoad = async({ parent, locals }) => {
  const { isAuthenticated } = await parent();
  const accessToken = locals.accessToken;

  if (!isAuthenticated) redirect(303, "/auth/login");

  const user = await apiRequest("/api/users/me", {
    responseSchema: userResponseSchema,
    accessToken: accessToken,
  });

  return {
    user,
  };
}
