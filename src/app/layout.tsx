import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'InvestZen — Investir avec clarté',
  description: 'Comprendre le PEA, les ETF et les bases de l’investissement, sans jargon inutile.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
