import type { Metadata, Viewport } from 'next';
import { Schibsted_Grotesk, Newsreader } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import { Navbar, FloatingUI, Footer } from '@/components/Chrome';
import { ScrollProgress } from '@/components/Motion';

const display = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap'
});

const serif = Newsreader({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'LUMA LAB - Laboratorio de piel en Barcelona',
  description:
    'Clinica estetica basada en datos: mapeo multiespectral gratuito, protocolos por objetivo y revision de resultados a los 90 dias.'
};

export const viewport: Viewport = {
  themeColor: '#F2F4F1',
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${display.variable} ${serif.variable}`}>
      <body className="font-display antialiased">
        <SmoothScroll />
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingUI />
      </body>
    </html>
  );
}
