import React from 'react';

import { AnomalyChart } from '../components/charts/AnomalyChart';
import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Card } from '../components/ui/Card';
import { selectAnomaly } from '../state/slices/anomaly.slice';
import { useAppSelector } from '../state/store';

export function AnomalyScreen(): React.JSX.Element {
  const anomaly = useAppSelector(selectAnomaly);
  const hasConsumerAnomalySignal = (anomaly?.flags ?? []).includes('stormy-weather');

  return (
    <Page title="Anomaly">
      <Section title="Consumer Signals">
        <Card>
          <p style={{ marginTop: 0, marginBottom: 8 }}>
            Stormy weather anomaly marker: <strong>{hasConsumerAnomalySignal ? 'present' : 'not present'}</strong>
          </p>
          <pre style={{ margin: 0 }}>{JSON.stringify(anomaly?.detectionMetadata ?? {}, null, 2)}</pre>
        </Card>
      </Section>
      <Section title="Anomaly chart">
        <Card>
          <AnomalyChart flags={anomaly?.flags ?? []} />
        </Card>
      </Section>
      <Section title="Flags">
        <Card>
          <pre style={{ margin: 0 }}>{JSON.stringify(anomaly?.flags ?? [], null, 2)}</pre>
        </Card>
      </Section>
    </Page>
  );
}
