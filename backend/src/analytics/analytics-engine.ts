import { getEngineState, updateSlice } from '../engines';

import { getAnalyticsModules, initializeAnalyticsRegistry } from './analytics-registry';
import {
  AnalyticsSeverity,
  analyticsContextSchema,
  analyticsResultSchema,
  type AnalyticsContext,
  type AnalyticsResult,
  type AnalyticsSliceUpdate,
} from './analytics-types';

let analyticsInitialized = false;

export function initializeAnalytics(): void {
  if (analyticsInitialized) {
    return;
  }

  initializeAnalyticsRegistry();
  analyticsInitialized = true;
}

export function runAnalytics(context: Omit<AnalyticsContext, 'engineState'> & { engineState?: AnalyticsContext['engineState'] }): AnalyticsResult[] {
  if (!analyticsInitialized) {
    initializeAnalytics();
  }

  const validatedContext = analyticsContextSchema.parse({
    ...context,
    engineState: context.engineState ?? getEngineState(),
    timestamp: context.timestamp ?? new Date().toISOString(),
    source: context.source ?? 'analytics-engine',
    input: context.input ?? {},
  });

  const results: AnalyticsResult[] = [];

  for (const module of getAnalyticsModules()) {
    if (!module.validate(validatedContext)) {
      continue;
    }

    const result = analyticsResultSchema.parse(module.run(validatedContext));
    results.push(result);

    applyResultUpdates(result.updates);

    if (result.severity === AnalyticsSeverity.Fatal) {
      console.error(`Analytics fatal severity from module ${module.id}`);
      break;
    }
  }

  return results;
}

function applyResultUpdates(updates: AnalyticsSliceUpdate[]): void {
  for (const update of updates) {
    switch (update.slice) {
      case 'usage':
        updateSlice('usage', update.update);
        break;
      case 'anomaly':
        updateSlice('anomaly', update.update);
        break;
      case 'engagement':
        updateSlice('engagement', update.update);
        break;
      case 'insights':
        updateSlice('insights', update.update);
        break;
      default:
        console.error(`Unsupported analytics slice update target: ${(update as { slice: string }).slice}`);
    }
  }
}
