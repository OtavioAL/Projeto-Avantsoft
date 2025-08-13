'use client';

import React, { ReactNode } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import theme from '../theme/theme';
import { queryClient } from '../lib/queryClient';
import { AuthProvider } from '@/context/AuthContext';
import { ToastContainer } from 'react-toastify';

type Props = { children: ReactNode };
type Provider = (props: Props) => React.JSX.Element;

export const composeProviders = (...providers: Provider[]) =>
  providers.reduceRight(
    (AccumulatedProviders, CurrentProvider, index) => {
      const Wrapper = ({ children }: Props) => (
        <CurrentProvider>
          <AccumulatedProviders>{children}</AccumulatedProviders>
        </CurrentProvider>
      );
      Wrapper.displayName = `ComposedProvider_${index}`;
      return Wrapper;
    },
    ({ children }: Props) => <>{children}</>
  );

const QueryProvider = ({ children }: Props) => (
  <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
);

const MuiThemeProvider = ({ children }: Props) => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    {children}
  </ThemeProvider>
);

const ToastProvider = ({ children }: Props) => (
  <>
    <ToastContainer
      position="top-center"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="dark"
    />
    {children}
  </>
);

export const AppProviders = composeProviders(
  QueryProvider,
  MuiThemeProvider,
  AuthProvider,
  ToastProvider
);
