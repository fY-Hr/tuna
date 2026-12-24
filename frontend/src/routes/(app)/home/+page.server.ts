import { fail } from "@sveltejs/kit";
import type { PageServerLoad, Actions } from "./$types";
import { apiRequest, ApiError } from "#lib/server/api.ts";
import { requestWithAuthRefresh } from "#lib/server/request-auth.ts";
import { meProfileResponseSchema, wavesResponseSchema, waveResponseSchema } from "#lib/schemas.ts";
import { z } from "zod";

const createWaveSchema = z.object({
  userId: z.number().positive(),
  content: z.string().min(1, "Wave content is required"),
});

export const load: PageServerLoad = async () => {
  const feed = await apiRequest('/api/waves', {
    method: 'GET',
    responseSchema: wavesResponseSchema,
  })

  return {
    feed,
  };
}

export const actions: Actions = {
  createWave: async (event) => {
    const data = await event.request.formData();
    const { data: user } = await requestWithAuthRefresh(event, async (token) => {
      return apiRequest('/api/users/me', {
        method: 'GET',
        accessToken: token,
        responseSchema: meProfileResponseSchema,
      });
    });

    const input = {
      userId: user.id,
      content: data.get('content'),
    };

    const parsed = createWaveSchema.safeParse(input);

    if (!parsed.success) {
      return fail(400, {
        message: parsed.error.issues[0]?.message ?? 'Wave content is required',
      });
    }

    try {
      const { data: wave } = await requestWithAuthRefresh(event, async (token) => {
        return apiRequest('/api/waves', {
          method: 'POST',
          body: parsed.data,
          accessToken: token,
          responseSchema: waveResponseSchema,
        });
      });

      return { success: true, wave };
    } catch (err) {
      if (err instanceof ApiError) {
        return fail(err.status, { message: err.message });
      }
      return fail(500, { message: 'An error occurred' });
    }
  }
};
