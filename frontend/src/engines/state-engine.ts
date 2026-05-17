import type { AppDispatch } from '../state/store';
import { fetchAnomaly } from '../state/slices/anomaly.slice';
import { fetchEngagement } from '../state/slices/engagement.slice';
import { fetchInsights } from '../state/slices/insights.slice';
import { fetchUsage } from '../state/slices/usage.slice';
import { fetchBuyer } from '../state/slices/user.slice';

export function hydrateState(dispatch: AppDispatch): void {
  void dispatch(fetchBuyer());
  void dispatch(fetchUsage());
  void dispatch(fetchAnomaly());
  void dispatch(fetchEngagement());
  void dispatch(fetchInsights());
}

export function deriveOnboardingComplete(value: boolean | undefined): boolean {
  return value === true;
}
