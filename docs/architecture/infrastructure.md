# Infraestrutura

| Peça             | Onde                 | Papel                             |
| ---------------- | -------------------- | --------------------------------- |
| Vercel           | Painel da Vercel     | Hospedagem e prévia por PR        |
| GitHub Actions   | `.github/workflows`  | Pipeline de qualidade             |
| Orçamentos       | `infra/lighthouse`   | Configuração do Lighthouse CI     |
| Hooks de Git     | `infra/git-hooks`    | Pre-commit, commit-msg e pre-push |
| Padrão de commit | `infra/commitlint`   | Gitmoji, tipo e mensagem simples  |
| Markdown         | `infra/markdownlint` | Regras dos documentos             |
| Scripts          | `infra/scripts`      | Geração de ícones                 |

## Ambientes

| Ambiente | Origem                                    |
| -------- | ----------------------------------------- |
| Preview  | Cada PR                                   |
| Produção | Branch `main`, em `arthurpaganoti.dev.br` |

O dia a dia de desenvolvimento está no [guia de desenvolvimento](../guides/development.md). O deploy e o domínio estão no [guia de deploy](../guides/deployment.md).
