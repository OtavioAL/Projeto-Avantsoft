'use client';
import { ReactNode } from 'react';
import { AppProviders } from '../providers/AppProviders';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
