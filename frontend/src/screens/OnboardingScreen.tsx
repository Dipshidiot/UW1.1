import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Page } from '../components/layout/Page';
import { Section } from '../components/layout/Section';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { savePreferences, submitOnboarding } from '../state/slices/user.slice';
import { useAppDispatch } from '../state/store';

export function OnboardingScreen(): React.JSX.Element {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState('');

  const handleContinue = async (): Promise<void> => {
    await dispatch(savePreferences({ displayName }));
    await dispatch(submitOnboarding());
    navigate('/pufflet');
  };

  return (
    <Page title="Onboarding">
      <Section title="Welcome to UtilitiesWatch">
        <Card>
          <p>Set one preference to begin.</p>
          <Input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Display name" />
          <div style={{ marginTop: 12 }}>
            <Button onClick={() => void handleContinue()}>Complete onboarding</Button>
          </div>
        </Card>
      </Section>
    </Page>
  );
}
