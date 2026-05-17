import { z } from 'zod';

import { RuleCategory, RuleSeverity, type BehaviorRule, type RuleContext, type RuleResult } from '../rule-types';

const onboardingContextSchema = z.object({
  input: z.record(z.unknown()),
  engineState: z.object({
    user: z.object({
      onboardingComplete: z.boolean(),
      preferences: z.record(z.unknown()),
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

export const onboardingRules: BehaviorRule[] = [
  {
    id: 'onboarding-completion',
    description: 'Marks onboarding complete when the completion flag is present.',
    category: RuleCategory.Onboarding,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      onboardingContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const shouldComplete = context.input.onboardingComplete === true;
      return createResult('onboarding-completion', RuleCategory.Onboarding, RuleSeverity.Info, shouldComplete, ['Onboarding completion evaluated'], shouldComplete ? [{ slice: 'user', update: { onboardingComplete: true } }] : []);
    },
  },
  {
    id: 'onboarding-first-time-user',
    description: 'Initializes first-time user onboarding state.',
    category: RuleCategory.Onboarding,
    severity: RuleSeverity.Warning,
    validate(context: RuleContext): boolean {
      onboardingContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const firstVisit = context.input.firstVisit === true;
      return createResult('onboarding-first-time-user', RuleCategory.Onboarding, RuleSeverity.Warning, firstVisit, ['First-time user evaluated'], firstVisit ? [{ slice: 'user', update: { onboardingComplete: false } }] : []);
    },
  },
  {
    id: 'onboarding-preference-initialization',
    description: 'Seeds lightweight default preferences for onboarding.',
    category: RuleCategory.Onboarding,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      onboardingContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const preferences = context.engineState.user.preferences;
      const needsDefaults = Object.keys(preferences).length === 0;

      return createResult('onboarding-preference-initialization', RuleCategory.Onboarding, RuleSeverity.Info, needsDefaults, ['Preference defaults evaluated'], needsDefaults ? [{ slice: 'user', update: { preferences: { notifications: true, reminders: true } } }] : []);
    },
  },
];