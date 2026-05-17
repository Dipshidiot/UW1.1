import React from 'react';

import { EngagementChart } from '../components/charts/EngagementChart';
import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Card } from '../components/ui/Card';
import { selectEngagement } from '../state/slices/engagement.slice';
import { useAppSelector } from '../state/store';

export function EngagementScreen(): React.JSX.Element {
  const engagement = useAppSelector(selectEngagement);
  const sessionMetrics = engagement?.sessionMetrics ?? {};
  const lastConsumerEvent = typeof sessionMetrics.lastConsumerEvent === 'string' ? sessionMetrics.lastConsumerEvent : 'none';
  const consumerActions = (engagement?.userActions ?? []).filter((action) => {
    if (!action || typeof action !== 'object') {
      return false;
    }

    const actionType = (action as Record<string, unknown>).type;
    return actionType === 'weather-log' || actionType === 'bill-log';
  });

  return (
    <Page title="Engagement">
      <Section title="Consumer markers">
        <Card>
          <p style={{ marginTop: 0, marginBottom: 8 }}>
            Last consumer event: <strong>{lastConsumerEvent}</strong>
          </p>
          <pre style={{ margin: 0 }}>{JSON.stringify(consumerActions, null, 2)}</pre>
        </Card>
      </Section>
      <Section title="Session metrics">
        <Card>
          <pre style={{ margin: 0 }}>{JSON.stringify(sessionMetrics, null, 2)}</pre>
        </Card>
      </Section>
      <Section title="Engagement chart">
        <Card>
          <EngagementChart count={engagement?.userActions.length ?? 0} />
        </Card>
      </Section>
    </Page>
  );
}
