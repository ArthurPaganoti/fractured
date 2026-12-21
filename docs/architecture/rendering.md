# Renderização eficiente

O objetivo é que o site seja leve em qualquer dispositivo: sem aquecer o computador, sem gastar bateria à toa e sem travar a rolagem.

## Decisões

| Decisão                          | Como funciona                                                                                               |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Renderizar só quando algo muda   | O canvas usa `frameloop="never"` e desenha no tick do GSAP, só quando a rolagem, o store ou o tamanho mudam |
| Pausar quando não está visível   | Com a aba escondida ou o canvas fora da tela, o loop para por completo                                      |
| Qualidade adaptativa             | Se a taxa de quadros cair, a resolução e os efeitos baixam sozinhos; se sobrar folga, sobem de novo         |
| WebGL depois da primeira pintura | O HTML aparece primeiro; o WebGL carrega em segundo plano quando o navegador está ocioso                    |
| Memória por capítulo             | Texturas comprimidas em KTX2; cada capítulo libera geometrias e texturas ao sair de cena                    |
| Economia de bateria e de dados   | Quando o navegador informa bateria baixa fora da tomada ou `Save-Data` ativo, o site usa o nível `lite`     |

## Complementos

| Decisão                           | Como funciona                                                                       |
| --------------------------------- | ----------------------------------------------------------------------------------- |
| Animações baratas no DOM          | Só `transform` e `opacity` são animados, sem mexer em layout                        |
| Orçamento de cena                 | No máximo 50 draw calls por quadro e shaders pré-compilados antes de entrar em cena |
| Um loop só                        | GSAP, Lenis e o canvas compartilham o mesmo `requestAnimationFrame`                 |
| Trabalho fora da thread principal | Decodificação de texturas em Web Worker                                             |

## Qualidade adaptativa

```mermaid
stateDiagram-v2
  state "Média" as Media
  [*] --> Alta
  Alta --> Media: FPS abaixo da meta
  Media --> Baixa: FPS abaixo da meta
  Baixa --> Lite: FPS abaixo da meta
  Baixa --> Media: FPS estável com folga
  Media --> Alta: FPS estável com folga
```

| Estado | Resolução                       | Efeitos                       |
| ------ | ------------------------------- | ----------------------------- |
| Alta   | Densidade máxima do dispositivo | Todos                         |
| Média  | 75%                             | Sem pós-processamento         |
| Baixa  | 50%                             | Só grão de papel e transições |
| Lite   | Sem WebGL                       | Imagens estáticas             |

## Medição

O monitor de quadros mede o tempo médio dos últimos 60 quadros. A troca de estado só acontece depois de 2 segundos seguidos fora da meta, para não ficar oscilando.

Metas em [desempenho](performance.md) e níveis em [acessibilidade e movimento](accessibility-motion.md).
