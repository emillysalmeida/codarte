import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqAccordion, type FaqItem } from '@/components/FaqAccordion';
import { SmartBudgetLink } from '@/components/SmartBudgetLink';
import { SocialEditorialIllustration } from '@/components/StudioArtwork';
import { CTA_LINKS, ROUTES } from '@/lib/cta';

export const metadata: Metadata = {
  title: 'Gestão de Redes Sociais',
  description:
    'Planejamento de conteúdo, criação de peças digitais, calendário editorial, gestão de perfis, posicionamento e acompanhamento de indicadores para o seu negócio.',
  alternates: {
    canonical: ROUTES.social,
  },
  openGraph: {
    title: 'Gestão de Redes Sociais | Codarte — Design & Digital',
    description:
      'Direção criativa, planejamento editorial e constância para fortalecer a presença da sua marca nas redes sociais.',
    url: ROUTES.social,
  },
};

const SOCIAL_SOLUTIONS = [
  {
    tag: '01',
    title: 'Planejamento de conteúdo',
    description:
      'Definimos temas, pilares editoriais e abordagens alinhadas à linguagem da sua marca e às dúvidas reais do seu público.',
  },
  {
    tag: '02',
    title: 'Criação de peças e conteúdo',
    description:
      'Desenvolvemos artes estáticas, carrosséis e textos com direção visual cuidadosa, hierarquia clara e identidade coerente.',
  },
  {
    tag: '03',
    title: 'Organização de calendário editorial',
    description:
      'Estruturamos um cronograma previsível de publicações para manter constância sem improviso de última hora.',
  },
  {
    tag: '04',
    title: 'Gestão de perfis',
    description:
      'Organização visual do perfil, destaques, biografia estratégica e programação das publicações conforme o escopo combinado.',
  },
  {
    tag: '05',
    title: 'Posicionamento digital',
    description:
      'Refinamos tom de voz e apresentação visual para que sua marca seja reconhecida com profissionalismo no seu segmento.',
  },
  {
    tag: '06',
    title: 'Acompanhamento de indicadores',
    description:
      'Leitura periódica das métricas relevantes das plataformas, conforme contratação, para orientar ajustes de pauta e formato.',
  },
] as const;

const CONTRACTING_FORMATS = [
  {
    badge: 'Sob demanda',
    title: 'Serviços avulsos',
    description:
      'Ideal para quem precisa organizar o perfil comercial, criar peças para uma ação pontual ou estruturar a identidade inicial das redes.',
  },
  {
    badge: 'Ciclos planejados',
    title: 'Pacotes personalizados',
    description:
      'Conjunto definido de peças, roteiros ou calendário editorial dimensionado sob medida para a capacidade e o momento do negócio.',
  },
  {
    badge: 'Continuidade',
    title: 'Acompanhamento mensal',
    description:
      'Rotina recorrente de planejamento, criação, aprovação, gestão de calendário e análise de indicadores conforme o escopo acordado.',
  },
] as const;

const SOCIAL_PROCESS = [
  {
    step: '01',
    title: 'Imersão na marca e no público',
    detail:
      'Compreendemos seus produtos ou serviços, diferenciais, tom de comunicação e objetivos nas redes selecionadas.',
  },
  {
    step: '02',
    title: 'Linha editorial e calendário',
    detail:
      'Organizamos pautas, formatos e frequência de acordo com o pacote ou plano contratado.',
  },
  {
    step: '03',
    title: 'Criação visual, textos e aprovação',
    detail:
      'Produzimos as peças e legendas com antecedência para você revisar e aprovar com tranquilidade.',
  },
  {
    step: '04',
    title: 'Publicação e leitura de indicadores',
    detail:
      'Realizamos o acompanhamento previsto em escopo, avaliando aprendizados para evoluir os próximos ciclos.',
  },
] as const;

