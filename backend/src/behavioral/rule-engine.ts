import { getAllRules } from './rule-registry';
import { ruleContextSchema, type BehavioralInput, type RuleContext, type RuleResult, type SliceUpdate } from './rule-types';
import { getEngineState, updateSlice } from '../engines';

export function validateContext(context: BehavioralInput): RuleContext {
  return ruleContextSchema.parse({
    engineState: getEngineState(),
    input: context.input ?? {},
    timestamp: context.timestamp ?? new Date().toISOString(),
    source: context.source ?? 'system',
  });
}

export function applyRuleResults(results: RuleResult[]): void {
  for (const result of results) {
    for (const update of result.updates) {
      applySliceUpdate(update);
    }
  }
}

export function runRules(context: BehavioralInput): RuleResult[] {
  const validatedContext = validateContext(context);
  const results: RuleResult[] = [];

  for (const rule of getAllRules()) {
    const isValid = rule.validate(validatedContext);
    const result = isValid
      ? rule.execute(validatedContext)
      : {
          ruleId: rule.id,
          category: rule.category,
          severity: rule.severity,
          passed: false,
          fatal: rule.severity === 'fatal',
          messages: ['Rule validation failed'],
          updates: [],
        };

    results.push(result);

    if (result.fatal) {
      break;
    }
  }

  applyRuleResults(results);
  return results;
}

function applySliceUpdate(update: SliceUpdate): void {
  switch (update.slice) {
    case 'user':
      updateSlice('user', update.update);
      return;
    case 'usage':
      updateSlice('usage', update.update);
      return;
    case 'anomaly':
      updateSlice('anomaly', update.update);
      return;
    case 'engagement':
      updateSlice('engagement', update.update);
      return;
    case 'insights':
      updateSlice('insights', update.update);
      return;
  }
}