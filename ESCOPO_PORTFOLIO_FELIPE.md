# Escopo do Projeto — Portfólio Profissional de Felipe Ferreira

**Projeto:** `felipeferreira.github.io`  
**Tipo:** Site pessoal / portfólio de desenvolvedor  
**Objetivo:** apresentar perfil, competências, experiências, projetos e canais de contato em uma experiência responsiva, rápida, acessível e visualmente marcante.  
**Referência visual e de interação:** [Larissa Braga — larissabraga.dev](https://larissabraga.dev/)

> **Nota sobre a análise da referência:** o site de referência é renderizado no navegador por JavaScript e o conteúdo HTML acessível na consulta não expôs sua implementação. Portanto, não é correto afirmar que conhecemos a stack exata utilizada por ele. Este documento especifica uma arquitetura recomendada para reproduzir uma experiência de qualidade semelhante — com navegação fluida, microinterações, animações e seções dinâmicas — sem copiar identidade visual, textos ou código.

---

## 1. Visão do produto

Construir um portfólio que funcione como cartão de visitas técnico e vitrine de projetos. A primeira tela deve comunicar rapidamente:

- Quem é Felipe Ferreira e qual é seu foco profissional.
- Quais tecnologias domina ou está estudando.
- Que tipo de problema consegue resolver.
- Quais projetos demonstram suas competências.
- Como entrar em contato ou acessar currículo e repositórios.

### Direção visual sugerida

- Estética contemporânea de engenharia de software: minimalista, editorial e tecnológica.
- Tema escuro como padrão, com opção de alternância para tema claro.
- Tipografia forte para títulos e fonte altamente legível para textos e código.
- Paleta inicial sugerida: fundo grafite/preto azulado, superfícies em tons próximos, texto claro e uma cor de destaque (ciano, violeta ou verde-lima). Validar a paleta antes da implementação.
- Elementos gráficos discretos: grid, gradientes, linhas, indicadores e detalhes inspirados em interfaces de desenvolvimento.
- Animações curtas e intencionais; evitar efeitos que prejudiquem leitura, desempenho ou acessibilidade.

## 2. Perfil e conteúdo inicial

O conteúdo deve ser verdadeiro e revisado antes da publicação. Base inicial para edição:

- **Nome:** Felipe Ferreira.
- **Posicionamento:** Desenvolvedor Full Stack em formação / Desenvolvedor de Software.
- **Formação:** Bacharelado em Engenharia de Software; Técnico em Desenvolvimento de Sistemas.
- **Tecnologias e conhecimentos a apresentar, conforme experiência real:** JavaScript, Python, React, Node.js, Java, C#, .NET, HTML, CSS, SQL, MongoDB, MySQL, Git e APIs REST.
- **Interesses:** desenvolvimento web, soluções úteis, qualidade de software e aprendizado contínuo.

Não apresentar todas as tecnologias como domínio avançado. Classificar competências, por exemplo, em **Experiência prática**, **Conhecimentos** e **Em desenvolvimento**. Confirmar datas, instituições, cargos, links e descrições antes de publicar.

## 3. Stack tecnológica recomendada

| Camada | Tecnologia | Responsabilidade |
|---|---|---|
| Linguagem | TypeScript | Tipagem, manutenção e redução de erros |
| Interface | React | Componentes reutilizáveis e interface interativa |
| Build/dev server | Vite | Ambiente de desenvolvimento e geração da versão de produção |
| Estilos | Tailwind CSS | Layout responsivo e consistência visual |
| Animações | Framer Motion (Motion) | Entradas, transições, hover e animações vinculadas à rolagem |
| Animações avançadas (opcional) | GSAP + ScrollTrigger | Sequências complexas e timelines controladas por scroll |
| Ícones | Lucide React | Ícones consistentes e leves |
| Conteúdo | Arquivos TypeScript/JSON locais | Dados de projetos, habilidades e experiências sem backend |
| Formulário | FormSubmit ou serviço equivalente (opcional) | Receber mensagens sem criar backend próprio |
| Qualidade | ESLint + Prettier | Padronização e análise estática |
| Testes | Vitest + React Testing Library | Testes de componentes e funções |
| E2E (opcional) | Playwright | Testes dos fluxos principais no navegador |
| Hospedagem | GitHub Pages | Publicação estática gratuita em `felipeferreira.github.io` |
| CI/CD | GitHub Actions | Build, validações e publicação automatizada |

### Por que essa combinação?

React e TypeScript permitem criar componentes organizados e interativos. Vite oferece um fluxo simples de desenvolvimento e build. Tailwind acelera a construção responsiva. Motion cobre a maior parte das animações sem exigir uma engine complexa. GSAP deve entrar apenas se houver uma interação que realmente precise dele. Three.js não é recomendado na primeira versão: experiências 3D podem aumentar bastante o peso e o custo de manutenção.

### Dependências iniciais sugeridas

```bash
npm create vite@latest portfolio-felipe -- --template react-ts
cd portfolio-felipe
npm install
npm install lucide-react framer-motion
npm install -D tailwindcss @tailwindcss/vite prettier eslint
```

A configuração exata do Tailwind deve seguir a versão instalada e sua documentação vigente. Não misturar instruções de versões diferentes.

## 4. Mapa do site e seções

### 4.1 Header / navegação

- Logo textual ou monograma `FF`.
- Links: Início, Sobre, Habilidades, Experiência, Projetos e Contato.
- Menu responsivo para dispositivos móveis.
- Header fixo ou sticky com fundo translúcido após a rolagem.
- Indicador da seção ativa durante a navegação.
- Botão de tema claro/escuro.
- CTA para baixar currículo em PDF.

### 4.2 Hero — apresentação principal

- Saudação curta e nome em destaque.
- Título profissional objetivo.
- Texto de apresentação de duas ou três linhas.
- CTAs: **Ver projetos**, **Entrar em contato** e, se desejado, **Baixar currículo**.
- Links para GitHub e LinkedIn.
- Elemento visual autoral: retrato profissional, avatar/monograma ou composição abstrata. Usar foto apenas se houver uma imagem adequada e autorização de uso.
- Animação inicial discreta de texto e elementos.

### 4.3 Sobre

- Resumo da trajetória e objetivos profissionais.
- Formação acadêmica e técnica.
- Interesses e princípios de trabalho: responsabilidade, qualidade, colaboração e aprendizado.
- Evitar textos longos; priorizar parágrafos curtos.

### 4.4 Habilidades / Tech stack

Organizar por categorias:

- Front-end: HTML, CSS, JavaScript, TypeScript, React.
- Back-end: Node.js, Python, Java, C#/.NET e APIs REST.
- Banco de dados: MySQL, MongoDB e SQLite, conforme projetos demonstráveis.
- Ferramentas: Git, GitHub, Linux, Docker e ferramentas efetivamente utilizadas.

Exibir tags, ícones ou cards. Barras percentuais de proficiência são opcionais e devem ser evitadas se não houver critério objetivo. Preferir níveis descritivos e links para projetos que comprovem o uso.

### 4.5 Experiência

- Linha do tempo vertical ou cards cronológicos.
- Empresa/instituição, função, período e resumo das responsabilidades.
- Destacar resultados e tecnologias utilizadas quando forem verificáveis.
- Separar experiência profissional, formação e cursos quando necessário.

### 4.6 Projetos em destaque

Cada projeto deve conter:

- Nome e imagem/capa.
- Problema ou objetivo do projeto.
- Descrição curta da solução.
- Stack utilizada.
- Principais funcionalidades implementadas.
- Link para demonstração, quando disponível.
- Link para repositório GitHub.
- Status: concluído, em desenvolvimento ou estudo.

Sugestão de projetos para avaliar como conteúdo: e-commerce, gerenciador de tarefas, aplicações com React e APIs, projetos Python/Flask, dashboards/BI e desafios técnicos. Só publicar projetos que possam ser apresentados publicamente; remover credenciais, dados pessoais e informações de clientes.

Interações: filtros por tecnologia/categoria, hover nos cards, modal ou página de detalhes e transição suave entre estados.

### 4.7 Formação e certificações

- Curso, instituição, período e status.
- Certificações com link de validação quando houver.
- Cursos relevantes e trilhas concluídas.

### 4.8 Contato

- E-mail profissional visível como alternativa ao formulário.
- Links para LinkedIn e GitHub.
- Formulário com nome, e-mail, assunto e mensagem (opcional).
- Validação de campos, estados de envio e mensagem de sucesso/erro.
- Proteção antispam fornecida pelo serviço escolhido.
- Não armazenar chaves privadas ou tokens no frontend.

### 4.9 Footer

- Nome, ano dinâmico e links sociais.
- Link para voltar ao topo.
- Créditos discretos e indicação de tecnologias, se desejado.

## 5. Catálogo de interações e animações

| ID | Interação | Comportamento esperado | Prioridade |
|---|---|---|---|
| INT-01 | Rolagem suave | Navegar até âncoras sem salto brusco | Alta |
| INT-02 | Header dinâmico | Alterar fundo/sombra após rolagem | Média |
| INT-03 | Seção ativa | Destacar item correspondente à seção visível | Média |
| INT-04 | Entrada de conteúdo | Revelar elementos ao entrar na viewport | Alta |
| INT-05 | Hover de cards | Elevação, borda ou brilho sutil | Média |
| INT-06 | Filtro de projetos | Filtrar cards sem recarregar a página | Alta |
| INT-07 | Detalhes do projeto | Abrir modal acessível ou página de detalhe | Média |
| INT-08 | Tema | Alternar claro/escuro e manter preferência | Média |
| INT-09 | Menu mobile | Abrir/fechar e fechar após seleção | Alta |
| INT-10 | Botão copiar e-mail | Copiar endereço e informar resultado | Baixa |
| INT-11 | Formulário | Validar, enviar e apresentar feedback | Média |
| INT-12 | Voltar ao topo | Exibir botão após rolagem | Baixa |
| INT-13 | Microinterações | Feedback em botões, links e ícones | Média |
| INT-14 | Respeito a movimento reduzido | Reduzir/desativar animações quando solicitado pelo sistema | Alta |

**Regras para animação:** manter transições geralmente entre 150 e 500 ms; evitar animação constante sem função; não animar grandes áreas de texto; respeitar `prefers-reduced-motion`; garantir que o conteúdo continue acessível se a animação não executar.

## 6. Requisitos funcionais

- RF-01: O site deve apresentar as seções definidas neste escopo.
- RF-02: O usuário deve navegar pelas seções pelo menu e pelos CTAs.
- RF-03: O menu deve adaptar-se a telas pequenas.
- RF-04: O usuário deve alternar entre tema claro e escuro.
- RF-05: O usuário deve visualizar habilidades agrupadas por categoria.
- RF-06: O usuário deve filtrar os projetos por categoria/tecnologia.
- RF-07: Cada projeto deve oferecer links válidos para demonstração e/ou repositório.
- RF-08: O usuário deve acessar currículo em PDF, se disponibilizado.
- RF-09: O usuário deve acessar os canais de contato.
- RF-10: O formulário, se implementado, deve validar os campos e apresentar retorno de envio.
- RF-11: O site deve exibir corretamente links externos e abrir destinos com segurança.
- RF-12: Preferências de tema podem persistir localmente no navegador.

## 7. Requisitos não funcionais

- RNF-01: Layout responsivo a partir de 320 px de largura.
- RNF-02: Compatibilidade com versões atuais de Chrome, Firefox, Edge e Safari.
- RNF-03: Boa performance em dispositivos móveis e conexões medianas.
- RNF-04: Imagens otimizadas, preferencialmente WebP/AVIF, com dimensões definidas.
- RNF-05: Acessibilidade por teclado, foco visível, contraste adequado e textos alternativos.
- RNF-06: Sem erros críticos no console e sem links quebrados.
- RNF-07: SEO básico: title, description, Open Graph, favicon e sitemap quando aplicável.
- RNF-08: Código modular, tipado e documentado.
- RNF-09: Nenhum segredo, senha ou token no bundle público.
- RNF-10: Animações não podem bloquear navegação nem leitura.

## 8. Arquitetura e estrutura de pastas

```text
portfolio-felipe/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── robots.txt
│   └── assets/
│       ├── images/
│       └── documents/
│           └── felipe-ferreira-cv.pdf
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/       # Header, Footer, Container
│   │   ├── navigation/   # Menu, ThemeToggle
│   │   ├── ui/           # Button, SectionTitle, Badge, Modal
│   │   └── projects/     # ProjectCard, ProjectFilters
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Education.tsx
│   │   └── Contact.tsx
│   ├── data/
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   └── projects.ts
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

### Organização

- Componentes visuais reutilizáveis em `components/`.
- Seções completas em `sections/`.
- Conteúdo editável separado da interface em `data/`.
- Hooks para lógica reutilizável (tema, seção ativa, preferências).
- Não criar backend na primeira versão: o portfólio é predominantemente estático.

## 9. Publicação em `felipeferreira.github.io`

1. Confirmar que o usuário do GitHub é exatamente `felipeferreira`.
2. Criar ou utilizar o repositório **`felipeferreira.github.io`** (site de usuário).
3. Criar o projeto React + TypeScript com Vite.
4. Como será um site de usuário na raiz `https://felipeferreira.github.io/`, manter `base: '/'` no `vite.config.ts` (ou o padrão do Vite).
5. Criar workflow do GitHub Actions para instalar dependências, executar verificações, gerar build e publicar a pasta `dist`.
6. No GitHub, acessar **Settings → Pages** e selecionar **GitHub Actions** como origem de publicação.
7. Fazer push para `main` e acompanhar a execução em **Actions**.
8. Validar a URL pública, HTTPS, imagens, fontes, links e comportamento mobile.

> Atenção: `felipeferreira.github.io` é o formato de site de usuário. Se o repositório tiver outro nome, a URL normalmente incluirá o nome do repositório e o `base` do Vite precisará ser ajustado.

### Exemplo de `vite.config.ts`

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/',
})
```

### Workflow de publicação — `.github/workflows/deploy.yml`

```yaml
name: Deploy portfolio to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: github-pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - name: Install dependencies
        run: npm ci
      - name: Check and build
        run: |
          npm run lint
          npm run build
      - name: Setup Pages
        uses: actions/configure-pages@v5
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
      - name: Deploy
        uses: actions/deploy-pages@v4
