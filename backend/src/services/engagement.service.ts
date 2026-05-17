import { runAnalytics } from '../analytics';
import { runBehavioralRules } from '../behavioral';
import { getEngineState, updateSlice } from '../engines';
import {
  engagementLogInputSchema,
  engagementStateSchema,
  normalizeEngagementInput,
  type EngagementLogInput,
  type EngagementState,
} from '../models/engagement.model';

export function logEngagementService(input: unknown): EngagementState {
  const payload: EngagementLogInput = engagementLogInputSchema.parse(input);
  const normalizedInput = normalizeEngagementInput(payload);
  const state = getEngineState();

  runBehavioralRules({
    source: 'engagement.service.logEngagement',
    input: { action: normalizedInput.action, interactionLogged: true },
  });

  updateSlice('engagement', {
    userActions: [...state.engagement.userActions, normalizedInput],
    interactionPatterns: [...state.engagement.interactionPatterns, { action: normalizedInput.action }],
    sessionMetrics: {
      ...state.engagement.sessionMetrics,
      lastAction: normalizedInput.action,
      lastWeight: normalizedInput.weight,
    },
  });

  runAnalytics({
    source: 'engagement.service.logEngagement',
    input: normalizedInput,
    timestamp: String(normalizedInput.timestamp),
  });

  return getEngagementStateService();
}

export function getEngagementStateService(): EngagementState {
  const state = getEngineState();

  return engagementStateSchema.parse({
    userActions: state.engagement.userActions,
    sessionMetrics: state.engagement.sessionMetrics,
    interactionPatterns: state.engagement.interactionPatterns,
  });
}
