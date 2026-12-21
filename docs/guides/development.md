# Desenvolvimento

## Requisitos

| Ferramenta | Versão |
| ---------- | ------ |
| Node.js    | 24.15+ |
| pnpm       | 10     |

## Scripts

| Script                  | Faz                                                        |
| ----------------------- | ---------------------------------------------------------- |
| `pnpm dev`              | Servidor de desenvolvimento                                |
| `pnpm build`            | Build de produção                                          |
| `pnpm lint`             | ESLint                                                     |
| `pnpm lint:markdown`    | markdownlint nos documentos                                |
| `pnpm format`           | Formata código e documentos com Prettier                   |
| `pnpm format:check`     | Confere a formatação                                       |
| `pnpm typecheck`        | Confere os tipos                                           |
| `pnpm icons:generate`   | Gera os componentes de ícone a partir dos SVGs             |
| `pnpm test`             | Testes de unidade                                          |
| `pnpm test:e2e`         | Testes de ponta a ponta nos oito tamanhos de tela          |
| `pnpm test:performance` | Lighthouse no celular e no desktop, depois de `pnpm build` |
| `pnpm verify`           | Lint, markdown, formatação, tipos e testes de unidade      |

## Hooks de Git

| Hook         | Roda                                                   |
| ------------ | ------------------------------------------------------ |
| `pre-commit` | ESLint, markdownlint e Prettier nos arquivos alterados |
| `commit-msg` | Confere o padrão da mensagem                           |
| `pre-push`   | `pnpm verify`, build e testes de ponta a ponta         |

## Padrão de código

| Regra           | Como é garantida                             |
| --------------- | -------------------------------------------- |
| Sem comentários | Regra `project/no-comments` do ESLint        |
| Sem abreviações | Regra `unicorn/name-replacements`            |
| Nomes em inglês | Revisão de código                            |
| Padrão de nomes | Regra `@typescript-eslint/naming-convention` |
| Formatação      | Prettier                                     |

## Padrão de commit

Mensagem em inglês, com gitmoji, tipo e descrição curta, sem escopo e sem corpo.

```text
📝 docs: add development guide
✨ feat: add story chapter
🐛 fix: keep caption inside viewport
✅ test: add responsive tests
```
