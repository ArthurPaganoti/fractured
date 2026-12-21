# Estrutura de pastas

```
fractured/
├─ .github/
│  └─ workflows/
├─ infra/
│  ├─ env/
│  ├─ lighthouse/
│  └─ scripts/
├─ docs/
│  ├─ architecture/
│  │  └─ diagrams/
│  ├─ adr/
│  └─ guides/
├─ public/
│  ├─ fonts/
│  ├─ images/
│  ├─ textures/
│  └─ audio/
├─ tests/
│  ├─ e2e/
│  ├─ visual/
│  └─ fixtures/
└─ src/
   ├─ app/
   │  └─ projects/[slug]/
   ├─ features/
   │  ├─ intro/
   │  ├─ story/
   │  │  └─ chapters/
   │  ├─ stack/
   │  ├─ projects/
   │  └─ contact/
   ├─ components/
   │  └─ ui/
   ├─ icons/
   │  ├─ svg/
   │  └─ generated/
   ├─ animation/
   ├─ webgl/
   │  ├─ effects/
   │  └─ shaders/
   ├─ content/
   ├─ lib/
   ├─ store/
   └─ styles/
```

| Pasta | Responsabilidade |
|---|---|
| `src/app` | Rotas e layouts |
| `src/features` | Seções independentes do site |
| `src/components/ui` | Componentes visuais reutilizáveis |
| `src/icons` | Biblioteca de ícones |
| `src/animation` | Rolagem e presets de animação |
| `src/webgl` | Canvas, efeitos e shaders |
| `src/content` | Textos, projetos e stacks em MDX |
| `src/lib` | Utilitários e leitura de conteúdo |
| `src/store` | Estado global |
| `src/styles` | Estilos globais, tokens e faixas de tela |
| `infra` | Ambientes, orçamentos e scripts |
| `tests` | Testes de ponta a ponta e visuais |
| `docs` | Documentação |

Arquivos que as ferramentas exigem na raiz, como `.github/`, `vercel.json` e configs, ficam na raiz.
