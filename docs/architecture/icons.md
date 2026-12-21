# Ícones

## Fluxo

```mermaid
flowchart LR
  SVG[src/icons/svg] --> SVGR[Geração SVGR]
  SVGR --> Gen[src/icons/generated]
  Gen --> Reg[registry.ts]
  Reg --> Icon[Icon.tsx]
  Icon --> Stack[features/stack]
```

## Regras

- Os SVGs fonte são desenhados no estilo nanquim.
- A pasta `generated` é gerada por script e não é editada à mão.
- O registro guarda nome, componente, categoria, cor e link de cada ícone.
- O nome do ícone é um tipo: um nome inválido não compila.

## Uso

```tsx
<Icon name="typescript" />
```
