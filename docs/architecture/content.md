# Conteúdo

Todo o conteúdo fica em `src/content` como MDX. Cada arquivo exporta `metadata`, validado com Zod no build e nos testes.

## Tipos

| Tipo                 | Onde fica                | Campos principais                                                   |
| -------------------- | ------------------------ | ------------------------------------------------------------------- |
| Perfil               | `profile.mdx`            | nome, título, local, contato, formação, certificações, idiomas      |
| Experiência          | `experiences/<slug>.mdx` | empresa, local, modalidade, cargos com período e conquistas, stacks |
| Projeto              | `projects/<slug>.mdx`    | título, slug, resumo, stacks, links com rótulo, capa, data, ordem   |
| Stack                | `stacks/<ícone>.mdx`     | nome, ícone, categoria                                              |
| Capítulo, na etapa 6 | `chapters/<id>.mdx`      | id, título, legendas, efeito                                        |

O corpo do MDX é o texto exibido: resumo do perfil e descrição do projeto. Cada experiência é uma empresa, com os cargos do mais recente ao mais antigo, como no LinkedIn.

## Fluxo

```mermaid
flowchart LR
  MDX[src/content] --> Loader[lib/content/loader.ts]
  Schemas[lib/content/schemas.ts] --> Loader
  Loader --> Features[src/features]
  Loader --> Project[projects/slug]
```

## Regras

- Adicionar um projeto, experiência ou stack é criar um arquivo MDX.
- Se faltar um campo obrigatório ou um ícone não existir no registro, o build falha.
- O nome do arquivo de um projeto é o seu slug, e o de uma stack é o nome do ícone; os testes de conteúdo garantem isso.
- Uma página de projeto carrega só o seu arquivo, sem listar a pasta durante a requisição.
- Campos sem fonte confiável ficam de fora: vínculo, local e modalidade são opcionais.
- As stacks não têm nível: aparecem só agrupadas por categoria.
- A listagem de arquivos usa `"use cache"`, e todas as páginas saem estáticas no build.
- Os estilos dos elementos do MDX ficam em `src/mdx-components.tsx`.
- O contato público mostra só e-mail, LinkedIn e GitHub.
