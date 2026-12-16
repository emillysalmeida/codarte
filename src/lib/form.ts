import { ServiceInterest } from '@/lib/cta';

export type WebSiteType =
  | 'institucional'
  | 'landing-page'
  | 'catalogo'
  | 'portfolio-profissional'
  | 'modernizacao'
  | 'manutencao'
  | 'ainda-nao-sei';

export type SocialNetworkOption =
  | 'Instagram'
  | 'Facebook'
  | 'LinkedIn'
  | 'TikTok'
  | 'Outras'
  | 'Ainda não sei';

export type YesNoOption = 'sim' | 'nao';

export interface QuoteFormValues {
  servico: ServiceInterest | '';
  nome: string;
  empresa: string;
  whatsapp: string;
  objetivo: string;
  // Campos condicionais — Desenvolvimento Web
  tipoSite: WebSiteType | '';
  possuiSite: YesNoOption | '';
  urlAtual: string;
  // Campos condicionais — Social Media
  redesInteresse: SocialNetworkOption[];
  possuiPerfis: YesNoOption | '';
  perfilAtual: string;
}

export type QuoteFormField = keyof QuoteFormValues;
export type QuoteFormErrors = Partial<Record<QuoteFormField, string>>;

export const SERVICE_OPTIONS: ReadonlyArray<{
  value: ServiceInterest;
  label: string;
  hint: string;
  accent: 'web' | 'social' | 'both' | 'guidance';
}> = [
  {
    value: 'web',
    label: 'Desenvolvimento Web',
    hint: 'Sites, landing pages, catálogos, portfólios e manutenção',
    accent: 'web',
  },
  {
    value: 'social',
    label: 'Gestão de Redes Sociais',
    hint: 'Planejamento, peças, calendário e posicionamento',
    accent: 'social',
  },
  {
    value: 'ambos',
    label: 'Ambos os serviços',
    hint: 'Site e redes sociais trabalhando de forma integrada',
    accent: 'both',
  },
  {
    value: 'orientacao',
    label: 'Ainda não sei / preciso de orientação',
    hint: 'Conte seu momento e ajudamos a definir o melhor caminho',
    accent: 'guidance',
  },
];

export const WEB_SITE_TYPE_OPTIONS: ReadonlyArray<{ value: WebSiteType; label: string }> = [
  { value: 'institucional', label: 'Site institucional' },
  { value: 'landing-page', label: 'Landing page' },
  { value: 'catalogo', label: 'Catálogo digital' },
  { value: 'portfolio-profissional', label: 'Portfólio profissional' },
  { value: 'modernizacao', label: 'Modernização de site existente' },
  { value: 'manutencao', label: 'Manutenção e ajustes' },
  { value: 'ainda-nao-sei', label: 'Ainda não sei' },
];

export const SOCIAL_NETWORK_OPTIONS: readonly SocialNetworkOption[] = [
  'Instagram',
  'Facebook',
  'LinkedIn',
  'TikTok',
  'Outras',
  'Ainda não sei',
] as const;

export const INITIAL_QUOTE_FORM_VALUES: QuoteFormValues = {
  servico: '',
  nome: '',
  empresa: '',
  whatsapp: '',
  objetivo: '',
  tipoSite: '',
  possuiSite: '',
  urlAtual: '',
  redesInteresse: [],
  possuiPerfis: '',
  perfilAtual: '',
};

export function isWebSectionActive(servico: ServiceInterest | ''): boolean {
  return servico === 'web' || servico === 'ambos';
}

export function isSocialSectionActive(servico: ServiceInterest | ''): boolean {
  return servico === 'social' || servico === 'ambos';
}

/**
 * Extrai e normaliza dígitos de um telefone brasileiro com DDD,
 * aceitando formatos com ou sem +55, parênteses, espaços e hífen.
 */
export function normalizeBrazilianPhoneDigits(raw: string): string {
  let digits = raw.replace(/\D/g, '');

  if (digits.startsWith('0055') && digits.length >= 14) {
    digits = digits.slice(4);
  } else if (digits.startsWith('55') && (digits.length === 12 || digits.length === 13)) {
    digits = digits.slice(2);
  }

  if (digits.startsWith('0') && (digits.length === 11 || digits.length === 12)) {
    digits = digits.slice(1);
  }

  return digits;
}

export function isValidBrazilianPhone(raw: string): boolean {
  const digits = normalizeBrazilianPhoneDigits(raw);
  if (digits.length !== 10 && digits.length !== 11) {
    return false;
  }

  const ddd = Number(digits.slice(0, 2));
  if (Number.isNaN(ddd) || ddd < 11 || ddd > 99 || digits[0] === '0' || digits[1] === '0') {
    return false;
  }

  const subscriber = digits.slice(2);
  if (/^0+$/.test(subscriber)) {
    return false;
  }

  return true;
}

