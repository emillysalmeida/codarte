import Image from 'next/image';
import Link from 'next/link';
import { SITE_CONFIG } from '@/config/site';
import { ROUTES } from '@/lib/cta';

interface BrandMarkProps {
  variant?: 'on-dark' | 'on-light';
  size?: 'sm' | 'md';
  className?: string;
  onClick?: () => void;
}

/**
 * Assinatura oficial Codarte — Design & Digital (Brandbook V1.1 p. 04-06).
 * Preserva proporções, traços e área de respiro mínima (>= 15% da altura do símbolo).
 */
export function BrandMark({
  variant = 'on-dark',
  size = 'md',
  className = '',
  onClick,
}: BrandMarkProps) {
  const logoSrc =
    variant === 'on-light'
      ? SITE_CONFIG.logos.gradientOnLight
      : SITE_CONFIG.logos.gradientOnDark;

  const iconDimension = size === 'sm' ? 36 : 42;

  return (
    <Link
      href={ROUTES.home}
      onClick={onClick}
      aria-label="Codarte — Design & Digital (Ir para o início)"
      className={`group inline-flex items-center gap-3.5 py-1.5 pr-2 ${className}`}
    >
      <span
        className="relative flex shrink-0 items-center justify-center p-1"
        aria-hidden="true"
      >
        <Image
          src={logoSrc}
          alt=""
          width={iconDimension}
          height={Math.round(iconDimension * (554 / 626))}
          priority
          className="h-auto w-auto transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.5rem] tracking-[-0.04em] ${
            variant === 'on-light' ? 'text-[#09152D]' : 'text-[#F8FAFF]'
          }`}
        >
          {SITE_CONFIG.wordmark}
        </span>
        <span
          className={`mt-1 text-[0.58rem] font-medium tracking-[0.26em] uppercase ${
            variant === 'on-light' ? 'text-[#183FA5]' : 'text-[#6DE3F0]'
          }`}
        >
          {SITE_CONFIG.signature}
        </span>
      </span>
    </Link>
  );
}
