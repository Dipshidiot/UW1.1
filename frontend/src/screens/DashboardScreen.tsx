import React from 'react';
import { Link } from 'react-router-dom';

import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Card } from '../components/ui/Card';
import { selectInsights } from '../state/slices/insights.slice';
import { selectUsage } from '../state/slices/usage.slice';
import { useAppSelector } from '../state/store';
import { routes } from '../navigation/routes';

export function DashboardScreen(): React.JSX.Element {
  const usage = useAppSelector(selectUsage);
  const insights = useAppSelector(selectInsights);

  return (
    <Page title="Dashboard">
      <Section title="Overview">
        <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          <Card>
            <h3>Usage Logs</h3>
            <p>{usage?.logs.length ?? 0}</p>
          </Card>
          <Card>
            <h3>Quick Insights</h3>
            <p>{insights?.computedInsights.length ?? 0}</p>
          </Card>
        </div>
      </Section>
      <Section title="Go to">
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link to={routes.pufflet}>Pufflet Home</Link>
          <Link to={routes.weather}>Weather Log</Link>
          <Link to={routes.bills}>Bills Log</Link>
          <Link to={routes.analyticsUsage}>Usage</Link>
          <Link to={routes.analyticsAnomaly}>Anomaly</Link>
          <Link to={routes.analyticsEngagement}>Engagement</Link>
          <Link to={routes.analyticsInsights}>Insights</Link>
        </div>
      </Section>
    </Page>
  );
}
