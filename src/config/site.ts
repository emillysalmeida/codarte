export interface SocialChannel {
  id: string;
  label: string;
  href: string;
}

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://codarte.vercel.app';
export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

export const SITE_CONFIG = {
  name: 'Codarte',
  wordmark: 'codarte',
  signature: 'Design & Digital',
  slogan: 'Criatividade que conecta. Tecnologia que transforma.',
  shortDescription:
    'Unimos design, tecnologia e estratégia para desenvolver sites e gerenciar redes sociais que fortalecem a presença digital do seu negócio.',
  url: SITE_URL,
  locale: 'pt_BR',
  contact: {
    /** Número oficial confirmado na V1 (DDI 55 + DDD 45 + número), sem formatação */
    whatsappNumber: '5545920009200',
    whatsappDefaultText: 'Olá, Codarte! Quero conversar sobre um projeto.',
    email: 'codarte.dd@gmail.com',
  },
  /**
   * Redes sociais oficiais da Codarte.
   * Mantido vazio enquanto os perfis oficiais não forem publicados/confirmados,
   * evitando links quebrados ou placeholders públicos (conforme spec.md Seções 8 e 9).
   */
  socialLinks: [] as SocialChannel[],
  logos: {
    gradientOnDark: '/brand/degrade_claro.svg',
    gradientOnLight: '/brand/degrade_escuro.svg',
    monoWhite: '/brand/monocromatico_branco.svg',
    monoBlue: '/brand/monocromatico_azul.svg',
  },
} as const;
