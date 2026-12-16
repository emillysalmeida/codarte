import { expect, test } from '@playwright/test';

const PUBLIC_PAGES = [
  { path: '/', expectedTitlePart: 'Codarte' },
  { path: '/desenvolvimento-web', expectedTitlePart: 'Desenvolvimento Web' },
  { path: '/social-media', expectedTitlePart: 'Gestão de Redes Sociais' },
  { path: '/sobre', expectedTitlePart: 'Sobre a Codarte' },
  { path: '/contato', expectedTitlePart: 'Contato e Orçamento' },
  { path: '/privacidade', expectedTitlePart: 'Política de Privacidade' },
] as const;

const REQUIRED_WIDTHS = [320, 375, 768, 1024, 1440] as const;

test.describe('Codarte V2 — Arquitetura Multipage, SEO e Restrições de Marca', () => {
  for (const route of PUBLIC_PAGES) {
    test(`acesso direto por URL, H1 único, metadados e restrições em ${route.path}`, async ({
      page,
    }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);

      await expect(page).toHaveTitle(new RegExp(route.expectedTitlePart, 'i'));

      // Apenas 1 H1 por página e landmarks semânticos presentes
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('header')).toHaveCount(1);
      await expect(page.locator('main')).toHaveCount(1);
      await expect(page.locator('footer')).toHaveCount(1);

      // Meta description e canonical válidos (sem domínio não registrado codarte.com.br)
      const description = await page
        .locator('meta[name="description"]')
        .getAttribute('content');
      expect(description?.length).toBeGreaterThan(30);

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute('href');
      expect(canonical).toBeTruthy();
      expect(canonical).not.toContain('codarte.com.br');

      // Verificar ausência de elementos proibidos na V2
      const bodyText = await page.locator('body').innerText();
      expect(bodyText).not.toContain('2026 · NOVO');
      expect(bodyText.toLowerCase()).not.toContain('sem robotização');
      expect(bodyText.toLowerCase()).not.toContain('codarte.com.br');

      // Portfólio não deve aparecer no menu nem como seção vazia
      await expect(
        page.locator('header nav a', { hasText: /portfólio/i }),
      ).toHaveCount(0);
    });
  }

  test('página 404 útil, proteção de .docs e rotas SEO (robots.txt e sitemap.xml)', async ({
    page,
    request,
  }) => {
    const notFoundRes = await page.goto('/pagina-inexistente-teste');
    expect(notFoundRes?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText(/não existe|mudou de lugar/i);

    const docsRes = await request.get('/.docs/spec.md');
    expect(docsRes.status()).toBe(404);

    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain('Sitemap:');
    expect(robotsText).not.toContain('codarte.com.br');

    const sitemapRes = await request.get('/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain('/desenvolvimento-web');
    expect(sitemapText).toContain('/social-media');
    expect(sitemapText).toContain('/sobre');
    expect(sitemapText).toContain('/contato');
    expect(sitemapText).not.toContain('codarte.com.br');
  });
});

