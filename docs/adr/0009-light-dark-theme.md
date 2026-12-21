# 0009. Tema claro e escuro

## Contexto

Visitantes usam o sistema em tema claro ou escuro. O site deve respeitar essa preferência sem JavaScript, permitir troca manual e não piscar na carga.

## Decisão

O tema segue `prefers-color-scheme` via CSS, e um botão com sol e lua grava a escolha.

| Peça                  | Papel                                                                         |
| --------------------- | ----------------------------------------------------------------------------- |
| `globals.css`         | `prefers-color-scheme: dark` troca os tokens, salvo com `data-theme="light"`  |
| `themeScript`         | Script inline no `head` aplica `data-theme` salvo antes da primeira pintura   |
| `ThemeManager`        | Detecta, grava em `localStorage` na chave `fractured-theme` e segue o sistema |
| `ThemeToggle`         | Botão com `aria-pressed`; sem animação com menos movimento                    |
| `viewport.themeColor` | Cor da barra do navegador por esquema                                         |

| Token              | Claro     | Escuro    |
| ------------------ | --------- | --------- |
| `--color-paper`    | `#f2f2f0` | `#161513` |
| `--color-ink`      | `#121212` | `#ecebe6` |
| `--color-dissolve` | `#121212` | `#8b1e1e` |

## Alternativas

| Alternativa             | Por que não                                |
| ----------------------- | ------------------------------------------ |
| Tema só por JavaScript  | Sem JavaScript o site ficaria sempre claro |
| Aplicar após hidratação | O tema errado pisca antes da troca         |
| Só seguir o sistema     | O visitante não poderia escolher           |

## Consequências

- Papel e nanquim trocam de lugar, e a tinta entre capítulos fica vermelho-sangue.
- `PaperGrain` e `InkDissolve` releem as cores dos tokens quando o tema muda.
- O `html` usa `suppressHydrationWarning` por causa do atributo aplicado antes do React.

## Status

Aceita
