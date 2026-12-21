# Infraestrutura

| Peça                  | Onde                 | Papel                                     |
| --------------------- | -------------------- | ----------------------------------------- |
| Vercel                | `vercel.json`        | Hospedagem, prévia por PR e analytics     |
| GitHub Actions        | `.github/workflows`  | Pipeline de qualidade                     |
| Variáveis de ambiente | `infra/env`          | Modelo e validação com Zod                |
| Orçamentos            | `infra/lighthouse`   | Configuração do Lighthouse CI             |
| Hooks de Git          | `infra/git-hooks`    | Pre-commit, commit-msg e pre-push         |
| Padrão de commit      | `infra/commitlint`   | Gitmoji, tipo e mensagem simples          |
| Markdown              | `infra/markdownlint` | Regras dos documentos                     |
| Scripts               | `infra/scripts`      | Otimização de imagens e geração de ícones |

## Ambientes

| Ambiente | Origem        |
| -------- | ------------- |
| Preview  | Cada PR       |
| Produção | Branch `main` |

O dia a dia de desenvolvimento está no [guia de desenvolvimento](../guides/development.md). O guia de deploy será criado em `docs/guides` na etapa 8 do [roteiro](roadmap.md).