test.describe('CTAs em 1 clique e Formulário Dinâmico Condicional', () => {
  test('CTA genérico leva direto ao formulário sem pré-selecionar serviço arbitrário', async ({
    page,
  }) => {
    await page.goto('/');
    await page
      .locator('main')
      .getByRole('link', { name: /Solicitar orçamento/i })
      .first()
      .click();

    await expect(page).toHaveURL(/\/contato#formulario$/);
    await expect(page.locator('#formulario')).toBeVisible();

    const checkedRadio = page.locator('input[name="servico"]:checked');
    await expect(checkedRadio).toHaveCount(0);
  });

  test('CTA Quero meu site pré-seleciona Web em 1 clique e exibe campos Web', async ({
    page,
  }) => {
    await page.goto('/desenvolvimento-web');
    await page
      .locator('main')
      .getByRole('link', { name: /Quero meu site/i })
      .first()
      .click();

    await expect(page).toHaveURL(/\/contato\?servico=web#formulario$/);
    await expect(page.locator('input[name="servico"][value="web"]')).toBeChecked();
    await expect(page.locator('#quote-tipo-site')).toBeVisible();
    await expect(page.locator('input[name="redesInteresse"]')).toHaveCount(0);
  });

  test('CTA Social Media pré-seleciona Social em 1 clique, preserva campos comuns ao trocar e envia payload limpo sem enviar mensagem real', async ({
    page,
  }) => {
    // Interceptar window.open para inspecionar URL do WhatsApp sem disparar envio externo
    await page.addInitScript(() => {
      (window as unknown as { __openedUrls: string[] }).__openedUrls = [];
      window.open = ((url?: string | URL) => {
        if (url) {
          (window as unknown as { __openedUrls: string[] }).__openedUrls.push(
            String(url),
          );
        }
        return null;
      }) as typeof window.open;
    });

    await page.goto('/social-media');
    await page
      .locator('main')
      .getByRole('link', { name: /Quero melhorar minhas redes sociais/i })
      .first()
      .click();

    await expect(page).toHaveURL(/\/contato\?servico=social#formulario$/);
    await expect(
      page.locator('input[name="servico"][value="social"]'),
    ).toBeChecked();

    // Preencher campos comuns
    await page.fill('#quote-nome', 'Carlos Mendes');
    await page.fill('#quote-empresa', 'Padaria Artesanal');
    await page.fill('#quote-whatsapp', '45991112233');
    await page.fill(
      '#quote-objetivo',
      'Organizar identidade visual e calendário mensal de conteúdo.',
    );

    // Trocar para Web temporariamente e preencher dado que depois ficará oculto
    await page.locator('input[name="servico"][value="web"]').check();
    await page.selectOption('#quote-tipo-site', 'catalogo');
    await page.locator('input[name="possuiSite"][value="sim"]').check();
    await page.fill('#quote-url-atual', 'www.siteantigooculto.exemplo');

    // Confirmar que campos comuns foram preservados e voltar para Social
    await expect(page.locator('#quote-nome')).toHaveValue('Carlos Mendes');
    await page.locator('input[name="servico"][value="social"]').check();

    // Preencher condicionais de Social
    await page
      .locator('input[name="redesInteresse"][value="Instagram"]')
      .check();
    await page.locator('input[name="possuiPerfis"][value="sim"]').check();
    await page.fill('#quote-perfil-atual', '@padariaartesanal');

    // Submeter formulário
    await page
      .getByRole('button', { name: /Continuar para o WhatsApp/i })
      .click();

    await expect(
      page.getByText(/Mensagem pronta para conclusão no WhatsApp/i),
    ).toBeVisible();

    const openedUrls = await page.evaluate(
      () => (window as unknown as { __openedUrls: string[] }).__openedUrls,
    );
    expect(openedUrls.length).toBe(1);
    expect(openedUrls[0]).toContain('https://wa.me/5545920009200?text=');

    const decodedMessage = decodeURIComponent(
      openedUrls[0].split('text=')[1] ?? '',
    );
    expect(decodedMessage).toContain('Gestão de Redes Sociais');
    expect(decodedMessage).toContain('Carlos Mendes');
    expect(decodedMessage).toContain('Padaria Artesanal');
    expect(decodedMessage).toContain('Instagram');
    expect(decodedMessage).toContain('@padariaartesanal');
    expect(decodedMessage).not.toContain('Catálogo digital');
    expect(decodedMessage).not.toContain('siteantigooculto');
  });
});

test.describe('Responsividade (320, 375, 768, 1024 e 1440px) e Menu Mobile', () => {
  for (const width of REQUIRED_WIDTHS) {
    test(`ausência de overflow horizontal em ${width}px nas páginas principais`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });

      for (const route of ['/', '/desenvolvimento-web', '/social-media', '/sobre', '/contato']) {
        await page.goto(route);
        const overflowInfo = await page.evaluate(() => {
          const clientW = document.documentElement.clientWidth;
          const scrollW = document.documentElement.scrollWidth;
          if (scrollW <= clientW) return null;
          const culprits = Array.from(document.querySelectorAll('*'))
            .filter((el) => el.getBoundingClientRect().right > clientW + 0.5)
            .map((el) => `${el.tagName}.${el.className} (${Math.round(el.getBoundingClientRect().right)}>${clientW})`)
            .slice(0, 5);
          return { clientW, scrollW, culprits };
        });
        expect(
          overflowInfo,
          `Overflow detectado em ${route} (${width}px): ${JSON.stringify(overflowInfo)}`,
        ).toBeNull();
      }
    });
  }

  test('menu mobile abre, navega para página real, fecha automaticamente e suporta tecla Escape', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');

    const toggle = page.getByRole('button', { name: /Abrir menu principal/i });
    await toggle.click();
    await expect(page.locator('#mobile-navigation')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-navigation')).toHaveCount(0);

    await toggle.click();
    await page
      .locator('#mobile-navigation')
      .getByRole('link', { name: 'Desenvolvimento Web' })
      .click();

    await expect(page).toHaveURL('/desenvolvimento-web');
    await expect(page.locator('#mobile-navigation')).toHaveCount(0);
  });

  test('navegação por teclado (skip-link, foco visível), voltar/avançar e prefers-reduced-motion', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    // Primeiro Tab foca o skip-link visível
    await page.keyboard.press('Tab');
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toBeFocused();

    // Verifica que prefers-reduced-motion desativa scroll-behavior: smooth
    const scrollBehavior = await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    );
    expect(scrollBehavior).toBe('auto');

    // Navegação real multipage + histórico Voltar / Avançar + Reload
    await page.goto('/sobre');
    await expect(page).toHaveURL('/sobre');
    await page.goto('/contato');
    await expect(page).toHaveURL('/contato');

    await page.goBack();
    await expect(page).toHaveURL('/sobre');
    await page.goForward();
    await expect(page).toHaveURL('/contato');
    await page.reload();
    await expect(page.locator('#formulario')).toBeVisible();
  });

  test('captura screenshots de validação visual em Desktop (1440px) e Mobile (375px)', async ({
    page,
  }) => {
    const outDir = process.env.SCREENSHOT_DIR || 'test-results/screenshots';

    const targets = [
      { slug: 'home', path: '/' },
      { slug: 'web', path: '/desenvolvimento-web' },
      { slug: 'social', path: '/social-media' },
      { slug: 'sobre', path: '/sobre' },
      { slug: 'contato', path: '/contato?servico=ambos#formulario' },
    ];

    for (const target of targets) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(target.path, { waitUntil: 'networkidle' });
      await page.screenshot({
        path: `${outDir}/${target.slug}-desktop-1440.png`,
        fullPage: true,
      });

      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto(target.path, { waitUntil: 'networkidle' });
      await page.screenshot({
        path: `${outDir}/${target.slug}-mobile-375.png`,
        fullPage: true,
      });
    }
  });
});
