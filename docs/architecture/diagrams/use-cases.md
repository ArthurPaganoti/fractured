# Casos de uso

O que cada ator faz no site; sem JavaScript, os botões de tema e de menos movimento ficam desabilitados.

```mermaid
flowchart LR
  V([Visitante com mouse, toque ou teclado])
  M([Visitante com menos movimento])
  S([Visitante sem JavaScript])
  R([Recrutador])
  UC1[Ler a história]
  UC2[Navegar pelas seções]
  UC3[Abrir projeto]
  UC4[Trocar tema]
  UC5[Ativar menos movimento]
  UC6[Entrar em contato]
  V --> UC1
  V --> UC2
  V --> UC3
  V --> UC4
  V --> UC5
  V --> UC6
  M --> UC1
  M --> UC2
  M --> UC4
  M --> UC5
  S --> UC1
  S --> UC2
  S --> UC3
  S --> UC6
  R --> UC2
  R --> UC3
  R --> UC6
```
