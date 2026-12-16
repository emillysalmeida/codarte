import type { Metadata } from 'next';
import { SmartBudgetLink } from '@/components/SmartBudgetLink';
import { SITE_CONFIG } from '@/config/site';
import { CTA_LINKS, ROUTES } from '@/lib/cta';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Informações transparentes sobre o funcionamento do formulário de orçamento e o tratamento de dados no site institucional da Codarte.',
  alternates: {
    canonical: ROUTES.privacy,
  },
};

export default function PrivacyPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="studio-container">
        <div className="mx-auto max-w-3xl rounded-xl border border-[rgba(248,250,255,0.13)] bg-[#0D1E3D]/75 p-7 sm:p-11">
          <p className="editorial-kicker">Transparência &amp; Privacidade</p>
          <h1 className="mt-3 text-3xl leading-tight sm:text-4xl">
            Política de Privacidade e Tratamento de Informações
          </h1>
          <p className="mt-4 text-sm text-[#98ADD4]">
            Versão aplicável ao fluxo institucional atual da {SITE_CONFIG.name} —{' '}
            {SITE_CONFIG.signature}.
          </p>

          <div className="mt-8 space-y-6 text-[0.96rem] leading-relaxed text-[#C5D3EC]">
            <div>
              <h2 className="text-xl text-[#F8FAFF]">
                1. Como seus dados são utilizados no formulário de orçamento
              </h2>
              <p className="mt-2">
                Este site institucional não utiliza banco de dados próprio,
                cadastros ocultos, cookies de rastreamento publicitário nem
                armazenamento automático em servidor das informações digitadas no
                formulário de orçamento.
              </p>
              <p className="mt-2">
                Os campos preenchidos por você (como nome, empresa opcional,
                WhatsApp, serviço de interesse e objetivo do projeto) são
                processados exclusivamente no seu próprio navegador com a única
                finalidade de estruturar a mensagem que será aberta no aplicativo
                WhatsApp para revisão e envio voluntário ao canal oficial de
                atendimento da Codarte.
              </p>
            </div>

            <div>
              <h2 className="text-xl text-[#F8FAFF]">
                2. Contato voluntário via WhatsApp ou e-mail
              </h2>
              <p className="mt-2">
                A solicitação só chega à Codarte quando você confirma o envio da
                mensagem dentro do WhatsApp ou envia um e-mail diretamente para{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-[#6DE3F0] underline hover:text-[#F8FAFF]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
                . Ao utilizar o WhatsApp ou seu provedor de e-mail, aplicam-se
                também os termos e políticas de privacidade das respectivas
                plataformas.
              </p>
            </div>

            <div>
              <h2 className="text-xl text-[#F8FAFF]">
                3. Finalidade do atendimento e ausência de coleta sensível
              </h2>
              <p className="mt-2">
                As informações compartilhadas durante o atendimento comercial são
                utilizadas estritamente para compreender sua demanda, responder
                dúvidas e elaborar propostas de Desenvolvimento Web ou Gestão de
                Redes Sociais. Recomendamos não inserir dados pessoais sensíveis
                ou informações confidenciais de terceiros no resumo inicial.
              </p>
            </div>

            <div>
              <h2 className="text-xl text-[#F8FAFF]">
                4. Dúvidas e solicitações
              </h2>
              <p className="mt-2">
                Para esclarecer dúvidas sobre suas informações trocadas em nosso
                atendimento comercial ou solicitar atualização/exclusão de
                histórico de contato direto, escreva para{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="text-[#6DE3F0] underline hover:text-[#F8FAFF]"
                >
                  {SITE_CONFIG.contact.email}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-[rgba(248,250,255,0.1)] pt-6">
            <SmartBudgetLink
              href={CTA_LINKS.budgetGeneric}
              className="btn-studio btn-studio--outline"
            >
              Ir para Contato e Orçamento
              <span aria-hidden="true">→</span>
            </SmartBudgetLink>
          </div>
        </div>
      </div>
    </section>
  );
}
