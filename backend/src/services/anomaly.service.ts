import { runAnalytics } from '../analytics';
import { getEngineState } from '../engines';
import { anomalyStateSchema, normalizeAnomalyState, type AnomalyState } from '../models/anomaly.model';

export function getAnomalyStateService(triggerAnalytics = true): AnomalyState {
  if (triggerAnalytics) {
    runAnalytics({
      source: 'anomaly.service.getAnomalyState',
      input: { requested: true },
      timestamp: new Date().toISOString(),
    });
  }

  const state = getEngineState();

  return normalizeAnomalyState(
    anomalyStateSchema.parse({
      flags: state.anomaly.flags,
      thresholds: state.anomaly.thresholds,
      detectionMetadata: state.anomaly.detectionMetadata,
    }),
  );
}
