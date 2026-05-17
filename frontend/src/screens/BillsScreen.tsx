import React, { useMemo, useState } from 'react';

import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { fetchAnomaly } from '../state/slices/anomaly.slice';
import { postBillLogWithRewards, selectBills, selectPointsEarned } from '../state/slices/bills.slice';
import { fetchEngagement } from '../state/slices/engagement.slice';
import { fetchInsights } from '../state/slices/insights.slice';
import { fetchPuffletHome } from '../state/slices/pufflet.slice';
import { fetchUsage } from '../state/slices/usage.slice';
import { useAppDispatch, useAppSelector } from '../state/store';

const BILL_OPTIONS = ['electricity', 'water', 'gas', 'internet', 'waste', 'other'] as const;

export function BillsScreen(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const bills = useAppSelector(selectBills);
  const pointsEarned = useAppSelector(selectPointsEarned);

  const [billType, setBillType] = useState<(typeof BILL_OPTIONS)[number]>('electricity');
  const [amount, setAmount] = useState('');

  const handleSubmit = async (): Promise<void> => {
    // Use enhanced thunk with rewards
    await dispatch(
      postBillLogWithRewards({
        billType,
        amount: amount.length > 0 ? Number(amount) : undefined,
      }),
    );
    
    // Refresh pufflet and analytics
    await dispatch(fetchPuffletHome());
    await dispatch(fetchUsage());
    await dispatch(fetchAnomaly());
    await dispatch(fetchEngagement());
    await dispatch(fetchInsights());
  };

  const recentCount = useMemo(() => bills?.billHistory.length ?? 0, [bills?.billHistory.length]);

  return (
    <Page title="Bills Log">
      <Section title="Log a bill">
        <Card>
          <label style={{ display: 'block', marginBottom: 8 }}>
            Bill Type
            <select
              value={billType}
              onChange={(event) => setBillType(event.target.value as (typeof BILL_OPTIONS)[number])}
              style={{ width: '100%', padding: 10, borderRadius: 8, marginTop: 4 }}
            >
              {BILL_OPTIONS.map((option) => (
                <option value={option} key={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label style={{ display: 'block', marginBottom: 8 }}>
            Amount (optional)
            <Input value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="e.g. 96.25" />
          </label>
          <Button onClick={() => void handleSubmit()}>Log bill</Button>
        </Card>
      </Section>
      <Section title={`History (${recentCount})`}>
        <Card>
          <pre style={{ margin: 0 }}>{JSON.stringify(bills?.billHistory ?? [], null, 2)}</pre>
        </Card>
      </Section>
    </Page>
  );
}
