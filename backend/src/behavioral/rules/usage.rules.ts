import { z } from 'zod';

import { RuleCategory, RuleSeverity, type BehaviorRule, type RuleContext, type RuleResult } from '../rule-types';

const usageContextSchema = z.object({
  input: z.record(z.unknown()),
  engineState: z.object({
    usage: z.object({
      logs: z.array(z.record(z.unknown())),
      timestamps: z.array(z.string()),
      normalizedValues: z.record(z.unknown()),
    }),
  }),
  timestamp: z.string(),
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

export const usageRules: BehaviorRule[] = [
  {
    id: 'usage-normalization',
    description: 'Normalizes usage inputs into stable values.',
    category: RuleCategory.Usage,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      usageContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const source = typeof context.input.source === 'string' ? context.input.source : 'unknown';
      const normalizedValues = {
        source,
        normalizedAt: context.timestamp,
      };

      return createResult('usage-normalization', RuleCategory.Usage, RuleSeverity.Info, true, ['Usage normalized'], [{ slice: 'usage', update: { normalizedValues } }]);
    },
  },
  {
    id: 'usage-timestamp-validation',
    description: 'Validates timestamp format for usage records.',
    category: RuleCategory.Usage,
    severity: RuleSeverity.Warning,
    validate(context: RuleContext): boolean {
      usageContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const timestampIsValid = !Number.isNaN(Date.parse(context.timestamp));
      return createResult('usage-timestamp-validation', RuleCategory.Usage, RuleSeverity.Warning, timestampIsValid, timestampIsValid ? ['Usage timestamp valid'] : ['Usage timestamp invalid'], []);
    },
  },
  {
    id: 'usage-missing-data-handling',
    description: 'Seeds fallback usage data when inputs are incomplete.',
    category: RuleCategory.Usage,
    severity: RuleSeverity.Info,
    validate(context: RuleContext): boolean {
      usageContextSchema.parse(context);
      return true;
    },
    execute(context: RuleContext): RuleResult {
      const hasUsageInput = Object.keys(context.input).length > 0;
      return createResult('usage-missing-data-handling', RuleCategory.Usage, RuleSeverity.Info, !hasUsageInput, ['Missing usage data evaluated'], !hasUsageInput ? [{ slice: 'usage', update: { logs: context.engineState.usage.logs } }] : []);
    },
  },
];