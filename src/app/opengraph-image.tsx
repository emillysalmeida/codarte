import { ImageResponse } from 'next/og';
import { SITE_CONFIG } from '@/config/site';

export const dynamic = 'force-static';

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.signature} | ${SITE_CONFIG.slogan}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 84px',
          backgroundColor: '#09152D',
          backgroundImage:
            'radial-gradient(circle at 88% 18%, rgba(57, 123, 255, 0.25), transparent 50%), radial-gradient(circle at 82% 84%, rgba(156, 124, 255, 0.22), transparent 52%)',
          color: '#F8FAFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontSize: 44,
                letterSpacing: '-0.04em',
                color: '#F8FAFF',
              }}
            >
              codarte
            </span>
            <span
              style={{
                fontSize: 15,
                letterSpacing: '0.28em',
                color: '#55D9E8',
                marginTop: 6,
              }}
            >
              DESIGN &amp; DIGITAL
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              padding: '10px 20px',
              borderRadius: 6,
              border: '1px solid rgba(248, 250, 255, 0.2)',
              fontSize: 16,
              letterSpacing: '0.16em',
              color: '#C5D3EC',
            }}
          >
            CÓDIGO + ARTE
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 920 }}>
          <div
            style={{
              width: 120,
              height: 4,
              borderRadius: 4,
              background: 'linear-gradient(90deg, #397BFF 0%, #9C7CFF 55%, #55D9E8 100%)',
              marginBottom: 28,
            }}
          />
          <div
            style={{
              fontSize: 60,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: '#F8FAFF',
            }}
          >
            Criatividade que conecta. Tecnologia que transforma.
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 24,
              color: '#C5D3EC',
              lineHeight: 1.45,
            }}
          >
            Desenvolvimento Web e Gestão de Redes Sociais para fortalecer a presença digital do seu negócio.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 28,
            fontSize: 18,
            color: '#6DE3F0',
          }}
        >
          <span>• Desenvolvimento Web</span>
          <span>• Gestão de Redes Sociais</span>
          <span>• Estratégia Digital</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
