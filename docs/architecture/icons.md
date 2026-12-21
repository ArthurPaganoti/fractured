# Ícones

## Fluxo

```mermaid
flowchart LR
  SVG[src/icons/svg] --> SVGR[Geração SVGR]
  SVGR --> Generated[src/icons/generated]
  Generated --> Registry[registry.ts]
  Registry --> Icon[Icon.tsx]
  Icon --> Features[src/features]
  Icon --> StackList[StackList]
  Icon --> ProjectPage[projects/slug]
```

## Regras

- Os SVGs fonte vêm do Simple Icons; os que faltam lá são desenhados no mesmo grid de 24 px.
- Os SVGs fonte não têm título, papel nem cor; a geração aplica `currentColor` e os deixa monocromáticos em nanquim.
- Os componentes são gerados com `pnpm icons:generate`.
- A pasta `generated` é gerada por script e não é editada à mão.
- O registro guarda nome, componente, categoria, cor e link de cada ícone.
- O nome do ícone é um tipo: um nome inválido não compila.

## Uso

```tsx
<Icon name="typescript" />
<Icon name="docker" label="Docker" />
```

Sem `label` o ícone é decorativo e fica oculto para leitores de tela.
