# 0004. Conteúdo em MDX

## Contexto

Perfil, experiências, projetos, stacks e capítulos mudam com frequência. Adicionar conteúdo não deve exigir mexer em componentes, e um erro de digitação não deve chegar à produção.

## Decisão

Todo o conteúdo fica em `src/content` como MDX. Cada arquivo exporta `metadata`, validado com Zod por `src/lib/content/loader.ts`.

| Tipo        | Onde fica                | Schema             |
| ----------- | ------------------------ | ------------------ |
| Perfil      | `profile.mdx`            | `profileSchema`    |
| Experiência | `experiences/<slug>.mdx` | `experienceSchema` |
| Projeto     | `projects/<slug>.mdx`    | `projectSchema`    |
| Stack       | `stacks/<ícone>.mdx`     | `stackSchema`      |
| Capítulo    | `chapters/<slug>.mdx`    | `chapterSchema`    |

## Alternativas

| Alternativa              | Por que não                                             |
| ------------------------ | ------------------------------------------------------- |
| CMS externo              | Dependência e custo para um site pessoal de um só autor |
| JSON ou YAML puro        | Sem corpo em Markdown para resumo e descrição           |
| Conteúdo nos componentes | Mistura conteúdo com apresentação                       |

## Consequências

- Novo projeto, experiência, stack ou capítulo é um novo arquivo MDX.
- Campo obrigatório ausente, ícone fora do registro ou slug diferente do nome do arquivo fazem o build falhar.
- Os schemas usam `strictObject`, então campos desconhecidos também falham.
- A listagem de arquivos usa `use cache` e as páginas saem estáticas.

## Status

Aceita
