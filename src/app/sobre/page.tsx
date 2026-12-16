import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SmartBudgetLink } from '@/components/SmartBudgetLink';
import { CodePlusArtDualityIllustration } from '@/components/StudioArtwork';
import { SITE_CONFIG } from '@/config/site';
import { CTA_LINKS, ROUTES } from '@/lib/cta';

export const metadata: Metadata = {
  title: 'Sobre a Codarte',
  description:
    'A Codarte nasce da união entre código e arte para desenvolver sites profissionais e gerenciar redes sociais com criatividade, tecnologia e atendimento próximo.',
  alternates: {
    canonical: ROUTES.about,
  },
  openGraph: {
    title: 'Sobre a Codarte | Design & Digital',
    description:
      'Conheça o conceito Código + Arte e como unimos direção visual, engenharia web e estratégia digital.',
    url: ROUTES.about,
  },
};

const STUDIO_COMMITMENTS = [
  {
    title: 'Qualidade visual e técnica caminhando juntas',
    text: 'Cada entrega equilibra acabamento estético com estrutura funcional: páginas rápidas e acessíveis na web e peças claras e coerentes nas redes sociais.',
  },
  {
    title: 'Proximidade e linguagem descomplicada',
    text: 'Traduzimos decisões técnicas e criativas para uma conversa clara, para que você participe com segurança desde o primeiro alinhamento.',
  },
  {
    title: 'Soluções acessíveis a diferentes portes',
    text: 'Atendemos comerciantes, profissionais autônomos e empresas em crescimento com propostas dimensionadas à necessidade real de cada etapa.',
  },
  {
    title: 'Visão integrada de presença digital',
    text: 'Site e redes sociais não precisam parecer mundos separados. Construímos pontes entre descoberta, identidade e contato comercial.',
  },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* ABERTURA EDITORIAL — ORIGEM DO NOME */}
      <section className="studio-grid-bg border-b border-[rgba(248,250,255,0.1)] pt-12 pb-20 sm:pt-16 sm:pb-24">
        <div className="studio-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="editorial-kicker">Sobre nós · Código + Arte</p>
              <h1 className="mt-4 text-3xl leading-[1.1] sm:text-5xl lg:text-[3.35rem]">
                Duas especialidades que se encontram em uma mesma presença digital.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F8FAFF] sm:text-xl">
                A Codarte nasce da união entre código e arte. Duas
                especialidades que se complementam para transformar a maneira
                como negócios se apresentam, se comunicam e se conectam no
                ambiente digital.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C5D3EC]">
                Atuamos como um estúdio criativo digital dedicado a tornar a
                presença online profissional, autoral e acessível — cuidando
                tanto do endereço próprio da sua marca na web quanto da sua
                comunicação contínua nas redes sociais.
              </p>
            </div>

            <div className="lg:col-span-5">
              <CodePlusArtDualityIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* DUALIDADE: O QUE SIGNIFICA CÓDIGO + ARTE NA PRÁTICA */}
      <section
        aria-labelledby="heading-dualidade"
        className="border-b border-[rgba(248,250,255,0.1)] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="max-w-2xl">
            <p className="editorial-kicker">Nossa síntese</p>
            <h2
              id="heading-dualidade"
              className="mt-3 text-3xl leading-tight sm:text-4xl"
            >
              Por que unimos engenharia e direção criativa sob o mesmo teto.
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-xl border border-[rgba(57,123,255,0.28)] bg-[#0D1E3D]/75 p-7 sm:p-9">
              <span className="editorial-kicker editorial-kicker--web">
                Dimensão 01 · Código
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl">
                Estrutura, performance e precisão funcional.
              </h3>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-[#C5D3EC]">
                O código representa organização, velocidade, responsividade em
                qualquer tela, acessibilidade e caminhos diretos para que o
                cliente encontre o que procura sem obstáculos.
              </p>
              <Link
                href={ROUTES.web}
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#85B5FF] hover:text-[#F8FAFF]"
              >
                Conhecer Desenvolvimento Web →
              </Link>
            </div>

            <div className="rounded-xl border border-[rgba(156,124,255,0.3)] bg-[#0E1E3F]/75 p-7 sm:p-9">
              <span className="editorial-kicker editorial-kicker--social">
                Dimensão 02 · Arte
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl">
                Identidade, sensibilidade visual e narrativa.
              </h3>
              <p className="mt-3 text-[0.96rem] leading-relaxed text-[#C5D3EC]">
                A arte traduz a personalidade da sua marca em composição
                tipográfica, cores intencionais, ritmo editorial e peças que
                despertam identificação imediata com o público.
              </p>
              <Link
                href={ROUTES.social}
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#CAB8FF] hover:text-[#F8FAFF]"
              >
                Conhecer Gestão de Redes Sociais →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* COMPROMISSOS DO ESTÚDIO */}
      <section
        aria-labelledby="heading-compromissos"
        className="border-b border-[rgba(248,250,255,0.1)] bg-[#071126] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="editorial-kicker">Jeito de trabalhar</p>
              <h2
                id="heading-compromissos"
                className="mt-3 text-3xl leading-tight sm:text-4xl"
              >
                Sofisticação sem distância e compromisso com o que é real.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#C5D3EC]">
                Preferimos clareza a promessas exageradas. Cada projeto começa
                pela escuta atenta do seu contexto para desenhar entregas
                honestas, bem acabadas e alinhadas aos seus objetivos.
              </p>

              <div className="mt-8 inline-flex items-center gap-4 rounded-lg border border-[rgba(248,250,255,0.12)] bg-[#0B1A38] px-5 py-4">
                <Image
                  src={SITE_CONFIG.logos.gradientOnDark}
                  alt=""
                  width={44}
                  height={39}
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-base text-[#F8FAFF]">
                    {SITE_CONFIG.slogan}
                  </p>
                  <p className="text-xs tracking-[0.18em] uppercase text-[#6DE3F0]">
                    Codarte — Design &amp; Digital
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {STUDIO_COMMITMENTS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-[rgba(248,250,255,0.11)] bg-[#0B1A38]/70 p-6"
                >
                  <h3 className="text-xl leading-snug text-[#F8FAFF]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C5D3EC]">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA DIRETO AO FORMULÁRIO */}
      <section aria-labelledby="heading-cta-sobre" className="py-20 sm:py-24">
        <div className="studio-container">
          <div className="editorial-paper p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="editorial-kicker editorial-kicker--on-light">
                Conversa inicial
              </p>
              <h2
                id="heading-cta-sobre"
                className="mt-3 text-3xl leading-tight sm:text-4xl"
              >
                Conte para a Codarte o que você quer construir.
              </h2>
              <p className="mt-3 text-base text-[#293C63]">
                Vá direto ao formulário de orçamento para detalhar sua ideia ou
                pedir orientação sobre por onde começar.
              </p>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <SmartBudgetLink
                href={CTA_LINKS.budgetGeneric}
                className="btn-studio btn-studio--dark-on-light"
              >
                Solicitar orçamento
                <span aria-hidden="true">→</span>
              </SmartBudgetLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
