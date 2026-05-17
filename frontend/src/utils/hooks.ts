import { useEffect } from 'react';

import { fetchAnomaly } from '../state/slices/anomaly.slice';
import { fetchBills } from '../state/slices/bills.slice';
import { fetchBuyer } from '../state/slices/user.slice';
import { fetchEngagement } from '../state/slices/engagement.slice';
import { fetchInsights } from '../state/slices/insights.slice';
import { fetchPuffletHome } from '../state/slices/pufflet.slice';
import { evaluateShapeUnlocks } from '../state/slices/shapes.slice';
import { fetchUsage } from '../state/slices/usage.slice';
import { fetchWeather } from '../state/slices/weather.slice';
import { useAppDispatch } from '../state/store';

export function useInitialDataLoad(): void {
  const dispatch = useAppDispatch();

  useEffect(() => {
    void dispatch(fetchBuyer());
    void dispatch(fetchPuffletHome());
    void dispatch(fetchWeather());
    void dispatch(fetchBills());
    void dispatch(fetchUsage());
    void dispatch(fetchAnomaly());
    void dispatch(fetchEngagement());
    void dispatch(fetchInsights());
    void dispatch(evaluateShapeUnlocks());
  }, [dispatch]);
}
