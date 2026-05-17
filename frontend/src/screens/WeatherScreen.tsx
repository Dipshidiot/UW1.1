import React, { useMemo, useState } from 'react';

import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { fetchAnomaly } from '../state/slices/anomaly.slice';
import { fetchEngagement } from '../state/slices/engagement.slice';
import { fetchInsights } from '../state/slices/insights.slice';
import {
  postWeatherLogWithRewards,
  runWeatherDailyReset,
  selectPointsEarned,
  selectWeather,
  selectWeatherStreak,
  selectWeatherTodayLogged,
} from '../state/slices/weather.slice';
import { fetchPuffletHome } from '../state/slices/pufflet.slice';
import { fetchUsage } from '../state/slices/usage.slice';
import { useAppDispatch, useAppSelector } from '../state/store';

const WEATHER_OPTIONS = ['sunny', 'cloudy', 'rainy', 'stormy', 'snowy', 'windy'] as const;

export function WeatherScreen(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const weather = useAppSelector(selectWeather);
  const pointsEarned = useAppSelector(selectPointsEarned);
  const weatherStreak = useAppSelector(selectWeatherStreak);
  const todayLogged = useAppSelector(selectWeatherTodayLogged);

  const [condition, setCondition] = useState<(typeof WEATHER_OPTIONS)[number]>('sunny');
  const [temperature, setTemperature] = useState('');

  const canSubmit = useMemo(() => !todayLogged, [todayLogged]);

  React.useEffect(() => {
    dispatch(runWeatherDailyReset());
  }, [dispatch]);

  const handleSubmit = async (): Promise<void> => {
    if (!canSubmit) {
      return;
    }

    // Use enhanced thunk with rewards
    await dispatch(
      postWeatherLogWithRewards({
        condition,
        temperature: temperature.length > 0 ? Number(temperature) : undefined,
      }),
    );
    
    // Refresh pufflet and analytics
    await dispatch(fetchPuffletHome());
    await dispatch(fetchUsage());
    await dispatch(fetchAnomaly());
    await dispatch(fetchEngagement());
    await dispatch(fetchInsights());
  };

  return (
    <Page title="Weather Log">
      <Section title="Today">
        <Card>
          <p style={{ marginTop: 0, marginBottom: 8, fontWeight: 600 }}>Streak: {weatherStreak} days</p>
          <p style={{ marginTop: 0, marginBottom: 12, color: '#374151' }}>
            Reward rule: +1 point for weather log, +5 bonus when temperature is included.
          </p>
          <label style={{ display: 'block', marginBottom: 8 }}>
            Condition
            <select
              value={condition}
              onChange={(event) => setCondition(event.target.value as (typeof WEATHER_OPTIONS)[number])}
              style={{ width: '100%', padding: 10, borderRadius: 8, marginTop: 4 }}
            >
              {WEATHER_OPTIONS.map((option) => (
                <option value={option} key={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label style={{ display: 'block', marginBottom: 8 }}>
            Temperature (optional)
            <Input value={temperature} onChange={(event) => setTemperature(event.target.value)} placeholder="e.g. 72" />
          </label>
          <Button onClick={() => void handleSubmit()} disabled={!canSubmit}>
            {canSubmit ? 'Log weather' : 'Already logged today'}
          </Button>
          {pointsEarned > 0 ? (
            <p style={{ marginBottom: 0, marginTop: 10, color: '#166534', fontWeight: 700 }}>
              Weather reward applied: +{pointsEarned} points
            </p>
          ) : null}
        </Card>
      </Section>
      <Section title="History">
        <Card>
          <pre style={{ margin: 0 }}>{JSON.stringify(weather?.logs ?? [], null, 2)}</pre>
        </Card>
      </Section>
    </Page>
  );
}
