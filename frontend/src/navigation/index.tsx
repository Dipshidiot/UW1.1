import React from 'react';
import { BrowserRouter } from 'react-router-dom';

import { AppNavigationContainer } from './NavigationContainer';

export function AppNavigation(): React.JSX.Element {
  return (
    <BrowserRouter>
      <AppNavigationContainer />
    </BrowserRouter>
  );
}
