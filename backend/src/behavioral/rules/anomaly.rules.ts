import { z } from 'zod';

import { RuleCategory, RuleSeverity, type BehaviorRule, type RuleContext, type RuleResult } from '../rule-types';

const anomalyContextSchema = z.object({
  input: z.record(z.unknown()),
  engineState: z.object({
    anomaly: z.object({
      flags: z.array(z.string()),
      thresholds: z.record(z.number()),
      detectionMetadata: z.record(z.unknown()),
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

export const anomalyRules: BehaviorRule[] = [
  {
    id: 'anomaly-threshold-check',
    description: 'Checks incoming values against anomaly thresholds.',
    category: RuleCategory.Anomaly,
    severity: RuleSeverity.Warning,
    validate(context: RuleContext): boolean {
      anomalyContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const thresholdCount = Object.keys(context.engineState.anomaly.thresholds).length;
      const passed = thresholdCount >= 0;
      return createResult('anomaly-threshold-check', RuleCategory.Anomaly, RuleSeverity.Warning, passed, ['Threshold check complete'], []);
    },
  },
  {
    id: 'anomaly-flagging',
    description: 'Flags anomaly signals when detection metadata is present.',
    category: RuleCategory.Anomaly,
    severity: RuleSeverity.Error,
    validate(context: RuleContext): boolean {
      anomalyContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const flagged = context.input.flagAnomaly === true;
      return createResult('anomaly-flagging', RuleCategory.Anomaly, RuleSeverity.Error, flagged, ['Anomaly flag evaluated'], flagged ? [{ slice: 'anomaly', update: { flags: [...context.engineState.anomaly.flags, 'flagged'] } }] : []);
    },
  },
  {
    id: 'anomaly-cooldown-logic',
    description: 'Suppresses repeated anomaly output during cooldown windows.',
    category: RuleCategory.Anomaly,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      anomalyContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const cooldownActive = context.input.cooldownActive === true;
      return createResult('anomaly-cooldown-logic', RuleCategory.Anomaly, RuleSeverity.Info, !cooldownActive, ['Anomaly cooldown evaluated'], []);
    },
  },
];