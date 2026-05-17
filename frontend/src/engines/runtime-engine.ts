import type { AppDispatch } from '../state/store';
import { fetchInsights } from '../state/slices/insights.slice';

export function triggerRuntimeAnalytics(dispatch: AppDispatch): void {
  void dispatch(fetchInsights());
}

export function resolveInitialRoute(onboardingComplete: boolean): string {
  return onboardingComplete ? '/dashboard' : '/onboarding';
}
