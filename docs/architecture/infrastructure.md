# Infraestrutura

| Peça | Onde | Papel |
|---|---|---|
| Vercel | `vercel.json` | Hospedagem, prévia por PR e analytics |
| GitHub Actions | `.github/workflows` | Pipeline de qualidade |
| Variáveis de ambiente | `infra/env` | Modelo e validação com Zod |
| Orçamentos | `infra/lighthouse` | Configuração do Lighthouse CI |
| Scripts | `infra/scripts` | Otimização de imagens e geração de ícones |

## Ambientes

| Ambiente | Origem |
|---|---|
| Preview | Cada PR |
| Produção | Branch `main` |

O guia passo a passo de deploy será criado em `docs/guides` na etapa 8 do [roteiro](roadmap.md).
