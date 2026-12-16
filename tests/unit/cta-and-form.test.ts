import { describe, expect, it } from 'vitest';
import { SITE_CONFIG } from '@/config/site';
import {
  buildBudgetLink,
  buildDomainInquiryWhatsAppUrl,
  buildWhatsAppUrl,
  CTA_LINKS,
  parseServiceParam,
} from '@/lib/cta';
import {
  buildQuoteWhatsAppMessage,
  INITIAL_QUOTE_FORM_VALUES,
  isValidBrazilianPhone,
  normalizeBrazilianPhoneDigits,
  type QuoteFormValues,
  validateQuoteForm,
} from '@/lib/form';

describe('Centralização de CTAs e parâmetros de serviço', () => {
  it('mapeia todos os CTAs críticos diretamente para #formulario', () => {
    expect(CTA_LINKS.budgetGeneric).toBe('/contato#formulario');
    expect(CTA_LINKS.budgetWeb).toBe('/contato?servico=web#formulario');
    expect(CTA_LINKS.budgetSocial).toBe('/contato?servico=social#formulario');
    expect(CTA_LINKS.budgetBoth).toBe('/contato?servico=ambos#formulario');
    expect(CTA_LINKS.aboutCodarte).toBe('/sobre');
  });

  it('valida parâmetros de serviço sem pré-selecionar arbitrariamente valores inválidos', () => {
    expect(parseServiceParam('web')).toBe('web');
    expect(parseServiceParam('SOCIAL')).toBe('social');
    expect(parseServiceParam('ambos')).toBe('ambos');
    expect(parseServiceParam('orientacao')).toBe('orientacao');
    expect(parseServiceParam('')).toBe('');
    expect(parseServiceParam(null)).toBe('');
    expect(parseServiceParam('invalido')).toBe('');
    expect(buildBudgetLink()).toBe('/contato#formulario');
    expect(buildBudgetLink('web')).toBe('/contato?servico=web#formulario');
  });

  it('gera URLs codificadas para o WhatsApp oficial verificado', () => {
    const url = buildWhatsAppUrl('Olá, Codarte!');
    expect(url).toContain(`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=`);
    expect(decodeURIComponent(url.split('text=')[1])).toBe('Olá, Codarte!');

    const domainUrl = buildDomainInquiryWhatsAppUrl('minhamarca');
    expect(decodeURIComponent(domainUrl)).toContain('consulta assistida de domínio');
    expect(decodeURIComponent(domainUrl)).toContain('minhamarca');
  });
});

describe('Validação de telefone brasileiro com DDD', () => {
  it('aceita formatos válidos de celular e fixo comercial com ou sem +55', () => {
    expect(isValidBrazilianPhone('(45) 99999-1234')).toBe(true);
    expect(isValidBrazilianPhone('45988776655')).toBe(true);
    expect(isValidBrazilianPhone('+55 (11) 98765-4321')).toBe(true);
    expect(isValidBrazilianPhone('(41) 3322-4455')).toBe(true);
    expect(normalizeBrazilianPhoneDigits('+55 45 99123-4567')).toBe('45991234567');
  });

  it('rejeita telefones sem DDD, com DDD inválido ou zerados', () => {
    expect(isValidBrazilianPhone('99999-1234')).toBe(false);
    expect(isValidBrazilianPhone('(00) 99999-1234')).toBe(false);
    expect(isValidBrazilianPhone('(10) 99999-1234')).toBe(false);
    expect(isValidBrazilianPhone('(45) 00000-0000')).toBe(false);
  });
});

describe('Formulário dinâmico condicional e mensagem do WhatsApp', () => {
  const baseValidCommon: QuoteFormValues = {
    ...INITIAL_QUOTE_FORM_VALUES,
    nome: 'Marina Costa',
    empresa: 'Ateliê Horizonte',
    whatsapp: '(45) 99123-4567',
    objetivo: 'Apresentar nossos serviços com clareza e facilitar pedidos.',
  };

  it('exige seleção de serviço quando nenhum CTA específico pré-selecionou', () => {
    const errors = validateQuoteForm(baseValidCommon);
    expect(errors.servico).toBeDefined();
  });

  it('valida apenas campos comuns quando serviço é orientacao', () => {
    const values: QuoteFormValues = {
      ...baseValidCommon,
      servico: 'orientacao',
    };
    expect(validateQuoteForm(values)).toEqual({});
  });

  it('exige campos condicionais de Web e Social quando serviço é ambos', () => {
    const incompleteBoth: QuoteFormValues = {
      ...baseValidCommon,
      servico: 'ambos',
    };
    const errors = validateQuoteForm(incompleteBoth);
    expect(errors.tipoSite).toBeDefined();
    expect(errors.possuiSite).toBeDefined();
    expect(errors.redesInteresse).toBeDefined();
    expect(errors.possuiPerfis).toBeDefined();
  });

  it('omite estritamente dados de campos ocultos quando o usuário troca de serviço', () => {
    const switchedToSocial: QuoteFormValues = {
      ...baseValidCommon,
      servico: 'social',
      // Dados preenchidos antes em Web que agora ficaram ocultos:
      tipoSite: 'landing-page',
      possuiSite: 'sim',
      urlAtual: 'https://site-antigo-oculto.exemplo',
      // Dados ativos de Social:
      redesInteresse: ['Instagram', 'LinkedIn'],
      possuiPerfis: 'nao',
      // Perfil digitado antes de marcar "Não", também deve ser omitido:
      perfilAtual: '@perfil_oculto',
    };

    expect(validateQuoteForm(switchedToSocial)).toEqual({});
    const msg = buildQuoteWhatsAppMessage(switchedToSocial);

    expect(msg).toContain('Gestão de Redes Sociais');
    expect(msg).toContain('Marina Costa');
    expect(msg).toContain('Ateliê Horizonte');
    expect(msg).toContain('Instagram, LinkedIn');
    expect(msg).not.toContain('Landing page');
    expect(msg).not.toContain('site-antigo-oculto');
    expect(msg).not.toContain('@perfil_oculto');
  });
});
