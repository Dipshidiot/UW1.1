import React, { useState } from 'react';

import { UsageChart } from '../components/charts/UsageChart';
import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { postUsageLog, selectUsage } from '../state/slices/usage.slice';
import { useAppDispatch, useAppSelector } from '../state/store';

export function UsageScreen(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const usage = useAppSelector(selectUsage);
  const [value, setValue] = useState('0');

  const handleLog = async (): Promise<void> => {
    await dispatch(postUsageLog({ value: Number(value), source: 'frontend', unit: 'kwh' }));
  };

  return (
    <Page title="Usage">
      <Section title="Log usage">
        <Card>
          <Input value={value} onChange={(event) => setValue(event.target.value)} />
          <div style={{ marginTop: 10 }}>
            <Button onClick={() => void handleLog()}>Log usage</Button>
          </div>
        </Card>
      </Section>
      <Section title="Usage chart">
        <Card>
          <UsageChart timestamps={usage?.timestamps ?? []} />
        </Card>
      </Section>
    </Page>
  );
}
