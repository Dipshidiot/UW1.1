import React from 'react';

import { colors } from '../../theme/colors';

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>): React.JSX.Element {
  return (
    <input
      {...props}
      style={{
        width: '100%',
        border: `1px solid ${colors.border}`,
        borderRadius: 10,
        padding: '10px 12px',
        outline: 'none',
      }}
    />
  );
}