export function formatBrazilianPhoneDisplay(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('+')) {
    return raw;
  }

  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (!values.servico) {
    errors.servico = 'Selecione o serviço de interesse para personalizar seu atendimento.';
  }

  if (!values.nome.trim() || values.nome.trim().length < 2) {
    errors.nome = 'Informe seu nome para sabermos como chamar você.';
  }

  if (!values.whatsapp.trim()) {
    errors.whatsapp = 'Informe seu WhatsApp com DDD para retornarmos o contato.';
  } else if (!isValidBrazilianPhone(values.whatsapp)) {
    errors.whatsapp = 'Informe um telefone válido com DDD. Ex.: (45) 99999-9999.';
  }

  if (!values.objetivo.trim() || values.objetivo.trim().length < 8) {
    errors.objetivo = 'Conte brevemente o objetivo do projeto (pelo menos algumas palavras).';
  }

  if (isWebSectionActive(values.servico)) {
    if (!values.tipoSite) {
      errors.tipoSite = 'Selecione o tipo de solução web desejada.';
    }
    if (!values.possuiSite) {
      errors.possuiSite = 'Informe se o negócio já possui um site publicado.';
    }
  }

  if (isSocialSectionActive(values.servico)) {
    if (!values.redesInteresse || values.redesInteresse.length === 0) {
      errors.redesInteresse = 'Marque ao menos uma rede de interesse (ou "Ainda não sei").';
    }
    if (!values.possuiPerfis) {
      errors.possuiPerfis = 'Informe se já possui perfis comerciais nas redes.';
    }
  }

  return errors;
}

function getServiceLabel(servico: ServiceInterest | ''): string {
  const match = SERVICE_OPTIONS.find((opt) => opt.value === servico);
  return match ? match.label : 'Não informado';
}

function getWebTypeLabel(tipo: WebSiteType | ''): string {
  const match = WEB_SITE_TYPE_OPTIONS.find((opt) => opt.value === tipo);
  return match ? match.label : 'Não informado';
}

/**
 * Monta a mensagem estruturada para envio via WhatsApp oficial.
 * Omite estritamente campos ocultos/inaplicáveis à opção selecionada.
 */
export function buildQuoteWhatsAppMessage(values: QuoteFormValues): string {
  const lines: string[] = [
    'Olá, Codarte! Gostaria de solicitar um orçamento.',
    '',
    '*Dados principais*',
    `• Serviço: ${getServiceLabel(values.servico)}`,
    `• Nome: ${values.nome.trim()}`,
  ];

  if (values.empresa.trim()) {
    lines.push(`• Empresa/marca: ${values.empresa.trim()}`);
  }

  const normalizedDigits = normalizeBrazilianPhoneDigits(values.whatsapp);
  const formattedPhone =
    normalizedDigits.length === 11
      ? `(${normalizedDigits.slice(0, 2)}) ${normalizedDigits.slice(2, 7)}-${normalizedDigits.slice(7)}`
      : normalizedDigits.length === 10
        ? `(${normalizedDigits.slice(0, 2)}) ${normalizedDigits.slice(2, 6)}-${normalizedDigits.slice(6)}`
        : values.whatsapp.trim();

  lines.push(`• WhatsApp: ${formattedPhone}`);

  if (isWebSectionActive(values.servico)) {
    lines.push('', '*Detalhes — Desenvolvimento Web*');
    lines.push(`• Tipo de site: ${getWebTypeLabel(values.tipoSite)}`);
    lines.push(`• Já possui site?: ${values.possuiSite === 'sim' ? 'Sim' : 'Não'}`);
    if (values.possuiSite === 'sim' && values.urlAtual.trim()) {
      lines.push(`• Site atual: ${values.urlAtual.trim()}`);
    }
  }

  if (isSocialSectionActive(values.servico)) {
    lines.push('', '*Detalhes — Gestão de Redes Sociais*');
    lines.push(`• Redes de interesse: ${values.redesInteresse.join(', ')}`);
    lines.push(
      `• Já possui perfis comerciais?: ${values.possuiPerfis === 'sim' ? 'Sim' : 'Não'}`,
    );
    if (values.possuiPerfis === 'sim' && values.perfilAtual.trim()) {
      lines.push(`• Perfil atual: ${values.perfilAtual.trim()}`);
    }
  }

  lines.push('', '*Objetivo do projeto*', values.objetivo.trim());

  return lines.join('\n');
}
