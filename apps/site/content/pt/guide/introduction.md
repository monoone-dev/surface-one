---
title: "Introdução"
description: "O que é o SurfaceOne, em que ele se baseia e como os pacotes se encaixam."
order: 1
---

SurfaceOne é o design system por trás do IndexOne, extraído em pacotes que qualquer app pode usar. Ele segue as convenções do **shadcn/ui**, portadas para Angular pela anatomia do **spartan/ui**, e lê todos os valores de design tokens.

## Pacotes

- `@surface-one/tokens` — CSS independente de framework: tokens, as seis skins nos modos claro e escuro, cores de destaque e fontes latin-ext.
- `@surface-one/angular` — os componentes. Cada família de componentes tem seu próprio entry point, como `@surface-one/angular/button`.

`@surface-one/vue` leva os mesmos componentes para Vue 3 e Nuxt (com o módulo `@surface-one/vue/nuxt`), e `@surface-one/react` para React 19 e Next.js. Todos compartilham `@surface-one/tokens`, para que um tema fique idêntico em qualquer framework.

`@surface-one/react-native` os leva para iOS e Android, com os mesmos tokens resolvidos para React Native. Veja [React Native](/guide/react-native).

## Baseado em spartan/ui, shadcn/ui e Nuxt UI

- **spartan/ui** (ng-spartan) — a anatomia Angular: partes baseadas em diretivas, nomes de inputs e comportamento.
- **shadcn/ui** — o núcleo visual: variantes, tamanhos e os estilos sobre os quais nossas skins são construídas.
- **Nuxt UI** — a documentação: categorias de componentes, templates, o servidor MCP e as skills de agente.

## Princípios

- **Somente tokens.** Os componentes consomem `var(--token)`; uma skin redeclara tokens e nunca cria um fork de um componente.
- **Nativo primeiro.** Um botão é um `<button>`, um seletor é um `<select>`. O ARIA preenche as lacunas que o HTML nativo deixa.
- **Signals e zoneless.** Componentes standalone, OnPush, inputs, models e outputs com signals.
- **Ilhas opacas sobre um único painel de vidro.** O conteúdo fica sempre sobre uma superfície opaca; só a moldura do app mostra o fundo pintado e nada é desfocado — uma interface tranquila com um destaque contido.

## Nomenclatura

Todo seletor de elemento começa com `sone-` (`<sone-dialog>`, `<sone-switch>`) e toda diretiva de atributo com `sone` (`button[soneBtn]`, `[soneCard]`). Os símbolos TypeScript começam com `Sone`.

::note
Quer explorar todos os estados de um componente? O [Storybook](/storybook/) renderiza cada um com controles ao vivo.
::
