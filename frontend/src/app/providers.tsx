import React from 'react';
import { Provider } from 'react-redux';

import { store } from '../state/store';
import { ThemeProvider } from '../theme';

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  public override render(): React.ReactNode {
    if (this.state.hasError) {
      return <div style={{ padding: 20 }}>Something went wrong.</div>;
    }

    return this.props.children;
  }
}

export function AppProviders({ children }: { children: React.ReactNode }): React.JSX.Element {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <ErrorBoundary>{children}</ErrorBoundary>
      </ThemeProvider>
    </Provider>
  );
}
