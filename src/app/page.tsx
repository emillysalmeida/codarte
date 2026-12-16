import Image from 'next/image';
import Link from 'next/link';
import { SmartBudgetLink } from '@/components/SmartBudgetLink';
import {
  HeroStudioCanvas,
  SocialEditorialIllustration,
  WebArchitectureIllustration,
} from '@/components/StudioArtwork';
import { SITE_CONFIG } from '@/config/site';
import { buildWhatsAppUrl, CTA_LINKS, ROUTES } from '@/lib/cta';

const STUDIO_DIFFERENTIALS = [
  {
    index: '01',
    title: 'Design personalizado',
    description:
      'Cada interface e cada peça visual partem da identidade, do público e do posicionamento do seu negócio — sem fórmulas genéricas.',
  },
  {
    index: '02',
    title: 'Tecnologia bem aplicada',
    description:
      'Desenvolvemos páginas leves, responsivas, acessíveis e estruturadas para que clientes encontrem informações e entrem em contato sem esforço.',
  },
  {
    index: '03',
    title: 'Atendimento próximo',
    description:
      'Conversa direta em linguagem clara, acompanhamento transparente das decisões e cuidado artesanal do briefing à entrega.',
  },
  {
    index: '04',
    title: 'Estratégia alinhada ao negócio',
    description:
      'Soluções dimensionadas para a realidade de comerciantes, profissionais autônomos e empresas, focadas em clareza comercial e consistência.',
  },
] as const;

const STUDIO_PROCESS = [
  {
    step: '01',
    title: 'Entender o negócio',
    description:
      'Ouvimos seu momento, seus objetivos, seu público e o que precisa ser resolvido ou fortalecido no ambiente digital.',
  },
  {
    step: '02',
    title: 'Planejar a solução',
    description:
      'Definimos arquitetura, direção visual, calendário ou estrutura de páginas em uma proposta clara de escopo e etapas.',
  },
  {
    step: '03',
    title: 'Criar e desenvolver',
    description:
      'Unimos direção de arte, redação estratégica e implementação técnica com pontos de revisão combinados com você.',
  },
  {
    step: '04',
    title: 'Entregar e acompanhar',
    description:
      'Realizamos a publicação ou ativação com rigor técnico e seguimos no acompanhamento conforme o escopo contratado.',
  },
] as const;

