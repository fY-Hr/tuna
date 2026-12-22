import type { PageServerLoad, Action } from "./$types";
import { apiRequest, ApiError } from "#lib/server/api.ts";
import { wavesResponseSchema, waveResponseSchema } from "#lib/schemas.ts";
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
