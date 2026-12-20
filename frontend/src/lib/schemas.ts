import { z } from "zod";

const tokenFields = {
  access_token: z.string().min(1),
  refresh_token: z.string().min(1),
  token_type: z.literal("Bearer"),
  expires_in: z.number().int().positive(),
};

export const tokenResponseSchema = z.object(tokenFields);

export const loginResponseSchema = z.object({
  id: z.number(),
  username: z.string().min(1),
  ...tokenFields,
});

export const signupResponseSchema = z.object({
  id: z.number(),
  username: z.string().min(1),
  email: z.string().email(),
  created_at: z.string().min(1),
});

export const waveResponseSchema = z.object({
  id: z.number(),
  content: z.string(),
  created_at: z.string().min(1),
  is_archive: z.boolean(),
});

export const wavesResponseSchema = z.array(waveResponseSchema);

export const profileResponseSchema = z.object({
  id: z.number(),
  username: z.string().min(1),
  bio: z.string(),
  avatar_url: z.string(),
  created_at: z.string().min(1),
});

export const meProfileResponseSchema = profileResponseSchema.extend({
  email: z.string().email(),
});

export const reactionCountsResponseSchema = z.object({
  up: z.number().int().nonnegative(),
  down: z.number().int().nonnegative(),
});

export const myReactionResponseSchema = z.object({
  value: z.number().int().min(-1).max(1),
});

export const reactionResponseSchema = z.object({
  message: z.string(),
  value: z.number().int().min(-1).max(1),
});

export const commentResponseSchema = z.object({
  id: z.number(),
  user_id: z.number(),
  wave_id: z.number(),
  content: z.string(),
  created_at: z.string().min(1),
  updated_at: z.string().min(1),
});

export const commentsResponseSchema = z.array(commentResponseSchema);

export const commentWithAuthorResponseSchema = commentResponseSchema.extend({
  username: z.string().min(1),
  avatar_url: z.string(),
});

export const commentsWithAuthorResponseSchema = z.array(commentWithAuthorResponseSchema);

export const archiveWaveResponseSchema = z.object({
  message: z.string(),
  id: z.number(),
});

export const errorResponseSchema = z.object({
  message: z.string(),
});

export type TokenResponse = z.infer<typeof tokenResponseSchema>;
export type LoginResponse = z.infer<typeof loginResponseSchema>;
export type SignupResponse = z.infer<typeof signupResponseSchema>;
export type Wave = z.infer<typeof waveResponseSchema>;
export type Profile = z.infer<typeof profileResponseSchema>;
export type MeProfile = z.infer<typeof meProfileResponseSchema>;
export type ReactionCounts = z.infer<typeof reactionCountsResponseSchema>;
export type MyReaction = z.infer<typeof myReactionResponseSchema>;
export type Comment = z.infer<typeof commentResponseSchema>;
export type CommentWithAuthor = z.infer<typeof commentWithAuthorResponseSchema>;
