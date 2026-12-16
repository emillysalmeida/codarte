import Link from 'next/link';
import { SmartBudgetLink } from '@/components/SmartBudgetLink';
import { CTA_LINKS, ROUTES } from '@/lib/cta';

export default function NotFound() {
  return (
    <section className="studio-grid-bg py-24 sm:py-32">
      <div className="studio-container">
        <div className="max-w-2xl rounded-xl border border-[rgba(248,250,255,0.14)] bg-[#0D1E3D]/85 p-8 sm:p-12">
          <p className="editorial-kicker">Erro 404 · Página não encontrada</p>
          <h1 className="mt-4 text-3xl leading-tight sm:text-5xl">
            Este endereço não existe ou mudou de lugar.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#C5D3EC] sm:text-lg">
            Você pode voltar para a página inicial, conhecer nossas frentes de
            atuação ou ir direto ao formulário de orçamento.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href={ROUTES.home}
              className="btn-studio btn-studio--primary"
            >
              Voltar ao início
              <span aria-hidden="true">→</span>
            </Link>
            <SmartBudgetLink
              href={CTA_LINKS.budgetGeneric}
              className="btn-studio btn-studio--outline"
            >
              Solicitar orçamento
            </SmartBudgetLink>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 border-t border-[rgba(248,250,255,0.1)] pt-6 text-sm text-[#98ADD4]">
            <Link href={ROUTES.web} className="hover:text-[#85B5FF]">
              Desenvolvimento Web →
            </Link>
            <Link href={ROUTES.social} className="hover:text-[#CAB8FF]">
              Gestão de Redes Sociais →
            </Link>
            <Link href={ROUTES.about} className="hover:text-[#6DE3F0]">
              Sobre a Codarte →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
