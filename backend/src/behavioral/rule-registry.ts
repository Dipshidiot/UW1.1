import type { BehaviorRule } from './rule-types';
import { RuleCategory } from './rule-types';
import { onboardingRules } from './rules/onboarding.rules';
import { consumerRules } from './rules/consumer.rules';
import { usageRules } from './rules/usage.rules';
import { anomalyRules } from './rules/anomaly.rules';
import { engagementRules } from './rules/engagement.rules';
import { insightsRules } from './rules/insights.rules';

const categoryOrder: RuleCategory[] = [
  RuleCategory.Onboarding,
  RuleCategory.Usage,
  RuleCategory.Anomaly,
  RuleCategory.Engagement,
  RuleCategory.Insights,
];

const registry: BehaviorRule[] = [
  ...onboardingRules,
  ...consumerRules,
  ...usageRules,
  ...anomalyRules,
  ...engagementRules,
  ...insightsRules,
];

export function getAllRules(): BehaviorRule[] {
  return [...registry].sort((left, right) => {
    const categoryDelta = categoryOrder.indexOf(left.category) - categoryOrder.indexOf(right.category);
    if (categoryDelta !== 0) {
      return categoryDelta;
    }

    return left.id.localeCompare(right.id);
  });
}

export function getRulesByCategory(category: RuleCategory): BehaviorRule[] {
  return getAllRules().filter((rule) => rule.category === category);
}