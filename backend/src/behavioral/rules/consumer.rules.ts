import { z } from 'zod';

import { RuleCategory, RuleSeverity, type BehaviorRule, type RuleContext, type RuleResult } from '../rule-types';

const consumerContextSchema = z.object({
  input: z.record(z.unknown()),
  engineState: z.object({
    usage: z.object({
      logs: z.array(z.record(z.unknown())),
      timestamps: z.array(z.string()),
      normalizedValues: z.record(z.unknown()),
    }),
    engagement: z.object({
      userActions: z.array(z.record(z.unknown())),
      sessionMetrics: z.record(z.unknown()),
      interactionPatterns: z.array(z.record(z.unknown())),
    }),
    anomaly: z.object({
      flags: z.array(z.string()),
      thresholds: z.record(z.number()),
      detectionMetadata: z.record(z.unknown()),
    }),
    insights: z.object({
      computedInsights: z.array(z.record(z.unknown())),
      trendSummaries: z.array(z.record(z.unknown())),
      recommendations: z.array(z.record(z.unknown())),
    }),
  }),
  timestamp: z.string(),
});

function createResult(
  ruleId: string,
  category: RuleCategory,
  severity: RuleSeverity,
  passed: boolean,
  messages: string[],
  updates: RuleResult['updates'],
): RuleResult {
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

function getConsumerEvent(context: RuleContext): string | null {
  return typeof context.input.consumerEvent === 'string' ? context.input.consumerEvent : null;
}

export const consumerRules: BehaviorRule[] = [
  {
    id: 'consumer-event-usage-link',
    description: 'Converts consumer weather or bill events into usage-side buyer signals.',
    category: RuleCategory.Usage,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      consumerContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const consumerEvent = getConsumerEvent(context);
      if (!consumerEvent) {
        return createResult('consumer-event-usage-link', RuleCategory.Usage, RuleSeverity.Info, true, ['No consumer event in context'], []);
      }

      const usageLog = {
        source: consumerEvent,
        generatedBy: 'behavioral.consumer-rule',
        timestamp: context.timestamp,
      };

      return createResult('consumer-event-usage-link', RuleCategory.Usage, RuleSeverity.Info, true, ['Consumer event mapped to usage signal'], [
        {
          slice: 'usage',
          update: {
            logs: [...context.engineState.usage.logs, usageLog],
            timestamps: [...context.engineState.usage.timestamps, context.timestamp],
            normalizedValues: {
              ...context.engineState.usage.normalizedValues,
              consumerEvent,
              consumerEventAt: context.timestamp,
            },
          },
        },
      ]);
    },
  },
  {
    id: 'consumer-event-engagement-link',
    description: 'Tracks consumer events as engagement actions.',
    category: RuleCategory.Engagement,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      consumerContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const consumerEvent = getConsumerEvent(context);
      if (!consumerEvent) {
        return createResult('consumer-event-engagement-link', RuleCategory.Engagement, RuleSeverity.Info, true, ['No consumer event in context'], []);
      }

      const userAction = {
        type: consumerEvent,
        occurredAt: context.timestamp,
      };

      return createResult('consumer-event-engagement-link', RuleCategory.Engagement, RuleSeverity.Info, true, ['Consumer event mapped to engagement action'], [
        {
          slice: 'engagement',
          update: {
            userActions: [...context.engineState.engagement.userActions, userAction],
            sessionMetrics: {
              ...context.engineState.engagement.sessionMetrics,
              lastConsumerEvent: consumerEvent,
              lastConsumerEventAt: context.timestamp,
            },
          },
        },
      ]);
    },
  },
  {
    id: 'consumer-weather-anomaly-signal',
    description: 'Flags stormy weather logs as anomaly signals for buyers.',
    category: RuleCategory.Anomaly,
    severity: RuleSeverity.Warning,
    validate(context: RuleContext): boolean {
      consumerContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const consumerEvent = getConsumerEvent(context);
      const condition = typeof context.input.condition === 'string' ? context.input.condition : '';
      const isStormyWeather = consumerEvent === 'weather-log' && condition === 'stormy';

      if (!isStormyWeather) {
        return createResult('consumer-weather-anomaly-signal', RuleCategory.Anomaly, RuleSeverity.Warning, true, ['No stormy weather anomaly signal'], []);
      }

      return createResult('consumer-weather-anomaly-signal', RuleCategory.Anomaly, RuleSeverity.Warning, true, ['Stormy weather anomaly signal added'], [
        {
          slice: 'anomaly',
          update: {
            flags: [...context.engineState.anomaly.flags, 'stormy-weather'],
            detectionMetadata: {
              ...context.engineState.anomaly.detectionMetadata,
              lastConsumerAnomalyEvent: consumerEvent,
              lastConsumerAnomalyAt: context.timestamp,
            },
          },
        },
      ]);
    },
  },
  {
    id: 'consumer-event-insight-hint',
    description: 'Adds lightweight insight hints from consumer actions.',
    category: RuleCategory.Insights,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      consumerContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const consumerEvent = getConsumerEvent(context);
      if (!consumerEvent) {
        return createResult('consumer-event-insight-hint', RuleCategory.Insights, RuleSeverity.Info, true, ['No consumer insight hint generated'], []);
      }

      const nextInsight = {
        summary: `Consumer event observed: ${consumerEvent}`,
        at: context.timestamp,
      };

      return createResult('consumer-event-insight-hint', RuleCategory.Insights, RuleSeverity.Info, true, ['Consumer insight hint added'], [
        {
          slice: 'insights',
          update: {
            computedInsights: [...context.engineState.insights.computedInsights, nextInsight],
          },
        },
      ]);
    },
  },
];
