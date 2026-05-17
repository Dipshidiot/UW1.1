import React from 'react';

export function Section({ title, children }: { title: string; children: React.ReactNode }): React.JSX.Element {
  return (
    <section style={{ marginBottom: 20 }}>
      <h2 style={{ marginBottom: 8, fontSize: '1.05rem' }}>{title}</h2>
      {children}
    </section>
  );
}