export default function HomePage() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      {/* 1. HERO AUTORAL */}
      <section className="studio-grid-bg relative overflow-hidden border-b border-[rgba(248,250,255,0.1)] pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[rgba(57,123,255,0.11)] blur-3xl"
        />
        <div className="studio-container">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="editorial-kicker">
                Codarte · Design &amp; Digital
              </p>

              <h1 className="mt-5 max-w-[24ch] text-[clamp(1.75rem,3.4vw,3.35rem)] leading-[1.12] text-[#F8FAFF]">
                <span className="block">Criatividade que conecta.</span>
                <span className="mt-1 block text-[#C5D3EC]">
                  Tecnologia que transforma.
                </span>
              </h1>

              <div
                className="spectrum-bar mt-6 w-24 rounded-full"
                aria-hidden="true"
              />

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#C5D3EC] sm:text-lg">
                Unimos design, tecnologia e estratégia para desenvolver sites e
                gerenciar redes sociais que fortalecem a presença digital do seu
                negócio.
              </p>

              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <SmartBudgetLink
                  href={CTA_LINKS.budgetGeneric}
                  className="btn-studio btn-studio--primary"
                >
                  Solicitar orçamento
                  <span aria-hidden="true">→</span>
                </SmartBudgetLink>
                <a
                  href="#servicos"
                  className="btn-studio btn-studio--outline"
                >
                  Conheça nossos serviços
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroStudioCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVIÇOS — DUAS FRENTES COM IGUAL PESO VISUAL */}
      <section
        id="servicos"
        aria-labelledby="heading-servicos"
        className="border-b border-[rgba(248,250,255,0.1)] py-20 sm:py-24 lg:py-28"
      >
        <div className="studio-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="editorial-kicker">Duas especialidades, uma presença</p>
              <h2
                id="heading-servicos"
                className="mt-3 text-2xl leading-tight sm:text-4xl lg:text-[2.65rem]"
              >
                Desenvolvimento Web e Redes Sociais com o mesmo rigor criativo.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#98ADD4] sm:text-base">
              Contrate uma frente específica ou integre site e comunicação
              contínua em uma única direção visual.
            </p>
          </div>

          {/* Díptico Editorial 50 / 50 */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
            {/* Frente 01 — Desenvolvimento Web */}
            <article className="flex flex-col justify-between rounded-xl border border-[rgba(57,123,255,0.28)] bg-[#0D1E3D]/75 p-5 sm:p-8 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="editorial-kicker editorial-kicker--web">
                    01 · Desenvolvimento Web
                  </span>
                  <span className="rounded border border-[rgba(57,123,255,0.35)] bg-[rgba(57,123,255,0.12)] px-2.5 py-1 text-xs font-medium text-[#85B5FF]">
                    Sites &amp; Páginas
                  </span>
                </div>

                <h3 className="mt-4 text-2xl leading-snug sm:text-3xl">
                  Sites profissionais pensados para apresentar, orientar e converter.
                </h3>

                <p className="mt-3 text-[0.96rem] leading-relaxed text-[#C5D3EC]">
                  Criamos sites institucionais, landing pages, catálogos digitais e
                  portfólios profissionais, além de modernização e manutenção para
                  manter seu endereço digital rápido, claro e confiável.
                </p>

                <div className="mt-6">
                  <WebArchitectureIllustration />
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-2 text-sm text-[#C5D3EC] sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#397BFF]" aria-hidden="true" />
                    Sites institucionais e landing pages
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#397BFF]" aria-hidden="true" />
                    Catálogos e portfólios profissionais
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#397BFF]" aria-hidden="true" />
                    Modernização de sites existentes
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#397BFF]" aria-hidden="true" />
                    Manutenção e evolução contínua
                  </li>
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-[rgba(248,250,255,0.1)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href={ROUTES.web}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#85B5FF] transition-colors hover:text-[#F8FAFF]"
                >
                  Explorar Desenvolvimento Web
                  <span aria-hidden="true">→</span>
                </Link>
                <SmartBudgetLink
                  href={CTA_LINKS.budgetWeb}
                  className="btn-studio btn-studio--web"
                >
                  Quero meu site
                </SmartBudgetLink>
              </div>
            </article>

            {/* Frente 02 — Gestão de Redes Sociais */}
            <article className="flex flex-col justify-between rounded-xl border border-[rgba(156,124,255,0.3)] bg-[#0E1E3F]/75 p-5 sm:p-8 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="editorial-kicker editorial-kicker--social">
                    02 · Gestão de Redes Sociais
                  </span>
                  <span className="rounded border border-[rgba(156,124,255,0.38)] bg-[rgba(156,124,255,0.14)] px-2.5 py-1 text-xs font-medium text-[#CAB8FF]">
                    Conteúdo &amp; Presença
                  </span>
                </div>

                <h3 className="mt-4 text-2xl leading-snug sm:text-3xl">
                  Direção criativa e constância para marcas que querem se comunicar melhor.
                </h3>

                <p className="mt-3 text-[0.96rem] leading-relaxed text-[#C5D3EC]">
                  Estruturamos planejamento de conteúdo, criação de peças digitais,
                  calendário editorial, gestão de perfis e leitura de indicadores em
                  formatos avulsos, pacotes ou acompanhamento mensal.
                </p>

                <div className="mt-6">
                  <SocialEditorialIllustration />
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-2 text-sm text-[#C5D3EC] sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9C7CFF]" aria-hidden="true" />
                    Planejamento e linha editorial
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9C7CFF]" aria-hidden="true" />
                    Criação de peças e conteúdo
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9C7CFF]" aria-hidden="true" />
                    Calendário e gestão de perfis
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#9C7CFF]" aria-hidden="true" />
                    Posicionamento e indicadores
                  </li>
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t border-[rgba(248,250,255,0.1)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href={ROUTES.social}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#CAB8FF] transition-colors hover:text-[#F8FAFF]"
                >
                  Explorar Redes Sociais
                  <span aria-hidden="true">→</span>
                </Link>
                <SmartBudgetLink
                  href={CTA_LINKS.budgetSocial}
                  className="btn-studio btn-studio--social"
                >
                  Quero melhorar minhas redes sociais
                </SmartBudgetLink>
              </div>
            </article>
          </div>

          {/* Ponte de integração Web + Social */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[rgba(248,250,255,0.12)] bg-[#0B1936] p-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="text-sm font-semibold text-[#F8FAFF] sm:text-base">
                Precisa alinhar site e redes sociais em uma mesma estratégia?
              </p>
              <p className="mt-1 text-sm text-[#98ADD4]">
                Desenvolvemos projetos combinados para que sua identidade fale a
                mesma língua em todos os pontos de contato.
              </p>
            </div>
            <SmartBudgetLink
              href={CTA_LINKS.budgetBoth}
              className="btn-studio btn-studio--outline shrink-0"
            >
              Solicitar ambos os serviços
              <span aria-hidden="true">→</span>
            </SmartBudgetLink>
          </div>
        </div>
      </section>

      {/* 3. ESSÊNCIA — FOLHA EDITORIAL PONTUAL EM CLOUD WHITE */}
      <section
        aria-labelledby="heading-essencia"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div className="studio-container">
          <div className="editorial-paper relative overflow-hidden p-8 sm:p-12 lg:p-16">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="editorial-kicker editorial-kicker--on-light">
                  Identidade &amp; Propósito
                </p>
                <h2
                  id="heading-essencia"
                  className="mt-3 text-3xl leading-tight sm:text-4xl lg:text-5xl"
                >
                  Código + Arte. Essa é a nossa essência.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#293C63] sm:text-lg">
                  Acreditamos que tecnologia sem direção estética parece fria, e
                  design sem base técnica perde função. A Codarte une estrutura,
                  sensibilidade visual e comunicação acessível para negócios de
                  diferentes segmentos se posicionarem com segurança.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={CTA_LINKS.aboutCodarte}
                    className="btn-studio btn-studio--dark-on-light"
                  >
                    Conheça a Codarte
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center border-t border-[rgba(9,21,45,0.12)] pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <Image
                  src={SITE_CONFIG.logos.gradientOnLight}
                  alt="Monograma oficial CA da Codarte"
                  width={124}
                  height={110}
                  className="h-auto w-24 sm:w-28"
                />
                <p className="mt-4 text-center text-xs font-semibold tracking-[0.22em] uppercase text-[#183FA5]">
                  Estética · Funcionalidade · Estratégia
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DIFERENCIAIS — COMPOSIÇÃO EDITORIAL SEM EXCESSO DE CAIXAS */}
      <section
        aria-labelledby="heading-diferenciais"
        className="border-t border-[rgba(248,250,255,0.1)] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="editorial-kicker">Por que escolher a Codarte</p>
              <h2
                id="heading-diferenciais"
                className="mt-3 text-3xl leading-tight sm:text-4xl"
              >
                Cuidado de estúdio autoral com foco no que move o seu negócio.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#C5D3EC]">
                Trabalhamos com escopo claro, diálogo direto e entregas pensadas
                para durar — valorizando tanto a percepção da sua marca quanto a
                facilidade de uso para seus clientes.
              </p>
            </div>

            <div className="divide-y divide-[rgba(248,250,255,0.11)] border-y border-[rgba(248,250,255,0.11)] lg:col-span-7">
              {STUDIO_DIFFERENTIALS.map((item) => (
                <div
                  key={item.index}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
                >
                  <div className="sm:col-span-2">
                    <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#6DE3F0]">
                      {item.index}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="text-xl leading-snug text-[#F8FAFF]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-[#C5D3EC]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PROCESSO RESUMIDO EM QUATRO ETAPAS */}
      <section
        aria-labelledby="heading-processo"
        className="border-t border-[rgba(248,250,255,0.1)] bg-[#071126] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="max-w-2xl">
            <p className="editorial-kicker">Como trabalhamos</p>
            <h2
              id="heading-processo"
              className="mt-3 text-3xl leading-tight sm:text-4xl"
            >
              Um processo claro em quatro etapas, do diagnóstico à entrega.
            </h2>
          </div>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_PROCESS.map((stage) => (
              <li
                key={stage.step}
                className="relative flex flex-col justify-between rounded-lg border border-[rgba(248,250,255,0.11)] bg-[#0B1A38]/65 p-6"
              >
                <div>
                  <span className="inline-block font-sans text-xs font-semibold tracking-[0.2em] text-[#6DE3F0]">
                    ETAPA {stage.step}
                  </span>
                  <div
                    className="mt-3 h-px w-10 bg-[rgba(85,217,232,0.45)]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 text-xl leading-snug text-[#F8FAFF]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C5D3EC]">
                    {stage.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. CTA FINAL DIRETO AO FORMULÁRIO (SEM SEÇÃO INTERMEDIÁRIA) */}
      <section
        aria-labelledby="heading-cta-final"
        className="border-t border-[rgba(248,250,255,0.12)] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="relative overflow-hidden rounded-2xl border border-[rgba(248,250,255,0.16)] bg-gradient-to-br from-[#0E224A] via-[#131F49] to-[#0B1D3B] p-8 sm:p-12 lg:p-16">
            <div className="spectrum-bar mb-8 w-20 rounded-full" aria-hidden="true" />
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2
                  id="heading-cta-final"
                  className="text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]"
                >
                  Vamos planejar o próximo passo da sua presença digital?
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#C5D3EC] sm:text-lg">
                  Preencha o formulário rápido de orçamento para contar o que você
                  busca, ou chame diretamente pelo WhatsApp oficial da Codarte.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
                <SmartBudgetLink
                  href={CTA_LINKS.budgetGeneric}
                  className="btn-studio btn-studio--primary"
                >
                  Solicitar orçamento
                  <span aria-hidden="true">→</span>
                </SmartBudgetLink>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-studio btn-studio--outline"
                >
                  Vamos conversar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
