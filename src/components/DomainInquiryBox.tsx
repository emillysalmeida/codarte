'use client';

import { FormEvent, useState } from 'react';
import { buildDomainInquiryWhatsAppUrl } from '@/lib/cta';

/**
 * Solicitação assistida de consulta de domínio (spec.md Seção 6).
 * Nunca simula verificação automática de disponibilidade: encaminha o pedido
 * ao WhatsApp oficial da Codarte para análise humana e orientação de registro.
 */
export function DomainInquiryBox() {
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const clean = query.trim();

    if (clean.length < 2) {
      setError('Digite o nome da sua empresa ou ideia de endereço para solicitar a consulta.');
      setSubmittedUrl('');
      return;
    }

    setError('');
    const waUrl = buildDomainInquiryWhatsAppUrl(clean);
    setSubmittedUrl(waUrl);

    const win = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (win) {
      win.opener = null;
    }
  };

  return (
    <div className="rounded-xl border border-[rgba(57,123,255,0.28)] bg-[#0D1E3D]/90 p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <p className="editorial-kicker editorial-kicker--web">
            Orientação de endereço web
          </p>
          <h3 className="mt-3 text-2xl leading-snug sm:text-3xl">
            Ainda não tem domínio registrado? Solicite uma consulta assistida.
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#C5D3EC] sm:text-base">
            Informe o nome do seu negócio ou a ideia de endereço que você imagina.
            Nossa equipe verifica as extensões disponíveis e orienta o registro em
            seu próprio nome, com total transparência.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-6"
        >
          <label
            htmlFor="domain-inquiry-input"
            className="block text-sm font-medium text-[#F8FAFF]"
          >
            Nome da marca ou ideia de domínio
          </label>
          <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
            <input
              id="domain-inquiry-input"
              name="dominio"
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (error) setError('');
              }}
              placeholder="Ex.: atelieaurora ou nome da sua empresa"
              aria-invalid={Boolean(error)}
              aria-describedby={
                error ? 'domain-inquiry-error' : 'domain-inquiry-note'
              }
              className="studio-input flex-1"
            />
            <button
              type="submit"
              className="btn-studio btn-studio--web shrink-0"
            >
              Solicitar consulta
              <span aria-hidden="true">→</span>
            </button>
          </div>

          {error ? (
            <p
              id="domain-inquiry-error"
              role="alert"
              className="mt-2.5 text-xs font-medium text-[#FF8F8F]"
            >
              {error}
            </p>
          ) : (
            <p
              id="domain-inquiry-note"
              className="mt-2.5 text-xs text-[#98ADD4]"
            >
              Esta solicitação não é uma consulta automática: abriremos o WhatsApp
              da Codarte com seu pedido preenchido para retornarmos com opções reais.
            </p>
          )}

          {submittedUrl && (
            <p role="status" className="mt-2.5 text-xs text-[#6DE3F0]">
              Abrimos o WhatsApp com sua solicitação pronta para envio.{' '}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#F8FAFF]"
              >
                Clique aqui caso a nova aba não tenha aberto
              </a>
              .
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
