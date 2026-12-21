# Conteúdo

Todo o conteúdo fica em `src/content` como MDX e é validado com Zod no build e nos testes.

| Tipo     | Campos principais                               |
| -------- | ----------------------------------------------- |
| Projeto  | título, slug, resumo, stacks, links, capa, data |
| Stack    | nome, ícone, categoria, nível                   |
| Capítulo | id, título, legendas, efeito                    |

Adicionar um projeto é criar um arquivo MDX. Se faltar um campo obrigatório, o build falha.
