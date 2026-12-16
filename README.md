# Codarte — Design & Digital (Site Institucional V2)

> **Criatividade que conecta. Tecnologia que transforma.**

Site institucional multipage da **Codarte — Design & Digital**, desenvolvido em **Next.js (App Router) + TypeScript + Tailwind CSS v4 / CSS Design Tokens**, seguindo fielmente o Brandbook V1.1 (paleta *Blue Spectrum*, tipografia `Syne` Regular + `Space Grotesk` e versões oficiais do monograma `CA`).

---

## Execução Rápida (Desenvolvimento Local)

### Pré-requisitos
- **Node.js** `20.x` ou superior (validado em `v24.21.0`)
- **npm** `10.x` ou superior

### Instalação e Inicialização

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento local (http://localhost:3000)
npm run dev
```

### Build de Produção e Validação Local

```bash
# Validar tipagem TypeScript
npm run typecheck

# Executar linter (ESLint / Core Web Vitals)
npm run lint

# Executar testes unitários (CTAs, validação do formulário e contraste WCAG AA)
npm run test

# Gerar build de produção otimizado (compatível com Vercel)
npm run build

# Servir build de produção localmente
npm run start

# Executar suíte E2E e responsiva (Playwright: 320, 375, 768, 1024 e 1440px)
npm run test:e2e
```

---

## Arquitetura Multipage e Rotas

| Rota | Página | Descrição |
|---|---|---|
| `/` | Início | Apresentação autoral da Codarte, equilíbrio entre Web e Social Media, essência `Código + Arte`, diferenciais, processo em 4 etapas e CTA direto |
| `/desenvolvimento-web` | Desenvolvimento Web | Soluções web em linguagem clara, benefícios, processo, solicitação assistida de consulta de domínio, FAQ contextual e CTA `Quero meu site` |
| `/social-media` | Gestão de Redes Sociais | Planejamento, criação, calendário editorial, gestão de perfis, modalidades flexíveis, processo, FAQ contextual e CTA `Quero melhorar minhas redes sociais` |
| `/sobre` | Sobre a Codarte | Origem do nome (`Código + Arte`), síntese das duas especialidades, compromissos do estúdio e CTA direto |
| `/contato` | Contato e Orçamento | Formulário condicional imediatamente visível (`#formulario`), pré-seleção por querystring e canais oficiais verificados |
| `/privacidade` | Política de Privacidade | Transparência sobre o fluxo real sem banco de dados ou cookies de rastreamento |

---

## Configuração Centralizada

Toda a configuração comercial, URLs e ativos oficiais estão concentrados em:

- **`src/config/site.ts`**:
  - `NEXT_PUBLIC_SITE_URL`: URL base usada em canonicals, Open Graph, JSON-LD, `robots.txt` e `sitemap.xml` (padrão: `https://codarte.vercel.app`). Quando o domínio definitivo for registrado, basta definir `NEXT_PUBLIC_SITE_URL=https://seudominio.com.br` nas variáveis de ambiente da Vercel.
  - `contact.whatsappNumber`: número oficial verificado (`5545920009200`).
  - `contact.email`: e-mail oficial verificado (`codarte.dd@gmail.com`).
  - `socialLinks`: lista tipada de redes sociais oficiais (mantida vazia até a publicação/confirmação das URLs oficiais, evitando links quebrados ou placeholders).
- **`src/lib/cta.ts`**: mapeamento central de todos os CTAs de orçamento em 1 clique para `/contato#formulario` e `/contato?servico=web|social|ambos#formulario`.
- **`src/lib/form.ts`**: regras condicionais do formulário dinâmico, validação flexível de telefone brasileiro com DDD e montagem da mensagem para o WhatsApp omitindo campos ocultos.
- **`src/data/portfolio.ts`**: estrutura tipada pronta para futura página de portfólio (`IS_PORTFOLIO_ENABLED = false`), sem exibir seção vazia ou link no menu nesta V2.

---

## Publicação Manual na Vercel (Somente Após Aprovação)

1. Revisar a página `/privacidade` e os canais em `src/config/site.ts`.
2. Configurar opcionalmente `NEXT_PUBLIC_SITE_URL` no painel da Vercel caso um domínio próprio tenha sido registrado e apontado.
3. Realizar commit e push autorizado para o repositório conectado à Vercel (framework preset: **Next.js**, comando de build padrão: `npm run build`).
