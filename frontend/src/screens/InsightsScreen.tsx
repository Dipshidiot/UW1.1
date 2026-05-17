import React from 'react';

import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Card } from '../components/ui/Card';
import { selectInsights } from '../state/slices/insights.slice';
import { useAppSelector } from '../state/store';

export function InsightsScreen(): React.JSX.Element {
  const insights = useAppSelector(selectInsights);
  const consumerInsights = (insights?.computedInsights ?? []).filter((item) => {
    if (!item || typeof item !== 'object') {
      return false;
    }

    const summary = (item as Record<string, unknown>).summary;
    return typeof summary === 'string' && summary.includes('Consumer event observed');
  });

  return (
    <Page title="Insights">
      <Section title="Consumer-originated insights">
        <Card>
          <pre style={{ margin: 0 }}>{JSON.stringify(consumerInsights, null, 2)}</pre>
        </Card>
      </Section>
      <Section title="Recommendations">
        <Card>
          <pre style={{ margin: 0 }}>{JSON.stringify(insights?.recommendations ?? [], null, 2)}</pre>
        </Card>
      </Section>
      <Section title="Trends and summaries">
        <Card>
          <pre style={{ margin: 0 }}>{JSON.stringify(insights?.trendSummaries ?? [], null, 2)}</pre>
        </Card>
      </Section>
    </Page>
  );
}
