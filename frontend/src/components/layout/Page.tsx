import React from 'react';

import { colors } from '../../theme/colors';

export function Page({ title, children }: { title: string; children: React.ReactNode }): React.JSX.Element {
  return (
    <main style={{ maxWidth: 980, margin: '0 auto', padding: 20, color: colors.text }}>
      <h1 style={{ marginBottom: 16 }}>{title}</h1>
      {children}
    </main>
  );
}
