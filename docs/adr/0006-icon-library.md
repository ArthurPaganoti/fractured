# 0006. Biblioteca de ícones

## Contexto

Stacks, projetos e contato usam ícones de tecnologias. Eles precisam seguir a estética em nanquim, ser acessíveis e impedir nomes inválidos no conteúdo.

## Decisão

Biblioteca própria gerada com SVGR a partir de SVGs em `src/icons/svg`, com um registro tipado único.

| Peça                  | Papel                                                     |
| --------------------- | --------------------------------------------------------- |
| `src/icons/svg`       | SVGs fonte do Simple Icons ou desenhados no grid de 24 px |
| `pnpm icons:generate` | Gera os componentes com `currentColor`                    |
| `src/icons/generated` | Componentes gerados, nunca editados à mão                 |
| `registry.ts`         | Nome, componente, categoria, cor e link de cada ícone     |
| `Icon.tsx`            | Único ponto de uso; sem `label` fica `aria-hidden`        |

## Alternativas

| Alternativa                | Por que não                                             |
| -------------------------- | ------------------------------------------------------- |
| Pacote de ícones completo  | Traz ícones que não são usados e estilo fora do nanquim |
| Fonte de ícones            | Pior acessibilidade e sem tipagem por nome              |
| SVG colado nos componentes | Sem registro único e sem validação no conteúdo          |

## Consequências

- O nome do ícone é um tipo: um nome inválido não compila.
- Os schemas de conteúdo validam stacks contra o registro, então o build falha com ícone inexistente.
- Adicionar um ícone exige o SVG, a geração e a entrada no registro.

## Status

Aceita
