# Fractured

> **[arthurpaganoti.dev.br](https://arthurpaganoti.dev.br)**
>
> Meu portfólio pessoal: a minha trajetória contada como uma história em quadrinhos em nanquim,
> capítulo por capítulo, enquanto a página rola.

## Objetivo

Um portfólio costuma ser uma lista de projetos. Este conta como eu cheguei até aqui: cada fase da
minha carreira vira um capítulo, com uma cena desenhada em código, e a tinta escorre pela tela
na passagem de um capítulo para o outro. Depois da história vêm a experiência, os projetos, as
stacks, a formação e o contato.

O que guiou o projeto:

- **A história é o centro.** Cinco capítulos, da graduação ao trabalho atual. Cada um fica preso na
  tela enquanto o título entra letra por letra, as peças da cena se montam e as legendas aparecem.
- **Arte feita em código.** As cenas são SVG com camadas e hachuras, e a tinta e o grão do papel são
  shaders WebGL. Não há nenhuma imagem pesada na página.
- **Rápido em qualquer aparelho.** O WebGL e as animações só carregam depois da primeira interação,
  e a qualidade cai sozinha se o aparelho não acompanhar.
- **Claro ou escuro.** O tema segue o sistema, e um botão com sol e lua troca e guarda a escolha.
- **Ninguém fica de fora.** Sem JavaScript, o conteúdo inteiro aparece. Quem pede menos movimento
  recebe só fades curtos, e tudo funciona com teclado e leitor de tela.
- **Conteúdo separado do código.** Um novo projeto, experiência ou capítulo é um novo arquivo MDX.

## Prints

### No computador

| Abertura                                                                 | História                                                                     |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| ![Abertura com nome, cargo e resumo](docs/screenshots/desktop/hero.webp) | ![Capítulo Origem preso na tela](docs/screenshots/desktop/story-origin.webp) |

| Tinta entre capítulos                                                               | Capítulo Servidor                                                                         |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| ![A tinta cobrindo o capítulo ao fim da rolagem](docs/screenshots/desktop/ink.webp) | ![Capítulo Servidor com o rack de servidores](docs/screenshots/desktop/story-server.webp) |

| Capítulo Fluxo                                                                      | Experiência                                                                        |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| ![Capítulo Fluxo com os microsserviços](docs/screenshots/desktop/story-stream.webp) | ![Experiência com os cargos por empresa](docs/screenshots/desktop/experience.webp) |

| Projetos                                                       | Stacks                                                                 |
| -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| ![Projetos em quadros](docs/screenshots/desktop/projects.webp) | ![Stacks agrupadas por categoria](docs/screenshots/desktop/stack.webp) |

| Página de um projeto                                                   |
| ---------------------------------------------------------------------- |
| ![Página do projeto Wild Music](docs/screenshots/desktop/project.webp) |

### No celular

| Abertura                                                  | História                                                                 | Tinta                                                 | Servidor                                                                   |
| --------------------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------- | -------------------------------------------------------------------------- |
| ![Abertura no celular](docs/screenshots/mobile/hero.webp) | ![Capítulo Origem no celular](docs/screenshots/mobile/story-origin.webp) | ![Tinta no celular](docs/screenshots/mobile/ink.webp) | ![Capítulo Servidor no celular](docs/screenshots/mobile/story-server.webp) |

| Experiência                                                        | Projetos                                                      | Stacks                                                   | Projeto                                                               |
| ------------------------------------------------------------------ | ------------------------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------- |
| ![Experiência no celular](docs/screenshots/mobile/experience.webp) | ![Projetos no celular](docs/screenshots/mobile/projects.webp) | ![Stacks no celular](docs/screenshots/mobile/stack.webp) | ![Página de projeto no celular](docs/screenshots/mobile/project.webp) |

### Tema escuro

O site segue o tema do sistema, e o botão com o sol e a lua troca na hora.

| Abertura                                                            | História                                                                    | Tinta                                                                    |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| ![Abertura no tema escuro](docs/screenshots/desktop/dark-hero.webp) | ![Capítulo Origem no tema escuro](docs/screenshots/desktop/dark-story.webp) | ![Tinta vermelha no tema escuro](docs/screenshots/desktop/dark-ink.webp) |

| Abertura                                                                      | História                                                                       | Tinta                                                                     | Projetos                                                                          |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| ![Abertura no celular no tema escuro](docs/screenshots/mobile/dark-hero.webp) | ![História no celular no tema escuro](docs/screenshots/mobile/dark-story.webp) | ![Tinta no celular no tema escuro](docs/screenshots/mobile/dark-ink.webp) | ![Projetos no celular no tema escuro](docs/screenshots/mobile/dark-projects.webp) |

## Diagramas

### Visão geral

```mermaid
flowchart LR
    Visitor["Visitante"] --> Page["Página estática<br/>(Next.js)"]
    Content[("MDX validado com Zod<br/>perfil, capítulos, experiências,<br/>projetos e stacks")] -->|build| Page
    Page -->|primeira interação| Motion["Movimento<br/>(GSAP, ScrollTrigger e Lenis)"]
    Page -->|interação e tempo ocioso| Scene["Canvas WebGL<br/>(React Three Fiber)"]
    Motion --> Store[("Zustand")]
    Store --> Scene
```

### Da rolagem até a tela

A rolagem é a única fonte da verdade: o DOM e o WebGL leem o mesmo progresso.

```mermaid
sequenceDiagram
    participant Visitor as Visitante
    participant Lenis
    participant Trigger as ScrollTrigger
    participant Story as StoryController
    participant Store as Zustand
    participant Scene as Canvas WebGL

    Visitor->>Lenis: Rola a página
    Lenis->>Trigger: Progresso suavizado
    Trigger->>Story: Progresso de 0 a 1
    Story->>Store: Capítulo atual e efeito
    Story->>Store: Quanto da tinta cobre a tela
    Store->>Scene: Uniforms do shader
    Scene-->>Visitor: Um quadro por tick do GSAP
```

### Os níveis de movimento

```mermaid
stateDiagram-v2
    [*] --> static: sem JavaScript
    [*] --> full: aparelho bom
    [*] --> lite: aparelho fraco, economia de dados ou bateria baixa
    [*] --> reduced: o sistema pede menos movimento
    full --> lite: o canvas chega ao nível off
    full --> reduced: botão Menos movimento
    lite --> reduced: botão Menos movimento
```

| Nível     | O visitante vê                                                    |
| --------- | ----------------------------------------------------------------- |
| `full`    | WebGL, rolagem suave, capítulos presos na tela e tinta entre eles |
| `lite`    | Sem WebGL; título, peças e legendas entram uma vez                |
| `reduced` | Só fades curtos                                                   |
| `static`  | Todo o texto e todas as cenas, sem animação                       |

### Qualidade adaptativa do canvas

```mermaid
flowchart LR
    High["high"] -->|FPS abaixo da meta| Medium["medium"]
    Medium -->|FPS abaixo da meta| Low["low"]
    Low -->|FPS abaixo da meta| Off["off: nível lite"]
    Low -.->|folga de FPS| Medium
    Medium -.->|folga de FPS| High
```

## Tech Stack

| Tecnologia                      | Versão | Finalidade                                                        |
| ------------------------------- | ------ | ----------------------------------------------------------------- |
| TypeScript                      | 5      | Linguagem, em modo estrito                                        |
| Next.js                         | 16.5   | App Router, Server Components e páginas estáticas                 |
| React                           | 19.3   | Interface                                                         |
| Tailwind CSS                    | 4.3    | Estilo com design tokens e tipografia fluida                      |
| GSAP e ScrollTrigger            | 3.15   | Animações ligadas à rolagem                                       |
| Lenis                           | 1.3    | Rolagem suave                                                     |
| Three.js                        | 0.188  | WebGL                                                             |
| React Three Fiber               | 9.8    | Canvas único e shaders GLSL                                       |
| Zustand                         | 5.1    | Estado compartilhado entre o DOM e o canvas                       |
| MDX                             | 3.1    | Conteúdo                                                          |
| Zod                             | 4.6    | Validação do conteúdo no build                                    |
| Vitest e Testing Library        | 5.1    | Testes de unidade e de componente                                 |
| Playwright e axe-core           | 1.66   | Testes de ponta a ponta em oito tamanhos de tela e acessibilidade |
| Lighthouse CI                   | 0.18   | Metas de desempenho no celular e no desktop                       |
| ESLint, Prettier e markdownlint | -      | Lint e formatação                                                 |
| Husky e commitlint              | -      | Hooks de Git e padrão de commit                                   |
| GitHub Actions e Vercel         | -      | Pipeline de qualidade e hospedagem                                |

## Arquitetura

O código é organizado por funcionalidade. Cada seção do site é uma feature independente, o
conteúdo fica em MDX fora do código, e a animação e o WebGL ficam em camadas próprias, que só
conversam pelo store.

```text
src/
  app/
    projects/[slug]/
  features/
    intro/
    story/
      scenes/
    experience/
    projects/
    stack/
    education/
    contact/
  components/
    ui/
  animation/
  webgl/
    effects/
    shaders/
  content/
    chapters/
    experiences/
    projects/
    stacks/
  icons/
  lib/
    content/
  store/
  styles/
tests/
  unit/
  e2e/
infra/
docs/
```

| Pasta            | O que tem                                                                         |
| ---------------- | --------------------------------------------------------------------------------- |
| `app/`           | Rotas, layout e a página de cada projeto                                          |
| `features/`      | As seções do site; `story/scenes` tem as cenas desenhadas em SVG                  |
| `components/ui/` | Componentes visuais reutilizáveis, como `Panel` e `Caption`                       |
| `animation/`     | O provedor de movimento, a rolagem e as timelines dos capítulos                   |
| `webgl/`         | O canvas, o loop de renderização, a qualidade adaptativa, os efeitos e os shaders |
| `content/`       | Perfil, capítulos, experiências, projetos e stacks em MDX                         |
| `icons/`         | O registro tipado dos ícones das stacks, gerado a partir dos SVGs                 |
| `lib/`           | Leitura e validação do conteúdo e utilitários do navegador                        |
| `store/`         | Os stores do movimento e da cena                                                  |
| `styles/`        | Tokens, fontes e faixas de tela                                                   |

A explicação de cada parte está em [docs/architecture](docs/architecture/README.md).

### Princípios

- **Canvas único.** Um só canvas WebGL fixo no fundo; os capítulos pedem efeitos e a cena reage.
- **A rolagem é a fonte da verdade.** O DOM e o WebGL leem o mesmo progresso do store.
- **Um único loop.** O canvas não tem loop próprio: desenha no tick do GSAP, junto com as animações.
- **Carregar só o que for usado.** GSAP, Lenis e WebGL ficam fora do carregamento inicial.
- **Melhoria progressiva.** O conteúdo funciona sem JavaScript e sem WebGL.
- **Server Components por padrão.** Código de cliente só em animação e canvas.
- **Conteúdo validado.** Um campo faltando ou um ícone que não existe quebra o build.
- **Celular primeiro.** A interface nasce no celular e cresce até monitores ultralargos.
- **Código sem comentários.** Nomes em inglês, sem abreviar, garantidos pelo lint.

## Getting Started

### Pré-requisitos

- [Node.js](https://nodejs.org) 24.15 ou mais novo
- [pnpm](https://pnpm.io) 10

### 1. Clone o repositório

```bash
git clone https://github.com/ArthurPaganoti/fractured.git
cd fractured
pnpm install
```

### 2. Suba o servidor de desenvolvimento

```bash
pnpm dev
```

### 3. Acesse

| Recurso              | URL                                         |
| -------------------- | ------------------------------------------- |
| Site                 | `http://localhost:3000`                     |
| Página de um projeto | `http://localhost:3000/projects/wild-music` |

### 4. Comandos

| Comando                 | O que faz                                                  |
| ----------------------- | ---------------------------------------------------------- |
| `pnpm dev`              | Servidor de desenvolvimento                                |
| `pnpm build`            | Build de produção                                          |
| `pnpm start`            | Sobe o build de produção                                   |
| `pnpm lint`             | ESLint                                                     |
| `pnpm lint:markdown`    | markdownlint nos documentos                                |
| `pnpm format`           | Formata código e documentos                                |
| `pnpm typecheck`        | Confere os tipos                                           |
| `pnpm icons:generate`   | Gera os componentes de ícone a partir dos SVGs             |
| `pnpm test`             | Testes de unidade                                          |
| `pnpm test:e2e`         | Testes de ponta a ponta nos oito tamanhos de tela          |
| `pnpm test:performance` | Lighthouse no celular e no desktop, depois do `pnpm build` |
| `pnpm verify`           | Lint, markdown, formatação, tipos e testes de unidade      |

## Conteúdo

Todo o texto do site sai de `src/content`, e cada arquivo é validado com Zod no build.

| Tipo                 | Onde fica                |
| -------------------- | ------------------------ |
| Perfil               | `profile.mdx`            |
| Capítulo da história | `chapters/<slug>.mdx`    |
| Experiência          | `experiences/<slug>.mdx` |
| Projeto              | `projects/<slug>.mdx`    |
| Stack                | `stacks/<ícone>.mdx`     |

Adicionar um projeto é criar um arquivo em `src/content/projects`; a página dele é gerada no build.

## Qualidade

| Camada           | Ferramenta               | Cobre                                                                                               |
| ---------------- | ------------------------ | --------------------------------------------------------------------------------------------------- |
| Unidade          | Vitest                   | `StoryController`, qualidade adaptativa, níveis de movimento, conteúdo e ícones                     |
| Componente       | Vitest e Testing Library | Seções e componentes de UI                                                                          |
| Ponta a ponta    | Playwright               | Navegação, história, movimento, WebGL, projetos e teclado                                           |
| Regressão visual | Playwright               | Os cinco capítulos nos níveis `full`, `lite` e `reduced` e no tema escuro, em três tamanhos de tela |
| Responsividade   | Playwright               | Sem rolagem horizontal, sem texto cortado e alvos de toque com 44 px                                |
| Acessibilidade   | axe-core                 | Nenhuma violação séria                                                                              |
| Desempenho       | Lighthouse CI            | Performance 90 ou mais e 100 em acessibilidade, boas práticas e SEO                                 |

Os testes de ponta a ponta rodam em oito tamanhos de tela, de um celular de 360 px a um monitor
ultralargo de 3440 px. O mesmo pipeline roda nos hooks de Git e no GitHub Actions.

## Documentação

| Documento                                                               | Do que trata                                   |
| ----------------------------------------------------------------------- | ---------------------------------------------- |
| [Arquitetura](docs/architecture/README.md)                              | Índice de todos os documentos e diagramas      |
| [Decisões de arquitetura](docs/adr/README.md)                           | As ADRs, uma decisão por arquivo               |
| [Animação e WebGL](docs/architecture/animation-webgl.md)                | Rolagem, capítulos e o canvas único            |
| [Renderização eficiente](docs/architecture/rendering.md)                | Como o WebGL fica leve em qualquer aparelho    |
| [Acessibilidade e movimento](docs/architecture/accessibility-motion.md) | Níveis de movimento e leitor de tela           |
| [Desempenho](docs/architecture/performance.md)                          | Metas e táticas                                |
| [Testes](docs/architecture/testing.md)                                  | Estratégia por camada                          |
| [Design system](docs/guides/design-system.md)                           | Tokens, tipografia e componentes               |
| [Deploy](docs/guides/deployment.md)                                     | Vercel, domínio e SEO                          |
| [Desenvolvimento](docs/guides/development.md)                           | Scripts, hooks e padrões de código e de commit |
