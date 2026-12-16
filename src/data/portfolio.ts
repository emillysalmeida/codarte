/**
 * Estrutura preparada para uma futura página de portfólio da Codarte (spec.md Seção 3).
 *
 * IMPORTANTE (V2):
 * - Não publicar portfólio vazio, projetos fictícios ou avisos de ausência de clientes.
 * - Manter IS_PORTFOLIO_ENABLED = false até que projetos reais autorizados estejam cadastrados.
 */

export interface PortfolioCase {
  slug: string;
  title: string;
  clientSegment: string;
  category: 'web' | 'social' | 'ambos';
  summary: string;
  coverImage: string;
  liveUrl?: string;
}

export const IS_PORTFOLIO_ENABLED = false;

export const PORTFOLIO_CASES: readonly PortfolioCase[] = [];
