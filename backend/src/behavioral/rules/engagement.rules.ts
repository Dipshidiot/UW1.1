import { z } from 'zod';

import { RuleCategory, RuleSeverity, type BehaviorRule, type RuleContext, type RuleResult } from '../rule-types';

const engagementContextSchema = z.object({
  input: z.record(z.unknown()),
  engineState: z.object({
    engagement: z.object({
      userActions: z.array(z.record(z.unknown())),
      sessionMetrics: z.record(z.unknown()),
      interactionPatterns: z.array(z.record(z.unknown())),
    }),
  }),
});

function createResult(ruleId: string, category: RuleCategory, severity: RuleSeverity, passed: boolean, messages: string[], updates: RuleResult['updates']): RuleResult {
  return {
    ruleId,
    category,
    severity,
    passed,
    fatal: severity === RuleSeverity.Fatal,
    messages,
    updates,
  };
}

export const engagementRules: BehaviorRule[] = [
  {
    id: 'engagement-session-tracking',
    description: 'Tracks the current session as a lightweight engagement signal.',
    category: RuleCategory.Engagement,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      engagementContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const sessionCount = context.engineState.engagement.userActions.length + 1;
      const consumerEvent = typeof context.input.consumerEvent === 'string' ? context.input.consumerEvent : undefined;
      const sessionMetrics = {
        ...context.engineState.engagement.sessionMetrics,
        sessionCount,
        ...(consumerEvent ? { lastConsumerEvent: consumerEvent, lastConsumerEventAt: context.timestamp } : {}),
      };

      return createResult('engagement-session-tracking', RuleCategory.Engagement, RuleSeverity.Info, true, ['Session tracking evaluated'], [{ slice: 'engagement', update: { sessionMetrics } }]);
    },
  },
  {
    id: 'engagement-interaction-scoring',
    description: 'Scores interactions using the current action count.',
    category: RuleCategory.Engagement,
    severity: RuleSeverity.Warning,
    validate(context: RuleContext): boolean {
      engagementContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const actionCount = context.engineState.engagement.userActions.length;
      const consumerEvent = typeof context.input.consumerEvent === 'string' ? context.input.consumerEvent : undefined;
      const sessionMetrics = {
        ...context.engineState.engagement.sessionMetrics,
        interactionScore: actionCount,
        ...(consumerEvent ? { lastConsumerEvent: consumerEvent, lastConsumerEventAt: context.timestamp } : {}),
      };

      return createResult('engagement-interaction-scoring', RuleCategory.Engagement, RuleSeverity.Warning, actionCount >= 0, ['Interaction score evaluated'], [{ slice: 'engagement', update: { sessionMetrics } }]);
    },
  },
  {
    id: 'engagement-decay',
    description: 'Applies a deterministic decay signal when no actions are present.',
    category: RuleCategory.Engagement,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      engagementContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const shouldDecay = context.engineState.engagement.userActions.length === 0;
      const consumerEvent = typeof context.input.consumerEvent === 'string' ? context.input.consumerEvent : undefined;
      const sessionMetrics = {
        ...context.engineState.engagement.sessionMetrics,
        decay: true,
        ...(consumerEvent ? { lastConsumerEvent: consumerEvent, lastConsumerEventAt: context.timestamp } : {}),
      };

      return createResult('engagement-decay', RuleCategory.Engagement, RuleSeverity.Info, shouldDecay, ['Engagement decay evaluated'], shouldDecay ? [{ slice: 'engagement', update: { sessionMetrics } }] : []);
    },
  },
];