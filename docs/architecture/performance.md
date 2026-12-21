# Desempenho

## Metas

| Métrica            | Meta                                                           |
| ------------------ | -------------------------------------------------------------- |
| LCP                | Menos de 2,0 s em 4G móvel                                     |
| INP                | Menos de 200 ms                                                |
| CLS                | Menos de 0,05                                                  |
| JavaScript inicial | Menos de 170 KB gzip                                           |
| Lighthouse         | Performance 90, Acessibilidade 100, SEO 100, Boas práticas 100 |
| FPS na história    | 60 no desktop, 30 no celular                                   |

O Lighthouse CI falha o PR quando uma meta é ultrapassada. Em laboratório o INP não existe, então o Lighthouse mede o Total Blocking Time com o mesmo limite de 200 ms.

## Táticas

- Three.js e React Three Fiber carregados sob demanda no nível `full`.
- Texturas em KTX2 e imagens em AVIF.
- Fontes com `next/font` e subset.
- Pré-carregamento só do capítulo atual e do próximo.
- Imagens e texturas em tamanhos diferentes por faixa de tela.
- Densidade de pixels do canvas limitada por dispositivo, como em [responsividade](responsive.md).
- Canvas que só desenha quando necessário e qualidade adaptativa, como em [renderização eficiente](rendering.md).
