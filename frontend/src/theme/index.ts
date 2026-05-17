import React from 'react';

import { colors } from './colors';
import { typography } from './typography';

export const theme = {
  colors,
  typography,
};

export type Theme = typeof theme;

export const ThemeContext = React.createContext<Theme>(theme);

export function ThemeProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  return React.createElement(ThemeContext.Provider, { value: theme }, children);
}