```

> As versões das actions devem ser revisadas e atualizadas conforme as versões estáveis recomendadas pelo GitHub no momento da implantação. O workflow é uma base inicial; os scripts `lint` e `build` precisam existir no `package.json`.

## 10. Plano de execução por fases

### Fase 0 — Preparação e conteúdo

- [ ] Confirmar nome de usuário e repositório GitHub.
- [ ] Separar foto/avatar (opcional), currículo PDF e links sociais.
- [ ] Levantar experiências, formação, cursos e períodos corretos.
- [ ] Selecionar de 3 a 6 projetos demonstráveis.
- [ ] Revisar descrições e tecnologias de cada projeto.
- [ ] Definir paleta, tipografia e referências visuais.

**Entrega:** conteúdo e direção visual aprovados.

### Fase 1 — Setup e fundação

- [ ] Criar aplicação React + TypeScript + Vite.
- [ ] Configurar Tailwind CSS.
- [ ] Configurar ESLint e Prettier.
- [ ] Criar estrutura de pastas.
- [ ] Criar tokens de cores, tipografia, espaçamento e breakpoints.
- [ ] Implementar layout base, header e footer.
- [ ] Configurar Git e primeiro push.

**Entrega:** aplicação inicial executando localmente.

### Fase 2 — Conteúdo principal

- [ ] Implementar Hero.
- [ ] Implementar Sobre.
- [ ] Implementar Habilidades.
- [ ] Implementar Experiência.
- [ ] Implementar Projetos.
- [ ] Implementar Formação.
- [ ] Implementar Contato e Footer.
- [ ] Mover conteúdo para arquivos de dados.

**Entrega:** todas as seções funcionais, ainda que sem animações avançadas.

### Fase 3 — Interações e motion design

- [ ] Implementar navegação por âncoras.
- [ ] Implementar menu mobile.
- [ ] Implementar tema claro/escuro.
- [ ] Implementar indicador de seção ativa.
- [ ] Adicionar animações de entrada com Motion.
- [ ] Adicionar microinterações em botões e cards.
- [ ] Implementar filtros de projetos.
- [ ] Implementar modal/detalhes de projetos, se necessário.
- [ ] Implementar feedback de copiar e-mail.
- [ ] Respeitar preferência de movimento reduzido.

**Entrega:** experiência interativa completa.

### Fase 4 — Qualidade e otimização

- [ ] Testar resoluções mobile, tablet e desktop.
- [ ] Testar navegação por teclado.
- [ ] Verificar contraste e textos alternativos.
- [ ] Otimizar imagens e fontes.
- [ ] Revisar metadados SEO e Open Graph.
- [ ] Testar links, currículo e redes sociais.
- [ ] Executar lint, build e testes.
- [ ] Verificar console e acessibilidade.

**Entrega:** versão candidata à publicação.

### Fase 5 — CI/CD e publicação

- [ ] Criar workflow GitHub Actions.
- [ ] Configurar GitHub Pages para GitHub Actions.
- [ ] Fazer deploy da branch `main`.
- [ ] Conferir domínio `felipeferreira.github.io`.
- [ ] Validar HTTPS e carregamento de todos os assets.
- [ ] Registrar instruções de manutenção no README.

**Entrega:** portfólio publicado.

### Fase 6 — Evolução opcional

- [ ] Adicionar página individual para cada projeto.
- [ ] Adicionar artigos/notas técnicas.
- [ ] Adicionar visualização de atividade pública do GitHub, se houver benefício real.
- [ ] Avaliar GSAP para uma animação específica que Motion não resolva bem.
- [ ] Avaliar visual 3D com Three.js apenas se fizer sentido para a identidade do site.
- [ ] Adicionar testes E2E com Playwright.

## 11. Checklist de aceite da entrega

- [ ] O endereço público abre sem erro.
- [ ] A apresentação inicial comunica perfil e objetivo profissional.
- [ ] Todas as seções têm conteúdo revisado.
- [ ] Os projetos têm descrições e links válidos.
- [ ] O menu funciona em desktop e mobile.
- [ ] Tema claro/escuro funciona, se implementado.
- [ ] Filtros e modais funcionam, se implementados.
- [ ] Animações não prejudicam leitura ou navegação.
- [ ] O site funciona com teclado e movimento reduzido.
- [ ] O currículo abre/baixa corretamente, se publicado.
- [ ] Formulário apresenta feedback real, se implementado.
- [ ] Não existem segredos ou dados privados no repositório.
- [ ] Não existem erros críticos no console.
- [ ] Build e workflow terminam com sucesso.
- [ ] Layout foi verificado em celular, tablet e desktop.

## 12. Critérios de sucesso

1. **Clareza:** recrutadores identificam rapidamente perfil, stack, experiência e contato.
2. **Evidência:** projetos demonstram habilidades em vez de apenas listar tecnologias.
3. **Usabilidade:** navegação intuitiva, responsiva e acessível.
4. **Qualidade visual:** identidade consistente, animações intencionais e acabamento profissional.
5. **Desempenho:** carregamento rápido, imagens otimizadas e dependências controladas.
6. **Manutenibilidade:** conteúdo pode ser atualizado sem reescrever componentes.
7. **Publicação confiável:** cada push validado e publicado automaticamente.

## 13. Fora do escopo da primeira versão

- Backend próprio, banco de dados e autenticação.
- Painel administrativo/CMS.
- Blog com comentários.
- Aplicativo mobile nativo.
- Animações 3D complexas.
- Integrações que exponham tokens privados no navegador.

Esses itens podem ser avaliados em versões futuras, caso exista necessidade concreta.

## 14. Riscos e cuidados técnicos

- **Excesso de animações:** pode prejudicar desempenho e acessibilidade. Começar com Motion e poucas animações bem escolhidas.
- **Escopo muito grande:** priorizar conteúdo, responsividade e projetos antes de efeitos avançados.
- **Formulário sem backend:** escolher um serviço externo e verificar limites, privacidade e antispam; oferecer e-mail direto como alternativa.
- **Links e imagens quebrados:** validar em cada release.
- **Informações desatualizadas:** manter dados em arquivos separados e revisar periodicamente.
- **Uso de bibliotecas:** conferir licenças, tamanho do bundle e manutenção.

## 15. Recursos oficiais

- [Vite — Deploying a Static Site / GitHub Pages](https://vite.dev/guide/static-deploy)
- [GitHub Docs — Quickstart for GitHub Pages](https://docs.github.com/en/pages/quickstart)
- [GitHub Docs — Deploying a website automatically](https://docs.github.com/en/get-started/start-your-journey/deploying-your-website-automatically)
- [React — Documentação](https://react.dev/)
- [TypeScript — Documentação](https://www.typescriptlang.org/docs/)
- [Tailwind CSS — Documentação](https://tailwindcss.com/docs)
- [Motion — Documentação](https://motion.dev/docs/react)
- [Lucide — Ícones](https://lucide.dev/)

---

## 16. Próxima etapa recomendada

Antes de começar a codificação, fechar três decisões:

1. **Identidade visual:** tema escuro tecnológico, claro minimalista ou combinação com alternância.
2. **Conteúdo:** quais projetos serão exibidos e quais links públicos estarão disponíveis.
3. **Nível de animação:** interações elegantes e leves como padrão; efeitos complexos somente onde agregarem valor.

Com essas decisões, iniciar pela Fase 0 e Fase 1. O primeiro marco deve ser uma versão estática, responsiva e completa em conteúdo; depois adicionar as interações progressivamente.
