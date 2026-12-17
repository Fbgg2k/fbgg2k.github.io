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

## Validar produção
```bash
npm run build
npm run preview
```

## Personalização obrigatória
1. Edite `src/data/portfolio.ts`: e-mail, LinkedIn, textos, experiências, projetos e links verdadeiros.
2. Substitua o bloco FF em `src/App.tsx` por sua foto. Salve a imagem em `public/images/` e use `<img src="/images/felipe.jpg" ... />`.
3. Revise datas, descrições e tecnologias para refletirem exatamente sua experiência.
4. Substitua os links provisórios pelos repositórios corretos.
5. Adicione seu currículo PDF em `public/` quando estiver pronto.

## Publicar em felipeferreira.github.io
1. Crie um repositório público chamado exatamente `felipeferreira.github.io`.
2. Envie os arquivos para a branch `main`.
3. No GitHub, abra Settings → Pages e selecione GitHub Actions como fonte.
4. A workflow `.github/workflows/deploy.yml` compila e publica a cada push em `main`.
5. Acompanhe a execução em Actions e acesse https://felipeferreira.github.io.

O Vite está configurado com `base: '/'`, adequado ao repositório de usuário `felipeferreira.github.io`.

## Estrutura
```text
src/
  components/   # Navbar, progresso de rolagem e títulos
  data/         # Conteúdo editável do portfólio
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
