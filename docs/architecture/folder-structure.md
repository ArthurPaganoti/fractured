# Estrutura de pastas

```text
fractured/
├─ .github/
│  └─ workflows/
├─ infra/
│  ├─ commitlint/
│  ├─ env/
│  ├─ git-hooks/
│  ├─ lighthouse/
│  ├─ markdownlint/
│  └─ scripts/
├─ docs/
│  ├─ architecture/
│  │  └─ diagrams/
│  ├─ adr/
│  ├─ guides/
│  └─ screenshots/
├─ public/
│  ├─ fonts/
│  ├─ images/
│  ├─ textures/
│  └─ audio/
├─ tests/
│  ├─ unit/
│  ├─ e2e/
│  ├─ visual/
│  └─ fixtures/
└─ src/
   ├─ app/
   │  └─ projects/[slug]/
   ├─ features/
   │  ├─ intro/
   │  ├─ story/
   │  │  └─ scenes/
   │  ├─ experience/
   │  ├─ education/
   │  ├─ stack/
   │  ├─ projects/
   │  └─ contact/
   ├─ components/
   │  └─ ui/
   ├─ icons/
   │  ├─ svg/
   │  └─ generated/
   ├─ animation/
   ├─ webgl/
   │  ├─ effects/
   │  └─ shaders/
   ├─ content/
   │  ├─ chapters/
   │  ├─ experiences/
   │  ├─ projects/
   │  └─ stacks/
   ├─ lib/
   │  └─ content/
   ├─ store/
   ├─ theme/
   ├─ styles/
   └─ mdx-components.tsx
```

| Pasta                    | Responsabilidade                                          |
| ------------------------ | --------------------------------------------------------- |
| `src/app`                | Rotas e layouts                                           |
| `src/features`           | Seções independentes do site                              |
| `src/components/ui`      | Componentes visuais reutilizáveis                         |
| `src/icons`              | Biblioteca de ícones                                      |
| `src/animation`          | Rolagem e presets de animação                             |
| `src/webgl`              | Canvas, efeitos e shaders                                 |
| `src/content`            | Perfil, capítulos, experiências, projetos e stacks em MDX |
| `src/lib`                | Utilitários e leitura de conteúdo                         |
| `src/store`              | Estado global                                             |
| `src/theme`              | Tema claro e escuro                                       |
| `src/styles`             | Estilos globais, tokens e faixas de tela                  |
| `src/mdx-components.tsx` | Estilos dos elementos do MDX, exigido pelo `@next/mdx`    |
| `infra`                  | Ambientes, hooks, regras de commit, orçamentos e scripts  |
| `tests`                  | Todos os testes e suas configurações                      |
| `docs`                   | Documentação                                              |

## Raiz

A raiz guarda só o que as ferramentas exigem ali:

| Arquivo             | Motivo                                           |
| ------------------- | ------------------------------------------------ |
| `README.md`         | Apresentação do repositório no GitHub            |
| `package.json`      | Dependências, scripts, Prettier e lint-staged    |
| `pnpm-lock.yaml`    | Versões travadas das dependências                |
| `tsconfig.json`     | Lido pelo Next.js, pelo editor e pelo TypeScript |
| `next.config.ts`    | Lido pelo Next.js                                |
| `eslint.config.mjs` | Lido pelo ESLint e pelo editor                   |
| `.github/`          | Lido pelo GitHub Actions                         |

As demais configurações ficam em `tests` e em `infra`.