const SOCIAL_FAQS: readonly FaqItem[] = [
  {
    question: 'Quais redes sociais a Codarte atende?',
    answer:
      'Atuamos principalmente no Instagram, Facebook, LinkedIn e TikTok, além de avaliar outras plataformas quando fizerem sentido para o público do seu negócio. Na proposta definimos em quais canais concentrar esforços.',
  },
  {
    question: 'As peças e legendas passam pela minha aprovação antes de ir ao ar?',
    answer:
      'Sim. Todo o material planejado é apresentado previamente para sua validação e eventuais ajustes antes de qualquer publicação.',
  },
  {
    question: 'Sou obrigado a fechar um contrato mensal ou posso pedir peças avulsas?',
    answer:
      'Você tem flexibilidade: trabalhamos tanto com demandas avulsas e pacotes pontuais quanto com planos mensais contínuos. Recomendamos o modelo mais coerente com a sua rotina.',
  },
  {
    question: 'Como funciona o acompanhamento de resultados nas redes?',
    answer:
      'Nos planos que incluem análise de indicadores, avaliamos dados reais de alcance, interações e desempenho de formatos para ajustar o planejamento editorial — sempre com transparência e sem promessas artificiais de seguidores ou vendas garantidas.',
  },
  {
    question: 'Posso contratar a gestão de redes sociais junto com a criação de um site?',
    answer:
      'Sim. Unir site e redes sociais sob a mesma direção criativa fortalece a identidade da marca e cria uma jornada consistente entre descoberta e contato comercial.',
  },
];

