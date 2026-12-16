import Image from 'next/image';
import { SITE_CONFIG } from '@/config/site';

/**
 * Ilustrações vetoriais conceituais originais da Codarte V2.
 * Representam "Código + Arte" por meio de geometria fina, proporção editorial
 * e curvas caligráficas derivadas do monograma oficial — sem mockups genéricos
 * ou domínios fictícios (spec.md Seção 4).
 */

export function HeroStudioCanvas() {
  return (
    <div
      className="relative mx-auto w-full max-w-[33rem]"
      aria-hidden="true"
    >
      <div className="relative overflow-hidden rounded-xl border border-[rgba(248,250,255,0.16)] bg-[#0B1A38] p-4 shadow-[0_28px_64px_rgba(0,0,0,0.45)] sm:p-8">
        {/* Barra técnica de coordenadas editoriais */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(248,250,255,0.1)] pb-3.5 text-[0.65rem] font-medium tracking-[0.15em] uppercase text-[#98ADD4]">
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#55D9E8]" />
            ESTÚDIO CRIATIVO DIGITAL
          </span>
          <span>CÓDIGO × ARTE</span>
        </div>

        {/* Composição vetorial autoral: Grid Arquitetônico + Curvas Orgânicas + Monograma Oficial */}
        <div className="relative my-6 aspect-[5/4] w-full">
          <svg
            viewBox="0 0 460 368"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
          >
            <defs>
              <linearGradient
                id="heroSpectrum"
                x1="32"
                y1="320"
                x2="428"
                y2="48"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#397BFF" />
                <stop offset="55%" stopColor="#9C7CFF" />
                <stop offset="100%" stopColor="#55D9E8" />
              </linearGradient>
              <linearGradient
                id="heroRibbonSoft"
                x1="40"
                y1="80"
                x2="420"
                y2="290"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#397BFF" stopOpacity="0.24" />
                <stop offset="55%" stopColor="#9C7CFF" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#55D9E8" stopOpacity="0.25" />
              </linearGradient>
            </defs>

            {/* Eixos modulares de Código (geometria fina) */}
            <rect
              x="24"
              y="20"
              width="412"
              height="328"
              rx="6"
              stroke="rgba(248,250,255,0.1)"
              strokeWidth="1"
            />
            <line
              x1="162"
              y1="20"
              x2="162"
              y2="348"
              stroke="rgba(57,123,255,0.2)"
              strokeDasharray="3 5"
            />
            <line
              x1="298"
              y1="20"
              x2="298"
              y2="348"
              stroke="rgba(156,124,255,0.2)"
              strokeDasharray="3 5"
            />
            <line
              x1="24"
              y1="184"
              x2="436"
              y2="184"
              stroke="rgba(248,250,255,0.1)"
            />

            {/* Marcas de registro (+) */}
            <path
              d="M158 184H166M162 180V188M294 184H302M298 180V188"
              stroke="#55D9E8"
              strokeWidth="1.2"
            />

            {/* Proporção harmônica (círculos concêntricos) */}
            <circle
              cx="230"
              cy="184"
              r="118"
              stroke="rgba(248,250,255,0.12)"
              strokeWidth="1"
            />
            <circle
              cx="230"
              cy="184"
              r="82"
              stroke="url(#heroSpectrum)"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />

            {/* Traço fluido de Arte (curvas Bézier inspiradas no monograma CA) */}
            <path
              d="M36 282C108 282 134 92 226 92C318 92 332 264 424 134"
              stroke="url(#heroRibbonSoft)"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M36 282C108 282 134 92 226 92C318 92 332 264 424 134"
              stroke="url(#heroSpectrum)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M52 118C134 156 176 266 266 254C336 244 374 178 416 198"
              stroke="#9C7CFF"
              strokeOpacity="0.45"
              strokeWidth="1.25"
              strokeLinecap="round"
            />

            {/* Nós vetoriais (âncoras de Bézier) */}
            <rect
              x="222"
              y="88"
              width="8"
              height="8"
              fill="#09152D"
              stroke="#55D9E8"
              strokeWidth="1.5"
            />
            <circle cx="424" cy="134" r="4.5" fill="#55D9E8" />
            <circle cx="36" cy="282" r="4.5" fill="#397BFF" />
          </svg>

          {/* Medalhão central com o monograma oficial aprovado */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[rgba(248,250,255,0.2)] bg-[#09152D]/92 p-5 shadow-[0_14px_38px_rgba(6,14,32,0.8)] backdrop-blur-sm sm:h-32 sm:w-32">
              <Image
                src={SITE_CONFIG.logos.gradientOnDark}
                alt=""
                width={76}
                height={67}
                priority
                className="h-auto w-16 sm:w-[4.5rem]"
              />
            </div>
          </div>
        </div>

        {/* Rodapé conceitual equilibrando as duas disciplinas */}
        <div className="grid grid-cols-1 gap-2.5 border-t border-[rgba(248,250,255,0.1)] pt-4 min-[400px]:grid-cols-2 sm:gap-3">
          <div className="rounded border border-[rgba(57,123,255,0.25)] bg-[rgba(57,123,255,0.08)] px-3.5 py-2.5">
            <span className="block text-[0.65rem] font-semibold tracking-[0.16em] uppercase text-[#85B5FF]">
              01 · Web
            </span>
            <span className="mt-0.5 block text-xs font-medium text-[#F8FAFF]">
              Arquitetura &amp; performance
            </span>
          </div>
          <div className="rounded border border-[rgba(156,124,255,0.28)] bg-[rgba(156,124,255,0.09)] px-3.5 py-2.5">
            <span className="block text-[0.65rem] font-semibold tracking-[0.16em] uppercase text-[#CAB8FF]">
              02 · Social Media
            </span>
            <span className="mt-0.5 block text-xs font-medium text-[#F8FAFF]">
              Direção visual &amp; presença
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebArchitectureIllustration() {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-[rgba(57,123,255,0.26)] bg-[#0B1B3B] p-5 sm:p-7"
      aria-hidden="true"
    >
      <div className="mb-4 flex items-center justify-between text-[0.68rem] font-medium tracking-[0.16em] uppercase text-[#85B5FF]">
        <span>ESTRUTURA · RESPONSIVIDADE · CONVERSÃO</span>
        <span>WEB</span>
      </div>
      <svg
        viewBox="0 0 480 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="webStroke" x1="20" y1="20" x2="450" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#397BFF" />
            <stop offset="100%" stopColor="#55D9E8" />
          </linearGradient>
        </defs>

        {/* Grid técnico de fundo */}
        <path
          d="M20 50H460M20 140H460M20 230H460M130 20V260M240 20V260M350 20V260"
          stroke="rgba(248,250,255,0.06)"
          strokeWidth="1"
        />

        {/* Quadro Desktop Editorial */}
        <rect
          x="32"
          y="30"
          width="292"
          height="196"
          rx="8"
          fill="#09152D"
          stroke="url(#webStroke)"
          strokeWidth="1.4"
        />
        <line
          x1="32"
          y1="58"
          x2="324"
          y2="58"
          stroke="rgba(248,250,255,0.14)"
        />
        <circle cx="50" cy="44" r="3" fill="#397BFF" />
        <circle cx="62" cy="44" r="3" fill="#55D9E8" />
        <line
          x1="210"
          y1="44"
          x2="304"
          y2="44"
          stroke="rgba(248,250,255,0.22)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Hierarquia tipográfica conceitual + eixo de leitura */}
        <path
          d="M56 88H198M56 106H164"
          stroke="#F8FAFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M56 128H212M56 142H184"
          stroke="rgba(197,211,236,0.5)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Ponto focal de conversão */}
        <rect
          x="56"
          y="166"
          width="94"
          height="28"
          rx="4"
          fill="rgba(57,123,255,0.22)"
          stroke="#55D9E8"
          strokeWidth="1.3"
        />
        <path
          d="M74 180H132"
          stroke="#55D9E8"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Diagrama geométrico lateral dentro do canvas */}
        <circle
          cx="266"
          cy="136"
          r="34"
          stroke="#397BFF"
          strokeWidth="1.3"
          strokeDasharray="4 4"
        />
        <path
          d="M244 156L266 112L288 156Z"
          stroke="#55D9E8"
          strokeWidth="1.4"
        />

        {/* Quadro Mobile Responsivo sobreposto */}
        <rect
          x="338"
          y="64"
          width="110"
          height="188"
          rx="12"
          fill="#0D1E3D"
          stroke="#55D9E8"
          strokeWidth="1.4"
        />
        <line
          x1="376"
          y1="78"
          x2="410"
          y2="78"
          stroke="rgba(248,250,255,0.3)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M356 106H426M356 120H404"
          stroke="#F8FAFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect
          x="356"
          y="142"
          width="74"
          height="46"
          rx="4"
          stroke="rgba(57,123,255,0.55)"
          fill="rgba(57,123,255,0.1)"
        />
        <rect
          x="356"
          y="204"
          width="74"
          height="24"
          rx="4"
          fill="#55D9E8"
          fillOpacity="0.22"
          stroke="#55D9E8"
        />

        {/* Arco conectando experiência Desktop -> Mobile */}
        <path
          d="M150 180C214 236 286 242 356 216"
          stroke="#55D9E8"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
      </svg>
    </div>
  );
}

export function SocialEditorialIllustration() {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-[rgba(156,124,255,0.3)] bg-[#0E1B3D] p-5 sm:p-7"
      aria-hidden="true"
    >
      <div className="mb-4 flex items-center justify-between text-[0.68rem] font-medium tracking-[0.16em] uppercase text-[#CAB8FF]">
        <span>NARRATIVA · CALENDÁRIO · POSICIONAMENTO</span>
        <span>SOCIAL MEDIA</span>
      </div>
      <svg
        viewBox="0 0 480 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="socialStroke" x1="30" y1="240" x2="450" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9C7CFF" />
            <stop offset="100%" stopColor="#55D9E8" />
          </linearGradient>
        </defs>

        {/* Onda contínua de cadência editorial */}
        <path
          d="M20 212C96 212 122 82 204 82C286 82 304 206 384 136C418 106 440 88 462 90"
          stroke="rgba(156,124,255,0.22)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M20 212C96 212 122 82 204 82C286 82 304 206 384 136C418 106 440 88 462 90"
          stroke="url(#socialStroke)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Prancha Editorial 01 — Direção Visual (proporção 4:5) */}
        <rect
          x="38"
          y="42"
          width="122"
          height="154"
          rx="8"
          fill="#09152D"
          stroke="#9C7CFF"
          strokeWidth="1.4"
        />
        <circle
          cx="99"
          cy="102"
          r="30"
          fill="rgba(156,124,255,0.16)"
          stroke="#CAB8FF"
          strokeWidth="1.2"
        />
        <path
          d="M62 154H136M62 170H112"
          stroke="#F8FAFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Prancha Editorial 02 — Calendário & Ritmo */}
        <rect
          x="182"
          y="66"
          width="132"
          height="164"
          rx="8"
          fill="#0B1936"
          stroke="url(#socialStroke)"
          strokeWidth="1.4"
        />
        <line x1="182" y1="96" x2="314" y2="96" stroke="rgba(248,250,255,0.14)" />
        <circle cx="202" cy="81" r="4" fill="#9C7CFF" />
        <path d="M216 81H276" stroke="#CAB8FF" strokeWidth="2" strokeLinecap="round" />
        {/* Matriz de ritmo semanal */}
        <rect x="200" y="112" width="26" height="26" rx="4" fill="rgba(156,124,255,0.26)" stroke="#9C7CFF" />
        <rect x="235" y="112" width="26" height="26" rx="4" fill="rgba(85,217,232,0.2)" stroke="#55D9E8" />
        <rect x="270" y="112" width="26" height="26" rx="4" stroke="rgba(248,250,255,0.22)" />
        <rect x="200" y="148" width="26" height="26" rx="4" stroke="rgba(248,250,255,0.22)" />
        <rect x="235" y="148" width="26" height="26" rx="4" fill="rgba(156,124,255,0.26)" stroke="#9C7CFF" />
        <rect x="270" y="148" width="26" height="26" rx="4" fill="rgba(85,217,232,0.2)" stroke="#55D9E8" />
        <path d="M200 198H296" stroke="rgba(248,250,255,0.35)" strokeWidth="2" strokeLinecap="round" />

        {/* Prancha Editorial 03 — Leitura de Indicadores */}
        <rect
          x="336"
          y="46"
          width="112"
          height="148"
          rx="8"
          fill="#09152D"
          stroke="#55D9E8"
          strokeWidth="1.3"
        />
        <path
          d="M356 152L378 126L398 136L426 94"
          stroke="#55D9E8"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="426" cy="94" r="4" fill="#55D9E8" />
        <path
          d="M356 70H412M356 172H428"
          stroke="rgba(197,211,236,0.45)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function CodePlusArtDualityIllustration() {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-[rgba(248,250,255,0.15)] bg-[#0B1A38] p-6 sm:p-8"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 520 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
      >
        <defs>
          <linearGradient id="dualityGrad" x1="40" y1="130" x2="480" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#397BFF" />
            <stop offset="50%" stopColor="#9C7CFF" />
            <stop offset="100%" stopColor="#55D9E8" />
          </linearGradient>
        </defs>

        {/* Lado Esquerdo: Geometria Ortogonal (Código) */}
        <rect x="28" y="36" width="180" height="188" rx="4" stroke="rgba(57,123,255,0.38)" />
        <path
          d="M28 83H208M28 130H208M28 177H208M88 36V224M148 36V224"
          stroke="rgba(57,123,255,0.2)"
        />
        <rect x="84" y="126" width="8" height="8" fill="#397BFF" />
        <rect x="144" y="79" width="8" height="8" fill="#55D9E8" />

        {/* Lado Direito: Curvas Harmônicas (Arte) */}
        <circle cx="402" cy="130" r="88" stroke="rgba(156,124,255,0.35)" />
        <circle cx="374" cy="130" r="58" stroke="rgba(85,217,232,0.35)" />
        <path
          d="M314 188C348 92 426 64 476 138"
          stroke="#9C7CFF"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Ponte central de convergência */}
        <path
          d="M88 130C184 130 220 66 260 130C300 194 338 130 432 130"
          stroke="url(#dualityGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle
          cx="260"
          cy="130"
          r="34"
          fill="#09152D"
          stroke="url(#dualityGrad)"
          strokeWidth="1.8"
        />
        <text
          x="260"
          y="136"
          textAnchor="middle"
          fill="#F8FAFF"
          fontSize="16"
          fontWeight="500"
          letterSpacing="0.08em"
        >
          C+A
        </text>
      </svg>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(248,250,255,0.1)] pt-4 text-xs text-[#C5D3EC]">
        <span className="font-medium text-[#85B5FF]">Código · Estrutura &amp; clareza</span>
        <span className="font-medium text-[#CAB8FF]">Arte · Expressão &amp; identidade</span>
      </div>
    </div>
  );
}
