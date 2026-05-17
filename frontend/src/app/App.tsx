import React from 'react';

import { AppNavigation } from '../navigation';
import { colors } from '../theme/colors';
import { useInitialDataLoad } from '../utils/hooks';

export function App(): React.JSX.Element {
  useInitialDataLoad();

  return (
    <div style={{ minHeight: '100vh', background: colors.background }}>
      <AppNavigation />
    </div>
  );
}
