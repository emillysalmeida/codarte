'use client';

import { usePathname } from 'next/navigation';
import { buildWhatsAppUrl, ROUTES } from '@/lib/cta';

/**
 * Botão flutuante discreto para o WhatsApp oficial (spec.md Seção 7).
 * Oculto na página /contato (onde os canais oficiais já ficam visíveis ao lado do formulário)
 * para nunca competir com o botão de envio ou cobrir controles.
 */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname === ROUTES.contact) {
    return null;
  }

  const href = buildWhatsAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Vamos conversar pelo WhatsApp oficial da Codarte"
      className="fixed right-4 bottom-4 z-40 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[rgba(85,217,232,0.35)] bg-[#0A1836]/95 px-4 py-2.5 text-xs font-semibold text-[#F8FAFF] shadow-[0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#55D9E8] hover:text-[#6DE3F0] sm:right-6 sm:bottom-6"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="text-[#55D9E8]"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.23 8.23c0 4.54-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.13-1.47-.72-1.7-.81-.23-.08-.4-.13-.56.13-.17.25-.65.81-.8.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23a7.48 7.48 0 0 1-1.38-1.72c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.16.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.03 2.59c.13.16 1.78 2.72 4.31 3.81 2.53 1.09 2.53.73 2.98.68.46-.05 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.29Z" />
      </svg>
      <span className="hidden sm:inline">Vamos conversar</span>
    </a>
  );
}
