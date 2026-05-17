import { runAnalytics } from '../analytics';
import { runBehavioralRules } from '../behavioral';
import { getEngineState, updateSlice } from '../engines';
import { normalizeUsageLog, usageLogInputSchema, usageStateSchema, type UsageLogInput, type UsageState } from '../models/usage.model';

export function logUsageService(input: unknown): UsageState {
  const payload: UsageLogInput = usageLogInputSchema.parse(input);
  const normalizedLog = normalizeUsageLog(payload);
  const state = getEngineState();

  runBehavioralRules({
    source: 'usage.service.logUsage',
    input: { source: normalizedLog.source, usageLogged: true },
  });

  updateSlice('usage', {
    logs: [...state.usage.logs, normalizedLog],
    timestamps: [...state.usage.timestamps, String(normalizedLog.timestamp)],
    normalizedValues: {
      ...state.usage.normalizedValues,
      latest: normalizedLog,
    },
  });

  runAnalytics({
    source: 'usage.service.logUsage',
    input: normalizedLog,
    timestamp: String(normalizedLog.timestamp),
  });

  return getUsageStateService();
}

export function getUsageStateService(): UsageState {
  const state = getEngineState();
  return usageStateSchema.parse({
    logs: state.usage.logs,
    timestamps: state.usage.timestamps,
    normalizedValues: state.usage.normalizedValues,
  });
}
