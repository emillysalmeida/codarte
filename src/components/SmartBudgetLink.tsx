'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { MouseEvent, ReactNode } from 'react';
import { ROUTES } from '@/lib/cta';

interface SmartBudgetLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
  ariaLabel?: string;
}

/**
 * Garante conversão direta em 1 clique para #formulario (spec.md Seção 7).
 * Se o usuário já estiver em /contato e o link apontar para /contato#formulario
 * (sem troca de serviço), faz scroll suave + foco imediato no formulário.
 */
export function SmartBudgetLink({
  href,
  className = '',
  children,
  onNavigate,
  ariaLabel,
}: SmartBudgetLinkProps) {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();

    if (pathname === ROUTES.contact && href.startsWith('/contato')) {
      const hasQuery = href.includes('?');
      if (!hasQuery) {
        event.preventDefault();
        const formSection = document.getElementById('formulario');
        if (formSection) {
          formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const firstInteractive = formSection.querySelector<HTMLElement>(
            'input, select, textarea, button',
          );
          firstInteractive?.focus({ preventScroll: true });
        }
      }
    }
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </Link>
  );
}
