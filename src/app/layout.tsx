import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Syne } from 'next/font/google';
import './globals.css';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SITE_CONFIG } from '@/config/site';

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-syne',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

export const viewport: Viewport = {
  themeColor: '#09152D',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.signature} | ${SITE_CONFIG.slogan}`,
    template: `%s | ${SITE_CONFIG.name} — ${SITE_CONFIG.signature}`,
  },
  description: SITE_CONFIG.shortDescription,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    siteName: `${SITE_CONFIG.name} — ${SITE_CONFIG.signature}`,
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.slogan}`,
    description: SITE_CONFIG.shortDescription,
    url: SITE_CONFIG.url,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} | ${SITE_CONFIG.slogan}`,
    description: SITE_CONFIG.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_CONFIG.name,
    alternateName: `${SITE_CONFIG.name} — ${SITE_CONFIG.signature}`,
    slogan: SITE_CONFIG.slogan,
    description: SITE_CONFIG.shortDescription,
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.contact.email,
    areaServed: 'BR',
    knowsAbout: [
      'Desenvolvimento de sites institucionais',
      'Landing pages',
      'Catálogos digitais',
      'Portfólios profissionais',
      'Modernização e manutenção de sites',
      'Gestão de redes sociais',
      'Planejamento de conteúdo e calendário editorial',
    ],
  };

  return (
    <html
      lang="pt-BR"
      className={`${syne.variable} ${spaceGrotesk.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#09152D] text-[#F8FAFF]">
        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo principal
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <Header />

        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>

        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
