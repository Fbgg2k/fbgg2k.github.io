# Felipe Ferreira — Portfólio

Starter de portfólio com React, TypeScript, Vite, Tailwind CSS v4 e Motion.

## Requisitos
- Node.js 22 (recomendado)
- npm e Git

## Executar localmente
```bash
npm install
npm run dev
```
Acesse `http://localhost:5173`.

## Idiomas
O portfólio oferece português do Brasil e inglês pelo seletor de bandeira na navegação. A escolha fica salva no navegador; textos gerais estão em `src/data/translations.ts` e as traduções de experiências e projetos em `src/data/portfolio.ts`.

## Validar produção
```bash
npm run build
npm run preview
```

## Felipe AI

O widget usa um Cloudflare Worker separado. Para desenvolvimento local, copie `.env.example` para `.env.local` e configure a Site Key pública do Turnstile. Inicie o Worker em `felipe-ai-worker` com `npm run dev` e o portfólio com `npm run dev`.

Nunca coloque `GEMINI_API_KEY` nem `TURNSTILE_SECRET_KEY` no frontend. Essas secrets pertencem somente ao Worker, em `.dev.vars` local ou como Cloudflare Secrets em produção. Para publicar o frontend, configure `VITE_FELIPE_AI_API_URL` e `VITE_TURNSTILE_SITE_KEY` como GitHub Actions Variables do repositório.

## Personalização obrigatória
1. Edite `src/data/portfolio.ts`: e-mail, LinkedIn, textos, experiências, projetos e links verdadeiros.
2. Substitua o bloco FF em `src/App.tsx` por sua foto. Salve a imagem em `public/images/` e use `<img src="/images/felipe.jpg" ... />`.
3. Revise datas, descrições e tecnologias para refletirem exatamente sua experiência.
4. Substitua os links provisórios pelos repositórios corretos.
5. Adicione seu currículo PDF em `public/` quando estiver pronto.

## Publicar no GitHub Pages
1. Envie os arquivos para a branch `main`.
2. No GitHub, abra Settings → Pages e selecione GitHub Actions como fonte.
3. A workflow `.github/workflows/deploy.yml` compila e publica a cada push em `main`.
4. Acompanhe a execução em Actions e acesse https://fbgg2k.github.io/felipeferreira.github.io/.

Como o repositório pertence ao usuário `Fbgg2k`, o Vite está configurado com `base: '/felipeferreira.github.io/'`, adequado ao site de projeto.

## Estrutura
```text
src/
  components/   # Navbar, progresso de rolagem e títulos
  data/         # Conteúdo do portfólio e traduções
  App.tsx
  main.tsx
  styles.css
public/
  images/
.github/workflows/deploy.yml
```

## Próximas tarefas
- [ ] Validar conteúdo e links
- [ ] Adicionar fotografia e currículo
- [ ] Conferir responsividade e acessibilidade
- [ ] Testar build de produção
- [ ] Publicar no GitHub Pages
