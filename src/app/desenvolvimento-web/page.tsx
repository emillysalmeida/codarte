import type { Metadata } from 'next';
import Link from 'next/link';
import { DomainInquiryBox } from '@/components/DomainInquiryBox';
import { FaqAccordion, type FaqItem } from '@/components/FaqAccordion';
import { SmartBudgetLink } from '@/components/SmartBudgetLink';
import { WebArchitectureIllustration } from '@/components/StudioArtwork';
import { CTA_LINKS, ROUTES } from '@/lib/cta';

export const metadata: Metadata = {
  title: 'Desenvolvimento Web',
  description:
    'Criação de sites institucionais, landing pages, catálogos digitais, portfólios profissionais, modernização e manutenção de sites com design autoral e performance.',
  alternates: {
    canonical: ROUTES.web,
  },
  openGraph: {
    title: 'Desenvolvimento Web | Codarte — Design & Digital',
    description:
      'Sites institucionais, landing pages, catálogos digitais, portfólios profissionais e manutenção sob medida para o seu negócio.',
    url: ROUTES.web,
  },
};

const WEB_SOLUTIONS = [
  {
    tag: '01',
    title: 'Sites institucionais',
    description:
      'Apresente sua empresa, serviços, diferenciais e canais de atendimento em um endereço profissional, claro e organizado.',
  },
  {
    tag: '02',
    title: 'Landing pages',
    description:
      'Páginas objetivas para lançamentos, campanhas ou captação de contatos, estruturadas com narrativa direta e chamada clara para ação.',
  },
  {
    tag: '03',
    title: 'Catálogos digitais',
    description:
      'Exiba produtos, linhas ou serviços organizados por categorias para facilitar consultas e pedidos pelo WhatsApp ou outros canais.',
  },
  {
    tag: '04',
    title: 'Portfólios profissionais',
    description:
      'Desenvolvemos um site autoral para arquitetos, criativos, consultores e especialistas apresentarem seus próprios projetos e trajetória.',
  },
  {
    tag: '05',
    title: 'Modernização de sites',
    description:
      'Atualizamos visual, estrutura mobile, velocidade e acessibilidade de sites antigos que deixaram de representar bem a sua marca.',
  },
  {
    tag: '06',
    title: 'Manutenção de sites',
    description:
      'Ajustes evolutivos, atualização de informações, revisão técnica e suporte contratados de forma avulsa ou em acompanhamento periódico.',
  },
] as const;

const WEB_BENEFITS = [
  {
    title: 'Presença profissional e confiável',
    detail:
      'Seu negócio passa segurança com identidade visual consistente e informações organizadas a qualquer hora do dia.',
  },
  {
    title: 'Responsividade real no celular e no desktop',
    detail:
      'Layouts projetados primeiro para telas móveis, com leitura confortável, botões acessíveis e navegação fluida em qualquer tela.',
  },
  {
    title: 'Navegação clara e sem atrito',
    detail:
      'Arquitetura pensada para que o visitante entenda rapidamente o que você oferece e saiba exatamente como entrar em contato.',
  },
  {
    title: 'Base técnica preparada para buscas',
    detail:
      'Código semântico, carregamento otimizado e metadados estruturados para favorecer a indexação nos mecanismos de busca.',
  },
] as const;

const WEB_PROCESS = [
  {
    step: '01',
    title: 'Briefing e arquitetura',
    detail:
      'Mapeamos objetivos, público, referências e páginas necessárias para definir o escopo ideal sem excessos.',
  },
  {
    step: '02',
    title: 'Direção visual e conteúdo',
    detail:
      'Criamos a interface alinhada à sua identidade e organizamos textos e chamadas para leitura rápida e persuasiva.',
  },
  {
    step: '03',
    title: 'Desenvolvimento e revisão',
    detail:
      'Implementamos o projeto com atenção à responsividade, acessibilidade, performance e validação conjunta.',
  },
  {
    step: '04',
    title: 'Publicação e orientação',
    detail:
      'Configuramos a entrada no ar e entregamos as orientações combinadas, com opção de manutenção conforme contratação.',
  },
] as const;

const WEB_FAQS: readonly FaqItem[] = [
  {
    question: 'Como saber qual tipo de site faz mais sentido para o meu negócio?',
    answer:
      'Não precisa decidir sozinho antes de falar conosco. A partir do seu objetivo — apresentar a empresa, divulgar um serviço específico ou organizar um catálogo — indicamos se o formato mais adequado é uma landing page, um site institucional ou outra estrutura.',
  },
  {
    question: 'Preciso já ter domínio e hospedagem contratados?',
    answer:
      'Não é obrigatório para iniciar a conversa. Se você já possui domínio ou hospedagem, avaliamos a estrutura atual; se ainda não possui, orientamos a escolha e o registro em seu nome para que você tenha titularidade total.',
  },
  {
    question: 'Quais materiais preciso enviar para começarmos?',
    answer:
      'Reunimos o que você já tem — logotipo, informações sobre os serviços, fotos ou referências — e guiamos de forma simples o que precisar ser organizado ao longo da etapa de planejamento, conforme o escopo combinado.',
  },
  {
    question: 'Quanto tempo leva o desenvolvimento de um site?',
    answer:
      'O cronograma varia conforme a complexidade e a quantidade de páginas ou recursos contratados. Todo prazo é estimado de maneira realista e registrado na proposta comercial antes do início.',
  },
  {
    question: 'Vocês oferecem manutenção depois que o site vai ao ar?',
    answer:
      'Sim. Você pode solicitar atualizações pontuais de conteúdo e ajustes técnicos de forma avulsa ou contratar um acompanhamento periódico de manutenção, de acordo com a rotina do seu negócio.',
  },
];

