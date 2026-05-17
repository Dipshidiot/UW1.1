import React from 'react';

import { colors } from '../../theme/colors';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export function Button({ children, loading, style, ...props }: ButtonProps): React.JSX.Element {
  return (
    <button
      {...props}
      style={{
        border: 'none',
        borderRadius: 10,
        padding: '10px 14px',
        background: colors.primary,
        color: '#fff',
        cursor: 'pointer',
        opacity: loading ? 0.7 : 1,
        ...style,
      }}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
}
