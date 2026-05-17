import { z } from 'zod';

export const buyerProfileSchema = z.object({
  userId: z.string(),
  preferences: z.record(z.unknown()),
  onboardingComplete: z.boolean(),
});

export const onboardingInputSchema = z.object({
  onboardingComplete: z.boolean().default(true),
});

export const buyerPreferenceInputSchema = z.object({
  preferences: z.record(z.unknown()),
});

export type BuyerProfile = z.infer<typeof buyerProfileSchema>;
export type OnboardingInput = z.infer<typeof onboardingInputSchema>;
export type BuyerPreferenceInput = z.infer<typeof buyerPreferenceInputSchema>;

export function normalizeBuyerProfile(profile: BuyerProfile): BuyerProfile {
  return buyerProfileSchema.parse({
    userId: profile.userId.trim(),
    preferences: profile.preferences,
    onboardingComplete: profile.onboardingComplete,
  });
}
