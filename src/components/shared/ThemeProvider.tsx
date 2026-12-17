'use strict';
'use client';

import React, { createContext, useContext } from 'react';

interface ThemeContextProps {
  theme: 'light';
}

const ThemeContext = createContext<ThemeContextProps>({ theme: 'light' });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeContext.Provider value={{ theme: 'light' }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
