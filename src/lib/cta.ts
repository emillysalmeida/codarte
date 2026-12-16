import { SITE_CONFIG } from '@/config/site';

export type ServiceInterest = 'web' | 'social' | 'ambos' | 'orientacao';

export const VALID_SERVICE_PARAMS: readonly ServiceInterest[] = [
  'web',
  'social',
  'ambos',
  'orientacao',
] as const;

export const ROUTES = {
  home: '/',
  web: '/desenvolvimento-web',
  social: '/social-media',
  about: '/sobre',
  contact: '/contato',
  privacy: '/privacidade',
} as const;

/**
 * Centralização obrigatória de CTAs (spec.md Seção 7).
 * Todo CTA de orçamento aponta diretamente para #formulario em um único clique,
 * sem páginas ou seções intermediárias.
 */
export const CTA_LINKS = {
  /** Solicitar orçamento (genérico — não seleciona serviço arbitrariamente) */
  budgetGeneric: '/contato#formulario',
  /** Quero meu site */
  budgetWeb: '/contato?servico=web#formulario',
  /** Quero melhorar minhas redes sociais */
  budgetSocial: '/contato?servico=social#formulario',
  /** Solicitar ambos os serviços */
  budgetBoth: '/contato?servico=ambos#formulario',
  /** Preciso de orientação inicial */
  budgetGuidance: '/contato?servico=orientacao#formulario',
  /** Conheça a Codarte */
  aboutCodarte: '/sobre',
  /** Conheça nossos serviços (âncora na Home) */
  homeServicesSection: '/#servicos',
  /** Páginas específicas de serviço */
  webPage: '/desenvolvimento-web',
  socialPage: '/social-media',
} as const;

export function buildBudgetLink(service?: ServiceInterest): string {
  if (!service) return CTA_LINKS.budgetGeneric;
  return `/contato?servico=${encodeURIComponent(service)}#formulario`;
}

export function parseServiceParam(
  raw: string | string[] | null | undefined,
): ServiceInterest | '' {
  const candidate = Array.isArray(raw) ? raw[0] : raw;
  if (!candidate) return '';
  const normalized = candidate.trim().toLowerCase();
  if ((VALID_SERVICE_PARAMS as readonly string[]).includes(normalized)) {
    return normalized as ServiceInterest;
  }
  return '';
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || SITE_CONFIG.contact.whatsappDefaultText;
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildDomainInquiryWhatsAppUrl(businessOrDomain: string): string {
  const clean = businessOrDomain.trim();
  const text = `Olá, Codarte! Gostaria de solicitar uma consulta assistida de domínio para: ${clean}`;
  return buildWhatsAppUrl(text);
}
