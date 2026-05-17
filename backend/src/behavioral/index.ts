import { getEngineState } from '../engines';

import { runRules } from './rule-engine';
import type { BehavioralInput, RuleResult } from './rule-types';

let initialized = false;

export function initializeBehavioralRules(): void {
  initialized = true;
}

export function runBehavioralRules(context: BehavioralInput): RuleResult[] {
  if (!initialized) {
    initializeBehavioralRules();
  }

  return runRules({
    ...context,
    input: context.input ?? {},
    timestamp: context.timestamp ?? new Date().toISOString(),
    source: context.source ?? 'system',
    engineState: getEngineState(),
  });
}