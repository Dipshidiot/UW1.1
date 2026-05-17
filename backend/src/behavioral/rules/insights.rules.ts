import { z } from 'zod';

import { RuleCategory, RuleSeverity, type BehaviorRule, type RuleContext, type RuleResult } from '../rule-types';

const insightsContextSchema = z.object({
  input: z.record(z.unknown()),
  engineState: z.object({
    insights: z.object({
      computedInsights: z.array(z.record(z.unknown())),
      trendSummaries: z.array(z.record(z.unknown())),
      recommendations: z.array(z.record(z.unknown())),
    }),
    engagement: z.object({
      sessionMetrics: z.record(z.unknown()),
    }),
    usage: z.object({
      normalizedValues: z.record(z.unknown()),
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

export const insightsRules: BehaviorRule[] = [
  {
    id: 'insights-trend-detection',
    description: 'Detects stable trends from engine state snapshots.',
    category: RuleCategory.Insights,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      insightsContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const trendSummary = {
        actionCount: context.engineState.engagement.sessionMetrics,
        usageShape: Object.keys(context.engineState.usage.normalizedValues).length,
      };

      return createResult('insights-trend-detection', RuleCategory.Insights, RuleSeverity.Info, true, ['Trend detection evaluated'], [{ slice: 'insights', update: { trendSummaries: [trendSummary] } }]);
    },
  },
  {
    id: 'insights-generation',
    description: 'Generates a minimal insight from the current state.',
    category: RuleCategory.Insights,
    severity: RuleSeverity.Warning,
    validate(context: RuleContext): boolean {
      insightsContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const insight = {
        summary: 'Insights updated',
        source: context.source,
      };

      return createResult('insights-generation', RuleCategory.Insights, RuleSeverity.Warning, true, ['Insight generation evaluated'], [{ slice: 'insights', update: { computedInsights: [insight] } }]);
    },
  },
  {
    id: 'insights-recommendation-triggers',
    description: 'Triggers lightweight recommendations from insights state.',
    category: RuleCategory.Insights,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      insightsContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const recommendations = context.engineState.insights.recommendations.length === 0 ? [{ message: 'Continue collecting signals' }] : context.engineState.insights.recommendations;

      return createResult('insights-recommendation-triggers', RuleCategory.Insights, RuleSeverity.Info, true, ['Recommendation trigger evaluated'], [{ slice: 'insights', update: { recommendations } }]);
    },
  },
];