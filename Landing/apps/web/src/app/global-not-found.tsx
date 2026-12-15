import { montserrat } from '@/views/font';
import type { Metadata } from 'next';
import { ButtonLink } from '@fic/ui';
import { ArrowRight } from 'lucide-react';
import { FloatingContact } from '@/views/layout';
import './globals.css';

export const metadata: Metadata = {
  title: 'Página no encontrada | Intercultural Connections',
  icons: [{ url: '/images/brand/fic-favicon.png', type: 'image/png', sizes: '64x64' }],
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={montserrat.variable}>
      <body>
        <main className="error-page wrap">
          <p className="eyebrow">404</p>
          <h1>Página no encontrada</h1>
          <p lang="en">Page not found.</p>
          <div className="hero-actions flex flex-wrap">
            <ButtonLink href="/">Volver al inicio <ArrowRight size={18} aria-hidden="true" /></ButtonLink>
            <ButtonLink href="/en/" lang="en" variant="outline">Back to home <ArrowRight size={18} aria-hidden="true" /></ButtonLink>
          </div>
        </main>
        <FloatingContact locale="es" />
      </body>
    </html>
  );
}
