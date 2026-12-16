'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { BrandMark } from '@/components/BrandMark';
import { SmartBudgetLink } from '@/components/SmartBudgetLink';
import { CTA_LINKS, ROUTES } from '@/lib/cta';

export function Header() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = mobileOpenPath === pathname;
  const servicesOpen = servicesOpenPath === pathname;

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(mobileOpen) : next;
    setMobileOpenPath(resolved ? pathname : null);
  };

  const setServicesOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(servicesOpen) : next;
    setServicesOpenPath(resolved ? pathname : null);
  };

  const dropdownRef = useRef<HTMLLIElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const isServiceActive =
    pathname === ROUTES.web || pathname === ROUTES.social;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (servicesOpen) setServicesOpenPath(null);
        if (mobileOpen) {
          setMobileOpenPath(null);
          mobileToggleRef.current?.focus();
        }
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpenPath(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [servicesOpen, mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-[rgba(248,250,255,0.14)] bg-[#060E20]/95 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.35)]'
          : 'border-[rgba(248,250,255,0.09)] bg-[#09152D]/92 backdrop-blur-sm'
      }`}
    >
      <div className="spectrum-bar w-full opacity-90" aria-hidden="true" />
      <div className="studio-container flex h-[calc(var(--header-height)-2px)] items-center justify-between gap-4">
        <BrandMark onClick={() => setMobileOpen(false)} />

        {/* Navegação Desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex lg:items-center lg:gap-7"
        >
          <ul className="flex items-center gap-1.5">
            <li>
              <Link
                href={ROUTES.home}
                aria-current={pathname === ROUTES.home ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center rounded px-3.5 text-[0.92rem] font-medium transition-colors ${
                  pathname === ROUTES.home
                    ? 'text-[#6DE3F0]'
                    : 'text-[#C5D3EC] hover:text-[#F8FAFF]'
                }`}
              >
                Início
              </Link>
            </li>

            {/* Submenu Serviços acessível por clique, foco e teclado */}
            <li
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                aria-controls="desktop-services-menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded px-3.5 text-[0.92rem] font-medium transition-colors ${
                  isServiceActive
                    ? 'text-[#6DE3F0]'
                    : 'text-[#C5D3EC] hover:text-[#F8FAFF]'
                }`}
              >
                <span>Serviços</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                >
                  <path
                    d="M4 6.5L8 10.5L12 6.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div
                id="desktop-services-menu"
                className={`absolute left-0 top-full pt-2 transition-all duration-200 ${
                  servicesOpen
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none -translate-y-1 opacity-0'
                }`}
              >
                <div className="w-80 rounded-lg border border-[rgba(248,250,255,0.16)] bg-[#0A1733] p-2 shadow-[0_20px_48px_rgba(0,0,0,0.5)]">
                  <Link
                    href={ROUTES.web}
                    aria-current={pathname === ROUTES.web ? 'page' : undefined}
                    onClick={() => setServicesOpen(false)}
                    className={`group flex flex-col gap-1 rounded-md p-3.5 transition-colors ${
                      pathname === ROUTES.web
                        ? 'bg-[rgba(57,123,255,0.16)]'
                        : 'hover:bg-[rgba(248,250,255,0.05)]'
                    }`}
                  >
                    <span className="flex items-center justify-between text-[0.92rem] font-semibold text-[#F8FAFF]">
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full bg-[#397BFF]"
                          aria-hidden="true"
                        />
                        Desenvolvimento Web
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[#85B5FF] transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                    <span className="pl-4 text-xs text-[#C5D3EC]">
                      Sites institucionais, landing pages, catálogos e manutenção
                    </span>
                  </Link>

                  <Link
                    href={ROUTES.social}
                    aria-current={pathname === ROUTES.social ? 'page' : undefined}
                    onClick={() => setServicesOpen(false)}
                    className={`group mt-1 flex flex-col gap-1 rounded-md p-3.5 transition-colors ${
                      pathname === ROUTES.social
                        ? 'bg-[rgba(156,124,255,0.16)]'
                        : 'hover:bg-[rgba(248,250,255,0.05)]'
                    }`}
                  >
                    <span className="flex items-center justify-between text-[0.92rem] font-semibold text-[#F8FAFF]">
                      <span className="flex items-center gap-2">
                        <span
                          className="h-2 w-2 rounded-full bg-[#9C7CFF]"
                          aria-hidden="true"
                        />
                        Gestão de Redes Sociais
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-[#CAB8FF] transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                    <span className="pl-4 text-xs text-[#C5D3EC]">
                      Planejamento, criação de peças, calendário e posicionamento
                    </span>
                  </Link>
                </div>
              </div>
            </li>

            <li>
              <Link
                href={ROUTES.about}
                aria-current={pathname === ROUTES.about ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center rounded px-3.5 text-[0.92rem] font-medium transition-colors ${
                  pathname === ROUTES.about
                    ? 'text-[#6DE3F0]'
                    : 'text-[#C5D3EC] hover:text-[#F8FAFF]'
                }`}
              >
                Sobre nós
              </Link>
            </li>

            <li>
              <Link
                href={ROUTES.contact}
                aria-current={pathname === ROUTES.contact ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center rounded px-3.5 text-[0.92rem] font-medium transition-colors ${
                  pathname === ROUTES.contact
                    ? 'text-[#6DE3F0]'
                    : 'text-[#C5D3EC] hover:text-[#F8FAFF]'
                }`}
              >
                Contato
              </Link>
            </li>
          </ul>

          <SmartBudgetLink
            href={CTA_LINKS.budgetGeneric}
            className="btn-studio btn-studio--primary"
          >
            Solicitar orçamento
            <span aria-hidden="true">→</span>
          </SmartBudgetLink>
        </nav>

        {/* Botão Menu Mobile (44x44px mínimo) */}
        <button
          ref={mobileToggleRef}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Fechar menu principal' : 'Abrir menu principal'}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded border border-[rgba(248,250,255,0.2)] bg-[rgba(248,250,255,0.04)] text-[#F8FAFF] transition-colors hover:border-[#55D9E8] lg:hidden"
        >
          <span className="sr-only">
            {mobileOpen ? 'Fechar menu principal' : 'Abrir menu principal'}
          </span>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7H20M4 12H20M4 17H14"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Painel Mobile Acessível */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Menu principal móvel"
          className="border-t border-[rgba(248,250,255,0.12)] bg-[#060E20] lg:hidden"
        >
          <div className="studio-container flex flex-col gap-1 py-5">
            <Link
              href={ROUTES.home}
              aria-current={pathname === ROUTES.home ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
              className={`flex min-h-12 items-center justify-between rounded px-3 text-base font-medium ${
                pathname === ROUTES.home
                  ? 'bg-[rgba(85,217,232,0.1)] text-[#6DE3F0]'
                  : 'text-[#F8FAFF]'
              }`}
            >
              <span>Início</span>
            </Link>

            <div className="my-1 border-y border-[rgba(248,250,255,0.09)] py-2">
              <p className="px-3 pb-1 text-xs font-semibold tracking-[0.16em] uppercase text-[#98ADD4]">
                Serviços
              </p>
              <Link
                href={ROUTES.web}
                aria-current={pathname === ROUTES.web ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-12 items-center justify-between rounded px-3 text-base font-medium ${
                  pathname === ROUTES.web
                    ? 'bg-[rgba(57,123,255,0.16)] text-[#85B5FF]'
                    : 'text-[#F8FAFF]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full bg-[#397BFF]"
                    aria-hidden="true"
                  />
                  Desenvolvimento Web
                </span>
                <span aria-hidden="true" className="text-sm text-[#85B5FF]">
                  →
                </span>
              </Link>
              <Link
                href={ROUTES.social}
                aria-current={pathname === ROUTES.social ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className={`mt-1 flex min-h-12 items-center justify-between rounded px-3 text-base font-medium ${
                  pathname === ROUTES.social
                    ? 'bg-[rgba(156,124,255,0.16)] text-[#CAB8FF]'
                    : 'text-[#F8FAFF]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full bg-[#9C7CFF]"
                    aria-hidden="true"
                  />
                  Gestão de Redes Sociais
                </span>
                <span aria-hidden="true" className="text-sm text-[#CAB8FF]">
                  →
                </span>
              </Link>
            </div>

            <Link
              href={ROUTES.about}
              aria-current={pathname === ROUTES.about ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
              className={`flex min-h-12 items-center justify-between rounded px-3 text-base font-medium ${
                pathname === ROUTES.about
                  ? 'bg-[rgba(85,217,232,0.1)] text-[#6DE3F0]'
                  : 'text-[#F8FAFF]'
              }`}
            >
              <span>Sobre nós</span>
            </Link>

            <Link
              href={ROUTES.contact}
              aria-current={pathname === ROUTES.contact ? 'page' : undefined}
              onClick={() => setMobileOpen(false)}
              className={`flex min-h-12 items-center justify-between rounded px-3 text-base font-medium ${
                pathname === ROUTES.contact
                  ? 'bg-[rgba(85,217,232,0.1)] text-[#6DE3F0]'
                  : 'text-[#F8FAFF]'
              }`}
            >
              <span>Contato</span>
            </Link>

            <div className="pt-3">
              <SmartBudgetLink
                href={CTA_LINKS.budgetGeneric}
                onNavigate={() => setMobileOpen(false)}
                className="btn-studio btn-studio--primary w-full"
              >
                Solicitar orçamento
                <span aria-hidden="true">→</span>
              </SmartBudgetLink>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
