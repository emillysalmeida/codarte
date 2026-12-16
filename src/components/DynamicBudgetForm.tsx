'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FormEvent, useRef, useState } from 'react';
import {
  buildWhatsAppUrl,
  parseServiceParam,
  ROUTES,
  type ServiceInterest,
} from '@/lib/cta';
import {
  buildQuoteWhatsAppMessage,
  formatBrazilianPhoneDisplay,
  INITIAL_QUOTE_FORM_VALUES,
  isSocialSectionActive,
  isWebSectionActive,
  type QuoteFormErrors,
  type QuoteFormField,
  type QuoteFormValues,
  SERVICE_OPTIONS,
  SOCIAL_NETWORK_OPTIONS,
  type SocialNetworkOption,
  validateQuoteForm,
  WEB_SITE_TYPE_OPTIONS,
  type WebSiteType,
  type YesNoOption,
} from '@/lib/form';

interface DynamicBudgetFormProps {
  initialService?: ServiceInterest | '';
}

type CommonAndConditionalFields = Omit<QuoteFormValues, 'servico'>;

export function DynamicBudgetForm({
  initialService = '',
}: DynamicBudgetFormProps) {
  const searchParams = useSearchParams();
  const paramService = parseServiceParam(searchParams.get('servico'));

  const [baseValues, setBaseValues] = useState<CommonAndConditionalFields>(() => {
    const { servico: _ignored, ...rest } = INITIAL_QUOTE_FORM_VALUES;
    void _ignored;
    return rest;
  });
  const [manualOverride, setManualOverride] = useState<{
    forParam: ServiceInterest | '';
    service: ServiceInterest;
  } | null>(null);
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [preparedPayload, setPreparedPayload] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  const activeService: ServiceInterest | '' =
    manualOverride && manualOverride.forParam === paramService
      ? manualOverride.service
      : paramService || initialService;

  const values: QuoteFormValues = {
    ...baseValues,
    servico: activeService,
  };

  const updateFields = (patch: Partial<CommonAndConditionalFields>) => {
    setBaseValues((prev) => ({ ...prev, ...patch }));
  };

  const clearFieldError = (field: QuoteFormField) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleServiceChange = (nextService: ServiceInterest) => {
    setManualOverride({ forParam: paramService, service: nextService });
    clearFieldError('servico');
    setPreparedPayload(null);
  };

  const handleNetworkToggle = (network: SocialNetworkOption) => {
    setBaseValues((prev) => {
      const exists = prev.redesInteresse.includes(network);
      let nextNetworks: SocialNetworkOption[];

      if (exists) {
        nextNetworks = prev.redesInteresse.filter((item) => item !== network);
      } else if (network === 'Ainda não sei') {
        nextNetworks = ['Ainda não sei'];
      } else {
        nextNetworks = [
          ...prev.redesInteresse.filter((item) => item !== 'Ainda não sei'),
          network,
        ];
      }

      return {
        ...prev,
        redesInteresse: nextNetworks,
      };
    });
    clearFieldError('redesInteresse');
    setPreparedPayload(null);
  };

  const focusFirstError = (validationErrors: QuoteFormErrors) => {
    const fieldOrder: Array<{ field: QuoteFormField; selector: string }> = [
      { field: 'servico', selector: 'input[name="servico"]' },
      { field: 'nome', selector: '#quote-nome' },
      { field: 'whatsapp', selector: '#quote-whatsapp' },
      { field: 'tipoSite', selector: '#quote-tipo-site' },
      { field: 'possuiSite', selector: 'input[name="possuiSite"]' },
      { field: 'redesInteresse', selector: 'input[name="redesInteresse"]' },
      { field: 'possuiPerfis', selector: 'input[name="possuiPerfis"]' },
      { field: 'objetivo', selector: '#quote-objetivo' },
    ];

    for (const entry of fieldOrder) {
      if (validationErrors[entry.field]) {
        const element = formRef.current?.querySelector<HTMLElement>(
          entry.selector,
        );
        element?.focus();
        break;
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopied(false);

    const validationErrors = validateQuoteForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedPayload(null);
      focusFirstError(validationErrors);
      return;
    }

    setErrors({});
    const message = buildQuoteWhatsAppMessage(values);
    const whatsappUrl = buildWhatsAppUrl(message);
    setPreparedPayload({ message, whatsappUrl });

    const win = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (win) {
      win.opener = null;
    }
  };

  const handleCopyMessage = async () => {
    if (!preparedPayload) return;
    try {
      await navigator.clipboard.writeText(preparedPayload.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const showWebFields = isWebSectionActive(values.servico);
  const showSocialFields = isSocialSectionActive(values.servico);
  const errorCount = Object.keys(errors).length;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="formulario-titulo"
      className="rounded-xl border border-[rgba(248,250,255,0.16)] bg-[#0D1E3D]/85 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.38)] sm:p-8 lg:p-10"
    >
      <div className="border-b border-[rgba(248,250,255,0.1)] pb-5">
        <h2
          id="formulario-titulo"
          className="text-2xl leading-snug text-[#F8FAFF] sm:text-3xl"
        >
          Solicitar orçamento personalizado
        </h2>
        <p className="mt-1.5 text-sm text-[#C5D3EC]">
          Preencha os dados essenciais abaixo. Campos com{' '}
          <span className="text-[#6DE3F0]">*</span> são obrigatórios.
        </p>
      </div>

      {errorCount > 0 && (
        <div
          role="alert"
          className="mt-6 rounded-lg border border-[rgba(255,143,143,0.45)] bg-[rgba(255,112,112,0.1)] px-4 py-3 text-sm text-[#FFB4B4]"
        >
          Confira{' '}
          {errorCount === 1
            ? 'o campo destacado'
            : `os ${errorCount} campos destacados`}{' '}
          abaixo antes de continuar para o WhatsApp.
        </div>
      )}

      {/* 1. SELEÇÃO DE SERVIÇO */}
      <fieldset
        role="radiogroup"
        aria-invalid={Boolean(errors.servico)}
        aria-describedby={errors.servico ? 'error-servico' : undefined}
        className="mt-6"
      >
        <legend className="text-sm font-semibold text-[#F8FAFF]">
          Qual frente você deseja orçar? <span className="text-[#6DE3F0]">*</span>
        </legend>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {SERVICE_OPTIONS.map((option) => {
            const checked = values.servico === option.value;
            const activeBorder =
              option.accent === 'web'
                ? 'border-[#397BFF] bg-[rgba(57,123,255,0.15)]'
                : option.accent === 'social'
                  ? 'border-[#9C7CFF] bg-[rgba(156,124,255,0.16)]'
                  : 'border-[#55D9E8] bg-[rgba(85,217,232,0.13)]';

            return (
              <label
                key={option.value}
                className={`relative flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                  checked
                    ? activeBorder
                    : 'border-[rgba(248,250,255,0.16)] bg-[#060E20]/70 hover:border-[rgba(248,250,255,0.34)]'
                }`}
              >
                <input
                  type="radio"
                  name="servico"
                  value={option.value}
                  checked={checked}
                  onChange={() => handleServiceChange(option.value)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#55D9E8]"
                />
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-[#F8FAFF]">
                    {option.label}
                  </span>
                  <span className="mt-0.5 text-xs leading-snug text-[#98ADD4]">
                    {option.hint}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        {errors.servico && (
          <p
            id="error-servico"
            role="alert"
            className="mt-2 text-xs font-medium text-[#FF8F8F]"
          >
            {errors.servico}
          </p>
        )}
      </fieldset>

      {/* 2. DADOS COMUNS DE CONTATO */}
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-nome"
            className="block text-sm font-semibold text-[#F8FAFF]"
          >
            Seu nome <span className="text-[#6DE3F0]">*</span>
          </label>
          <input
            id="quote-nome"
            name="nome"
            type="text"
            autoComplete="name"
            value={values.nome}
            onChange={(e) => {
              updateFields({ nome: e.target.value });
              clearFieldError('nome');
            }}
            placeholder="Como podemos chamar você?"
            aria-required="true"
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? 'error-nome' : undefined}
            className="studio-input mt-2"
          />
          {errors.nome && (
            <p
              id="error-nome"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#FF8F8F]"
            >
              {errors.nome}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quote-empresa"
            className="block text-sm font-semibold text-[#F8FAFF]"
          >
            Empresa ou marca{' '}
            <span className="font-normal text-[#98ADD4]">(opcional)</span>
          </label>
          <input
            id="quote-empresa"
            name="empresa"
            type="text"
            autoComplete="organization"
            value={values.empresa}
            onChange={(e) => updateFields({ empresa: e.target.value })}
            placeholder="Nome do negócio ou projeto"
            className="studio-input mt-2"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="quote-whatsapp"
          className="block text-sm font-semibold text-[#F8FAFF]"
        >
          WhatsApp com DDD <span className="text-[#6DE3F0]">*</span>
        </label>
        <input
          id="quote-whatsapp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.whatsapp}
          onChange={(e) => {
            const formatted = formatBrazilianPhoneDisplay(e.target.value);
            updateFields({ whatsapp: formatted });
            clearFieldError('whatsapp');
          }}
          placeholder="(45) 99999-9999"
          aria-required="true"
          aria-invalid={Boolean(errors.whatsapp)}
          aria-describedby={
            errors.whatsapp ? 'error-whatsapp' : 'hint-whatsapp'
          }
          className="studio-input mt-2 sm:max-w-sm"
        />
        {errors.whatsapp ? (
          <p
            id="error-whatsapp"
            role="alert"
            className="mt-1.5 text-xs font-medium text-[#FF8F8F]"
          >
            {errors.whatsapp}
          </p>
        ) : (
          <p id="hint-whatsapp" className="mt-1.5 text-xs text-[#98ADD4]">
            Aceita celular ou fixo comercial com DDD (inclusive com +55).
          </p>
        )}
      </div>

      {/* 3. CAMPOS CONDICIONAIS — DESENVOLVIMENTO WEB */}
      {showWebFields && (
        <fieldset className="mt-7 rounded-lg border border-[rgba(57,123,255,0.32)] bg-[#08142C]/80 p-5">
          <legend className="px-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#85B5FF]">
            Detalhes de Desenvolvimento Web
          </legend>

          <div className="mt-2 grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="quote-tipo-site"
                className="block text-sm font-semibold text-[#F8FAFF]"
              >
                Tipo de site desejado <span className="text-[#6DE3F0]">*</span>
              </label>
              <select
                id="quote-tipo-site"
                name="tipoSite"
                value={values.tipoSite}
                onChange={(e) => {
                  updateFields({
                    tipoSite: e.target.value as WebSiteType | '',
                  });
                  clearFieldError('tipoSite');
                }}
                aria-required="true"
                aria-invalid={Boolean(errors.tipoSite)}
                aria-describedby={errors.tipoSite ? 'error-tipo-site' : undefined}
                className="studio-input mt-2"
              >
                <option value="">Selecione uma opção</option>
                {WEB_SITE_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.tipoSite && (
                <p
                  id="error-tipo-site"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-[#FF8F8F]"
                >
                  {errors.tipoSite}
                </p>
              )}
            </div>

            <div
              role="group"
              aria-labelledby="label-possui-site"
              aria-describedby={errors.possuiSite ? 'error-possui-site' : undefined}
            >
              <p
                id="label-possui-site"
                className="text-sm font-semibold text-[#F8FAFF]"
              >
                Já possui site publicado? <span className="text-[#6DE3F0]">*</span>
              </p>
              <div className="mt-2 flex gap-3">
                {(
                  [
                    { value: 'sim', label: 'Sim' },
                    { value: 'nao', label: 'Não' },
                  ] as const
                ).map((item) => (
                  <label
                    key={item.value}
                    className={`flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded border px-4 text-sm font-medium transition-colors ${
                      values.possuiSite === item.value
                        ? 'border-[#397BFF] bg-[rgba(57,123,255,0.18)] text-[#F8FAFF]'
                        : 'border-[rgba(248,250,255,0.18)] bg-[#060E20] text-[#C5D3EC] hover:border-[rgba(248,250,255,0.34)]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="possuiSite"
                      value={item.value}
                      checked={values.possuiSite === item.value}
                      onChange={() => {
                        updateFields({
                          possuiSite: item.value as YesNoOption,
                        });
                        clearFieldError('possuiSite');
                      }}
                      className="h-4 w-4 accent-[#397BFF]"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
              {errors.possuiSite && (
                <p
                  id="error-possui-site"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-[#FF8F8F]"
                >
                  {errors.possuiSite}
                </p>
              )}
            </div>
          </div>

          {values.possuiSite === 'sim' && (
            <div className="mt-5">
              <label
                htmlFor="quote-url-atual"
                className="block text-sm font-semibold text-[#F8FAFF]"
              >
                Endereço do site atual{' '}
                <span className="font-normal text-[#98ADD4]">(opcional)</span>
              </label>
              <input
                id="quote-url-atual"
                name="urlAtual"
                type="text"
                inputMode="url"
                value={values.urlAtual}
                onChange={(e) => updateFields({ urlAtual: e.target.value })}
                placeholder="Ex.: www.suaempresa.com.br"
                className="studio-input mt-2"
              />
            </div>
          )}
        </fieldset>
      )}

      {/* 4. CAMPOS CONDICIONAIS — GESTÃO DE REDES SOCIAIS */}
      {showSocialFields && (
        <fieldset className="mt-7 rounded-lg border border-[rgba(156,124,255,0.35)] bg-[#0B1430]/80 p-5">
          <legend className="px-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#CAB8FF]">
            Detalhes de Gestão de Redes Sociais
          </legend>

          <div
            role="group"
            aria-labelledby="label-redes-interesse"
            aria-describedby={
              errors.redesInteresse ? 'error-redes-interesse' : undefined
            }
            className="mt-2"
          >
            <p
              id="label-redes-interesse"
              className="text-sm font-semibold text-[#F8FAFF]"
            >
              Redes de interesse <span className="text-[#6DE3F0]">*</span>
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 sm:grid-cols-3">
              {SOCIAL_NETWORK_OPTIONS.map((network) => {
                const checked = values.redesInteresse.includes(network);
                return (
                  <label
                    key={network}
                    className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded border px-3 py-2 text-sm transition-colors ${
                      checked
                        ? 'border-[#9C7CFF] bg-[rgba(156,124,255,0.2)] text-[#F8FAFF]'
                        : 'border-[rgba(248,250,255,0.16)] bg-[#060E20] text-[#C5D3EC] hover:border-[rgba(248,250,255,0.34)]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="redesInteresse"
                      value={network}
                      checked={checked}
                      onChange={() => handleNetworkToggle(network)}
                      className="h-4 w-4 shrink-0 accent-[#9C7CFF]"
                    />
                    <span>{network}</span>
                  </label>
                );
              })}
            </div>
            {errors.redesInteresse && (
              <p
                id="error-redes-interesse"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[#FF8F8F]"
              >
                {errors.redesInteresse}
              </p>
            )}
          </div>

          <div
            role="group"
            aria-labelledby="label-possui-perfis"
            aria-describedby={
              errors.possuiPerfis ? 'error-possui-perfis' : undefined
            }
            className="mt-5"
          >
            <p
              id="label-possui-perfis"
              className="text-sm font-semibold text-[#F8FAFF]"
            >
              Já possui perfis comerciais criados?{' '}
              <span className="text-[#6DE3F0]">*</span>
            </p>
            <div className="mt-2 flex max-w-sm gap-3">
              {(
                [
                  { value: 'sim', label: 'Sim' },
                  { value: 'nao', label: 'Não' },
                ] as const
              ).map((item) => (
                <label
                  key={item.value}
                  className={`flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2.5 rounded border px-4 text-sm font-medium transition-colors ${
                    values.possuiPerfis === item.value
                      ? 'border-[#9C7CFF] bg-[rgba(156,124,255,0.2)] text-[#F8FAFF]'
                      : 'border-[rgba(248,250,255,0.18)] bg-[#060E20] text-[#C5D3EC] hover:border-[rgba(248,250,255,0.34)]'
                  }`}
                >
                  <input
                    type="radio"
                    name="possuiPerfis"
                    value={item.value}
                    checked={values.possuiPerfis === item.value}
                    onChange={() => {
                      updateFields({
                        possuiPerfis: item.value as YesNoOption,
                      });
                      clearFieldError('possuiPerfis');
                    }}
                    className="h-4 w-4 accent-[#9C7CFF]"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
            {errors.possuiPerfis && (
              <p
                id="error-possui-perfis"
                role="alert"
                className="mt-1.5 text-xs font-medium text-[#FF8F8F]"
              >
                {errors.possuiPerfis}
              </p>
            )}
          </div>

          {values.possuiPerfis === 'sim' && (
            <div className="mt-5">
              <label
                htmlFor="quote-perfil-atual"
                className="block text-sm font-semibold text-[#F8FAFF]"
              >
                @perfil ou link principal{' '}
                <span className="font-normal text-[#98ADD4]">(opcional)</span>
              </label>
              <input
                id="quote-perfil-atual"
                name="perfilAtual"
                type="text"
                value={values.perfilAtual}
                onChange={(e) => updateFields({ perfilAtual: e.target.value })}
                placeholder="Ex.: @suamarca"
                className="studio-input mt-2"
              />
            </div>
          )}
        </fieldset>
      )}

      {/* Nota acolhedora para Orientação */}
      {values.servico === 'orientacao' && (
        <div className="mt-6 rounded-lg border border-[rgba(85,217,232,0.28)] bg-[rgba(85,217,232,0.08)] px-4 py-3.5 text-sm text-[#C5D3EC]">
          Sem problema se você ainda não sabe qual serviço contratar primeiro.
          Descreva abaixo seu momento atual e indicaremos o caminho mais adequado.
        </div>
      )}

      {/* 5. OBJETIVO DO PROJETO */}
      <div className="mt-6">
        <label
          htmlFor="quote-objetivo"
          className="block text-sm font-semibold text-[#F8FAFF]"
        >
          Objetivo do projeto <span className="text-[#6DE3F0]">*</span>
        </label>
        <textarea
          id="quote-objetivo"
          name="objetivo"
          rows={4}
          value={values.objetivo}
          onChange={(e) => {
            updateFields({ objetivo: e.target.value });
            clearFieldError('objetivo');
          }}
          placeholder="Conte em poucas linhas o que seu negócio faz e o que você espera alcançar com o projeto."
          aria-required="true"
          aria-invalid={Boolean(errors.objetivo)}
          aria-describedby={errors.objetivo ? 'error-objetivo' : undefined}
          className="studio-input mt-2 min-h-28 resize-y"
        />
        {errors.objetivo && (
          <p
            id="error-objetivo"
            role="alert"
            className="mt-1.5 text-xs font-medium text-[#FF8F8F]"
          >
            {errors.objetivo}
          </p>
        )}
      </div>

      {/* AVISO PRÉ-ENVIO TRANSPARENTE + BOTÃO */}
      <div className="mt-7 rounded-lg border border-[rgba(248,250,255,0.1)] bg-[#060E20]/75 p-4 text-xs leading-relaxed text-[#C5D3EC]">
        <strong className="text-[#F8FAFF]">Como funciona o envio:</strong> ao
        clicar no botão abaixo, abriremos o WhatsApp oficial da Codarte com sua
        mensagem estruturada para você conferir e concluir o envio no aplicativo.
      </div>

      <div className="mt-5">
        <button
          type="submit"
          className="btn-studio btn-studio--primary w-full sm:w-auto sm:min-w-72"
        >
          Continuar para o WhatsApp com meu pedido
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* ESTADO PÓS-PREPARAÇÃO HONESTO (SEM ALEGAR RECEBIMENTO AUTOMÁTICO) */}
      {preparedPayload && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-lg border border-[rgba(85,217,232,0.4)] bg-[#07152E] p-5"
        >
          <p className="text-sm font-semibold text-[#6DE3F0]">
            Mensagem pronta para conclusão no WhatsApp
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#C5D3EC]">
            Para que sua solicitação chegue à equipe da Codarte, confirme e envie
            a mensagem aberta no aplicativo WhatsApp. Caso seu navegador tenha
            bloqueado a nova aba, utilize uma das opções abaixo:
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={preparedPayload.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-studio btn-studio--primary text-xs"
            >
              Abrir conversa no WhatsApp
              <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="btn-studio btn-studio--outline text-xs"
            >
              {copied ? 'Resumo copiado!' : 'Copiar resumo da mensagem'}
            </button>
          </div>
        </div>
      )}

      {/* INFORMAÇÃO DE PRIVACIDADE ADEQUADA AO FLUXO REAL */}
      <p className="mt-5 text-xs leading-relaxed text-[#98ADD4]">
        Privacidade: as informações preenchidas não são gravadas em banco de
        dados nem compartilhadas com rastreadores; servem unicamente para montar
        sua mensagem de atendimento. Consulte nossa{' '}
        <Link
          href={ROUTES.privacy}
          className="text-[#6DE3F0] underline hover:text-[#F8FAFF]"
        >
          Política de Privacidade
        </Link>
        .
      </p>
    </form>
  );
}
