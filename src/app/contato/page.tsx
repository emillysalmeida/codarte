import type { Metadata } from 'next';
import { Suspense } from 'react';
import { DynamicBudgetForm } from '@/components/DynamicBudgetForm';
import { SITE_CONFIG } from '@/config/site';
import { buildWhatsAppUrl, ROUTES } from '@/lib/cta';

export const metadata: Metadata = {
  title: 'Contato e Orçamento',
  description:
    'Solicite seu orçamento de Desenvolvimento Web ou Gestão de Redes Sociais diretamente pelo formulário dinâmico ou fale pelos canais oficiais da Codarte.',
  alternates: {
    canonical: ROUTES.contact,
  },
  openGraph: {
    title: 'Contato e Orçamento | Codarte — Design & Digital',
    description:
      'Formulário direto de orçamento para sites, landing pages e gestão de redes sociais.',
    url: ROUTES.contact,
  },
};

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section className="studio-grid-bg py-10 sm:py-14 lg:py-16">
      <div className="studio-container">
        {/* Cabeçalho enxuto para manter o formulário imediatamente visível acima da dobra */}
        <div className="max-w-3xl">
          <p className="editorial-kicker">Contato &amp; Orçamento</p>
          <h1 className="mt-2.5 text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]">
            Conte o que o seu negócio precisa construir ou fortalecer.
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-[#C5D3EC]">
            Selecione a área de interesse para personalizar os campos e encaminhe
            seu resumo diretamente para o atendimento oficial da Codarte.
          </p>
        </div>

        {/* Âncora direta #formulario exigida por todos os CTAs (spec.md Seção 7) */}
        <div
          id="formulario"
          className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-8">
            <Suspense
              fallback={
                <div className="rounded-xl border border-[rgba(248,250,255,0.14)] bg-[#0D1E3D]/75 p-8 text-sm text-[#C5D3EC]">
                  Carregando formulário de orçamento...
                </div>
              }
            >
              <DynamicBudgetForm />
            </Suspense>
          </div>

          {/* Barra lateral: Canais Oficiais Verificados e Explicação do Atendimento */}
          <aside
            aria-label="Canais oficiais e etapas do atendimento"
            className="space-y-6 lg:col-span-4"
          >
            <div className="rounded-xl border border-[rgba(248,250,255,0.14)] bg-[#0B1936] p-6">
              <h2 className="text-xl text-[#F8FAFF]">Canais diretos</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#C5D3EC]">
                Prefere iniciar uma conversa livre antes de preencher os
                detalhes? Fale pelos nossos canais verificados:
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center justify-between rounded-lg border border-[rgba(85,217,232,0.3)] bg-[#09152D] px-4 py-3 transition-colors hover:border-[#55D9E8]"
                >
                  <div>
                    <span className="block text-sm font-semibold text-[#F8FAFF]">
                      WhatsApp oficial
                    </span>
                    <span className="block text-xs text-[#6DE3F0]">
                      Vamos conversar agora
                    </span>
                  </div>
                  <span aria-hidden="true" className="text-[#6DE3F0]">
                    ↗
                  </span>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex min-h-14 items-center justify-between rounded-lg border border-[rgba(248,250,255,0.14)] bg-[#09152D] px-4 py-3 transition-colors hover:border-[#85B5FF]"
                >
                  <div className="min-w-0 pr-2">
                    <span className="block text-sm font-semibold text-[#F8FAFF]">
                      E-mail institucional
                    </span>
                    <span className="block truncate text-xs text-[#C5D3EC]">
                      {SITE_CONFIG.contact.email}
                    </span>
                  </div>
                  <span aria-hidden="true" className="text-[#85B5FF]">
                    →
                  </span>
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-[rgba(248,250,255,0.12)] bg-[#08132B] p-6">
              <h2 className="text-lg text-[#F8FAFF]">
                O que acontece após o envio
              </h2>
              <ol className="mt-4 space-y-3.5 text-sm text-[#C5D3EC]">
                <li className="flex gap-3">
                  <span className="font-semibold text-[#6DE3F0]">01.</span>
                  <span>
                    Você revisa a mensagem gerada pelo formulário e confirma o
                    envio no seu WhatsApp.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#6DE3F0]">02.</span>
                  <span>
                    Analisamos seu contexto e, se necessário, tiramos dúvidas
                    rápidas sobre objetivos e referências.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="font-semibold text-[#6DE3F0]">03.</span>
                  <span>
                    Apresentamos uma proposta comercial clara com escopo, etapas
                    e investimento, sem compromisso.
                  </span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
