import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import { SmartBudgetLink } from '@/components/SmartBudgetLink';
import { SITE_CONFIG } from '@/config/site';
import { buildWhatsAppUrl, CTA_LINKS, ROUTES } from '@/lib/cta';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="border-t border-[rgba(248,250,255,0.11)] bg-[#060E20] text-[#C5D3EC]">
      <div className="studio-container py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Coluna Marca */}
          <div className="lg:col-span-5">
            <BrandMark />
            <p className="mt-5 max-w-md font-display text-lg leading-snug text-[#F8FAFF]">
              {SITE_CONFIG.slogan}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#98ADD4]">
              Estúdio criativo digital que une código e arte para desenvolver sites
              profissionais e gerenciar redes sociais com estratégia e proximidade.
            </p>
          </div>

          {/* Navegação institucional */}
          <nav aria-label="Páginas do site" className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#F8FAFF]">
              Navegação
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>
                <Link
                  href={ROUTES.home}
                  className="inline-flex min-h-9 items-center transition-colors hover:text-[#6DE3F0]"
                >
                  Início
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.about}
                  className="inline-flex min-h-9 items-center transition-colors hover:text-[#6DE3F0]"
                >
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.contact}
                  className="inline-flex min-h-9 items-center transition-colors hover:text-[#6DE3F0]"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.privacy}
                  className="inline-flex min-h-9 items-center transition-colors hover:text-[#6DE3F0]"
                >
                  Privacidade
                </Link>
              </li>
            </ul>
          </nav>

          {/* Áreas de atuação */}
          <nav aria-label="Serviços da Codarte" className="lg:col-span-2">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#F8FAFF]">
              Serviços
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              <li>
                <Link
                  href={ROUTES.web}
                  className="inline-flex min-h-9 items-center transition-colors hover:text-[#85B5FF]"
                >
                  Desenvolvimento Web
                </Link>
              </li>
              <li>
                <Link
                  href={ROUTES.social}
                  className="inline-flex min-h-9 items-center transition-colors hover:text-[#CAB8FF]"
                >
                  Gestão de Redes Sociais
                </Link>
              </li>
              <li>
                <SmartBudgetLink
                  href={CTA_LINKS.budgetBoth}
                  className="inline-flex min-h-9 items-center transition-colors hover:text-[#6DE3F0]"
                >
                  Presença integrada
                </SmartBudgetLink>
              </li>
              <li>
                <SmartBudgetLink
                  href={CTA_LINKS.budgetGeneric}
                  className="inline-flex min-h-9 items-center font-medium text-[#6DE3F0] transition-colors hover:text-[#F8FAFF]"
                >
                  Solicitar orçamento →
                </SmartBudgetLink>
              </li>
            </ul>
          </nav>

          {/* Canais oficiais verificados */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#F8FAFF]">
              Canais oficiais
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-2 text-[#F8FAFF] transition-colors hover:text-[#6DE3F0]"
                >
                  <span
                    className="h-2 w-2 rounded-full bg-[#55D9E8]"
                    aria-hidden="true"
                  />
                  Atendimento via WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex min-h-9 items-center gap-2 break-all transition-colors hover:text-[#6DE3F0]"
                >
                  <span
                    className="h-2 w-2 rounded-full bg-[#397BFF]"
                    aria-hidden="true"
                  />
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>

            {SITE_CONFIG.socialLinks.length > 0 && (
              <ul
                aria-label="Redes sociais oficiais"
                className="mt-4 flex flex-wrap gap-3 text-sm"
              >
                {SITE_CONFIG.socialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center text-[#C5D3EC] hover:text-[#6DE3F0]"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[rgba(248,250,255,0.09)] pt-7 text-xs text-[#98ADD4] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONFIG.name} — {SITE_CONFIG.signature}. Código +
            Arte.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href={ROUTES.privacy}
              className="transition-colors hover:text-[#F8FAFF]"
            >
              Política de Privacidade
            </Link>
            <SmartBudgetLink
              href={CTA_LINKS.budgetGeneric}
              className="text-[#6DE3F0] transition-colors hover:text-[#F8FAFF]"
            >
              Orçamento direto
            </SmartBudgetLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
