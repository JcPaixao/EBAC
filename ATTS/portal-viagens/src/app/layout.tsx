import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Layout } from '@/components/Layout';
import './globals.css';

export const metadata: Metadata = {
  title: 'ViajaMais | Portal de Viagens',
  description:
    'Descubra destinos incríveis ao redor do mundo com o portal de viagens ViajaMais.',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
