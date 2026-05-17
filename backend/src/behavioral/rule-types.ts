import { z } from 'zod';

import { engineStateSchema } from '../engines';

export enum RuleSeverity {
  Info = 'info',
  Warning = 'warning',
  Error = 'error',
  Fatal = 'fatal',
}

export enum RuleCategory {
  Onboarding = 'onboarding',
  Usage = 'usage',
  Anomaly = 'anomaly',
  Engagement = 'engagement',
  Insights = 'insights',
}

export const ruleContextSchema = z.object({
  engineState: engineStateSchema,
  input: z.record(z.unknown()).default({}),
  timestamp: z.string(),
  source: z.string().default('system'),
});

export type RuleContext = z.infer<typeof ruleContextSchema>;

export const sliceUpdateSchema = z.object({
  slice: z.enum(['user', 'usage', 'anomaly', 'engagement', 'insights']),
  update: z.record(z.unknown()),
});

export type SliceUpdate = z.infer<typeof sliceUpdateSchema>;

export const ruleResultSchema = z.object({
  ruleId: z.string(),
  category: z.nativeEnum(RuleCategory),
  severity: z.nativeEnum(RuleSeverity),
  passed: z.boolean(),
  fatal: z.boolean(),
  messages: z.array(z.string()),
  updates: z.array(sliceUpdateSchema),
});

export type RuleResult = z.infer<typeof ruleResultSchema>;

export interface BehaviorRule {
  id: string;
  description: string;
  category: RuleCategory;
  severity: RuleSeverity;
  validate(context: RuleContext): boolean;
  execute(context: RuleContext): RuleResult;
}

export interface BehavioralInput {
  engineState?: RuleContext['engineState'];
  input?: Record<string, unknown>;
  timestamp?: string;
  source?: string;
}