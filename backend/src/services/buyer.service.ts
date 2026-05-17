import { runAnalytics } from '../analytics';
import { runBehavioralRules } from '../behavioral';
import { getEngineState, updateSlice } from '../engines';
import {
  buyerPreferenceInputSchema,
  buyerProfileSchema,
  normalizeBuyerProfile,
  onboardingInputSchema,
  type BuyerPreferenceInput,
  type BuyerProfile,
  type OnboardingInput,
} from '../models/buyer.model';

export function getBuyerProfileService(): BuyerProfile {
  const state = getEngineState();
  return normalizeBuyerProfile(
    buyerProfileSchema.parse({
      userId: state.user.id,
      preferences: state.user.preferences,
      onboardingComplete: state.user.onboardingComplete,
    }),
  );
}

export function completeOnboardingService(input: unknown): BuyerProfile {
  const payload: OnboardingInput = onboardingInputSchema.parse(input);

  runBehavioralRules({
    source: 'buyer.service.completeOnboarding',
    input: { onboardingComplete: payload.onboardingComplete },
  });

  updateSlice('user', { onboardingComplete: payload.onboardingComplete });

  runAnalytics({
    source: 'buyer.service.completeOnboarding',
    input: { onboardingComplete: payload.onboardingComplete },
    timestamp: new Date().toISOString(),
  });

  return getBuyerProfileService();
}

export function updateBuyerPreferencesService(input: unknown): BuyerProfile {
  const payload: BuyerPreferenceInput = buyerPreferenceInputSchema.parse(input);

  runBehavioralRules({
    source: 'buyer.service.updatePreferences',
    input: { preferences: payload.preferences },
  });

  updateSlice('user', { preferences: payload.preferences });

  runAnalytics({
    source: 'buyer.service.updatePreferences',
    input: { preferencesUpdated: true },
    timestamp: new Date().toISOString(),
  });

  return getBuyerProfileService();
}