export default function SocialMediaPage() {
  return (
    <>
      {/* HERO SOCIAL MEDIA */}
      <section className="studio-grid-bg border-b border-[rgba(248,250,255,0.1)] pt-12 pb-20 sm:pt-16 sm:pb-24">
        <div className="studio-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="editorial-kicker editorial-kicker--social">
                Serviços · Gestão de Redes Sociais
              </p>
              <h1 className="mt-4 text-3xl leading-[1.1] sm:text-5xl lg:text-[3.35rem]">
                Presença constante, direção estética e conteúdo com intenção estratégica.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C5D3EC] sm:text-lg">
                Transformamos redes sociais em canais coerentes com a qualidade
                do seu trabalho, unindo planejamento editorial, design autoral e
                organização.
              </p>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
                <SmartBudgetLink
                  href={CTA_LINKS.budgetSocial}
                  className="btn-studio btn-studio--social"
                >
                  Quero melhorar minhas redes sociais
                  <span aria-hidden="true">→</span>
                </SmartBudgetLink>
                <a
                  href="#frentes-social"
                  className="btn-studio btn-studio--outline"
                >
                  Conhecer frentes de atuação
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SocialEditorialIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* FRENTES DE ATUAÇÃO EM SOCIAL MEDIA */}
      <section
        id="frentes-social"
        aria-labelledby="heading-frentes-social"
        className="border-b border-[rgba(248,250,255,0.1)] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="max-w-2xl">
            <p className="editorial-kicker editorial-kicker--social">
              O que realizamos
            </p>
            <h2
              id="heading-frentes-social"
              className="mt-3 text-3xl leading-tight sm:text-4xl"
            >
              Comunicação pensada para conectar sua marca às pessoas certas.
            </h2>
            <p className="mt-3 text-base text-[#C5D3EC]">
              Mais do que preencher feed, organizamos narrativa, identidade
              visual e ritmo para que cada publicação tenha propósito.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOCIAL_SOLUTIONS.map((item) => (
              <article
                key={item.tag}
                className="flex flex-col justify-between rounded-xl border border-[rgba(156,124,255,0.26)] bg-[#0E1E3F]/70 p-6 sm:p-7"
              >
                <div>
                  <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#CAB8FF]">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 text-xl leading-snug text-[#F8FAFF]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C5D3EC]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MODALIDADES FLEXÍVEIS & PROCESSO */}
      <section
        aria-labelledby="heading-modalidades-social"
        className="border-b border-[rgba(248,250,255,0.1)] bg-[#071126] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="max-w-2xl">
            <p className="editorial-kicker editorial-kicker--social">
              Formatos de contratação
            </p>
            <h2
              id="heading-modalidades-social"
              className="mt-3 text-3xl leading-tight sm:text-4xl"
            >
              Flexibilidade para começar no ritmo do seu negócio.
            </h2>
            <p className="mt-3 text-base text-[#C5D3EC]">
              Montamos propostas sob medida após entender sua demanda — sem
              pacotes engessados que incluam o que você não precisa.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CONTRACTING_FORMATS.map((format) => (
              <div
                key={format.title}
                className="rounded-xl border border-[rgba(248,250,255,0.12)] bg-[#0B1A38]/75 p-7"
              >
                <span className="inline-block rounded border border-[rgba(156,124,255,0.35)] bg-[rgba(156,124,255,0.12)] px-2.5 py-1 text-xs font-medium text-[#CAB8FF]">
                  {format.badge}
                </span>
                <h3 className="mt-4 text-2xl text-[#F8FAFF]">{format.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C5D3EC]">
                  {format.description}
                </p>
              </div>
            ))}
          </div>

          {/* Processo Social Media */}
          <div className="mt-16 border-t border-[rgba(248,250,255,0.1)] pt-16">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="editorial-kicker editorial-kicker--social">
                  Fluxo editorial
                </p>
                <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">
                  Organização e diálogo em cada ciclo de conteúdo.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#C5D3EC]">
                  Você acompanha o que será publicado com antecedência e mantém
                  controle sobre a voz da sua marca, enquanto cuidamos da criação
                  e da consistência estética.
                </p>
              </div>

              <ol className="divide-y divide-[rgba(248,250,255,0.1)] border-y border-[rgba(248,250,255,0.1)] lg:col-span-7">
                {SOCIAL_PROCESS.map((item) => (
                  <li key={item.step} className="flex gap-5 py-5">
                    <span className="pt-1 font-sans text-xs font-semibold tracking-[0.18em] text-[#CAB8FF]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-lg text-[#F8FAFF]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#C5D3EC]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ CONTEXTUAL SOCIAL MEDIA */}
      <section
        aria-labelledby="heading-faq-social"
        className="border-b border-[rgba(248,250,255,0.1)] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="editorial-kicker editorial-kicker--social">
                Dúvidas sobre redes
              </p>
              <h2
                id="heading-faq-social"
                className="mt-3 text-3xl leading-tight sm:text-4xl"
              >
                Perguntas frequentes de Gestão de Redes Sociais.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C5D3EC]">
                Quer direcionar seus seguidores para uma página profissional?{' '}
                <Link
                  href={ROUTES.web}
                  className="font-medium text-[#85B5FF] underline hover:text-[#F8FAFF]"
                >
                  Veja nossas soluções de Desenvolvimento Web
                </Link>
                .
              </p>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={SOCIAL_FAQS} accent="social" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA DIRETO PARA FORMULÁRIO PRÉ-SELECIONADO COM SOCIAL */}
      <section aria-labelledby="heading-cta-social" className="py-20 sm:py-24">
        <div className="studio-container">
          <div className="rounded-2xl border border-[rgba(156,124,255,0.34)] bg-gradient-to-br from-[#171C4B] to-[#0A1633] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="editorial-kicker editorial-kicker--social">
                Orçamento personalizado
              </p>
              <h2
                id="heading-cta-social"
                className="mt-3 text-3xl leading-tight sm:text-4xl"
              >
                Vamos estruturar uma presença consistente nas suas redes?
              </h2>
              <p className="mt-3 text-base text-[#C5D3EC]">
                Acesse o formulário com Gestão de Redes Sociais pré-selecionada e
                conte quais canais você deseja desenvolver.
              </p>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <SmartBudgetLink
                href={CTA_LINKS.budgetSocial}
                className="btn-studio btn-studio--social"
              >
                Quero melhorar minhas redes sociais
                <span aria-hidden="true">→</span>
              </SmartBudgetLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
