import React from 'react';

import { colors } from '../../theme/colors';

export function Card({ children, className }: { children: React.ReactNode; className?: string }): React.JSX.Element {
  return (
    <div
      className={className}
      style={{
        background: colors.surface,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        padding: 14,
        boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
      }}
    >
      {children}
    </div>
  );
}