export default function WebDevelopmentPage() {
  return (
    <>
      {/* HERO DESENVOLVIMENTO WEB */}
      <section className="studio-grid-bg border-b border-[rgba(248,250,255,0.1)] pt-12 pb-20 sm:pt-16 sm:pb-24">
        <div className="studio-container">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="editorial-kicker editorial-kicker--web">
                Serviços · Desenvolvimento Web
              </p>
              <h1 className="mt-4 text-3xl leading-[1.1] sm:text-5xl lg:text-[3.35rem]">
                Sites que unem identidade autoral, clareza de navegação e base técnica sólida.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C5D3EC] sm:text-lg">
                Projetamos páginas rápidas, responsivas e fáceis de usar para que
                seu negócio transmita credibilidade e transforme visitas em conversas
                reais.
              </p>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
                <SmartBudgetLink
                  href={CTA_LINKS.budgetWeb}
                  className="btn-studio btn-studio--web"
                >
                  Quero meu site
                  <span aria-hidden="true">→</span>
                </SmartBudgetLink>
                <a
                  href="#solucoes-web"
                  className="btn-studio btn-studio--outline"
                >
                  Ver soluções oferecidas
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <WebArchitectureIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* SOLUÇÕES WEB */}
      <section
        id="solucoes-web"
        aria-labelledby="heading-solucoes-web"
        className="border-b border-[rgba(248,250,255,0.1)] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="max-w-2xl">
            <p className="editorial-kicker editorial-kicker--web">
              O que desenvolvemos
            </p>
            <h2
              id="heading-solucoes-web"
              className="mt-3 text-3xl leading-tight sm:text-4xl"
            >
              Soluções sob medida para cada etapa da sua presença na web.
            </h2>
            <p className="mt-3 text-base text-[#C5D3EC]">
              Cada projeto tem escopo definido com clareza antes do início, para
              entregar exatamente os recursos que fazem sentido para o seu momento.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WEB_SOLUTIONS.map((item) => (
              <article
                key={item.tag}
                className="flex flex-col justify-between rounded-xl border border-[rgba(57,123,255,0.22)] bg-[#0D1E3D]/70 p-6 sm:p-7"
              >
                <div>
                  <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#85B5FF]">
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

      {/* BENEFÍCIOS & PROCESSO */}
      <section
        aria-labelledby="heading-beneficios-web"
        className="border-b border-[rgba(248,250,255,0.1)] bg-[#071126] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="editorial-kicker editorial-kicker--web">
                Benefícios na prática
              </p>
              <h2
                id="heading-beneficios-web"
                className="mt-3 text-3xl leading-tight sm:text-4xl"
              >
                Mais do que estar online: facilitar a decisão de quem procura você.
              </h2>

              <div className="mt-8 space-y-6">
                {WEB_BENEFITS.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="border-l-2 border-[#397BFF] pl-5"
                  >
                    <h3 className="text-lg text-[#F8FAFF]">{benefit.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#C5D3EC]">
                      {benefit.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="editorial-kicker editorial-kicker--web">
                Etapas do projeto web
              </p>
              <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">
                Como conduzimos a criação do seu site.
              </h2>

              <ol className="mt-8 divide-y divide-[rgba(248,250,255,0.1)] border-y border-[rgba(248,250,255,0.1)]">
                {WEB_PROCESS.map((item) => (
                  <li key={item.step} className="flex gap-5 py-5">
                    <span className="font-sans text-xs font-semibold tracking-[0.18em] text-[#85B5FF] pt-1">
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

          {/* Solicitação assistida de consulta de domínio */}
          <div className="mt-16">
            <DomainInquiryBox />
          </div>
        </div>
      </section>

      {/* FAQ CONTEXTUAL WEB */}
      <section
        aria-labelledby="heading-faq-web"
        className="border-b border-[rgba(248,250,255,0.1)] py-20 sm:py-24"
      >
        <div className="studio-container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="editorial-kicker editorial-kicker--web">
                Dúvidas sobre sites
              </p>
              <h2
                id="heading-faq-web"
                className="mt-3 text-3xl leading-tight sm:text-4xl"
              >
                Perguntas frequentes de Desenvolvimento Web.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#C5D3EC]">
                Também quer fortalecer sua comunicação contínua nas redes?{' '}
                <Link
                  href={ROUTES.social}
                  className="font-medium text-[#CAB8FF] underline hover:text-[#F8FAFF]"
                >
                  Conheça nossa Gestão de Redes Sociais
                </Link>
                .
              </p>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={WEB_FAQS} accent="web" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA DIRETO PARA FORMULÁRIO PRÉ-SELECIONADO COM WEB */}
      <section aria-labelledby="heading-cta-web" className="py-20 sm:py-24">
        <div className="studio-container">
          <div className="rounded-2xl border border-[rgba(57,123,255,0.3)] bg-gradient-to-br from-[#0D2149] to-[#091734] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <p className="editorial-kicker editorial-kicker--web">
                Orçamento personalizado
              </p>
              <h2
                id="heading-cta-web"
                className="mt-3 text-3xl leading-tight sm:text-4xl"
              >
                Pronto para tirar seu novo site do papel?
              </h2>
              <p className="mt-3 text-base text-[#C5D3EC]">
                Vá direto ao formulário com a opção Desenvolvimento Web já
                selecionada e conte o que você precisa construir.
              </p>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <SmartBudgetLink
                href={CTA_LINKS.budgetWeb}
                className="btn-studio btn-studio--web"
              >
                Quero meu site
                <span aria-hidden="true">→</span>
              </SmartBudgetLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
