---
title: "Regras de design"
description: "O que é uma boa tela feita com SurfaceOne: as regras que o IndexOne segue, para todas as apps."
order: 8
---

Tokens e componentes dão a cada app as mesmas peças. Estas regras dizem como juntá-las, para que uma tela de qualquer app MonoOne se leia da mesma forma. Vêm do IndexOne, e o skin Surface foi feito para torná-las fáceis de seguir.

## O que toda tela precisa fazer

- **Uma pergunta.** Escreva a pergunta da tela numa frase antes de construí-la. A maior coisa da tela responde a ela.
- **Dados primeiro.** O primeiro objeto real (uma linha, uma nota, uma resposta) começa nos 30% superiores de uma janela 1440×900. Busca, filtros, abas e títulos dividem esse espaço, e um controle de que ninguém precisa agora vai para um menu.
- **A tarefa principal está a um clique.** Dê um nome a ela e faça dela o único botão preenchido da tela.
- **Palavras reais.** Use as palavras que uma pessoa usa no trabalho. O estado interno nunca chega à tela.
- **Estados reais.** Toda tela tem seus estados vazio, carregando, erro e sem permissão. Um controle desativado continua legível e diz por que está desativado.

## Padrões a evitar

- **Rótulos em maiúsculas espaçadas em cada seção.** Use só a inicial maiúscula, 12–14 px, em cinza. No máximo um rótulo em maiúsculas por tela.
- **Palavras de engenharia** como “Synced to sequence 12”. Diga o que a pessoa ganha: “Atualizado”.
- **Uma empresa de exemplo como placeholder.** Um rótulo acima do campo; o placeholder só mostra o formato.
- **Uma fileira de botões contornados iguais com um destrutivo no meio.** Uma ação principal, o resto mais discreto. A ação destrutiva vem por último, sozinha, e diz a sua consequência.
- **Uma pílula de estado ao lado de um botão de outra altura.** Uma linha com uma só altura de controle: estado à esquerda, ação à direita.
- **Um cartão dentro de um cartão dentro de um diálogo.** Uma seção é um título e um painel. Nenhum painel dentro de outro.
- **Um ícone num quadrado colorido ou uma pílula saturada.** Um ícone cinza de 16 px ou nenhum; pílulas usam um tom pálido com texto escuro da mesma cor.
- **O mesmo estado em todas as linhas.** Mostre um estado só quando ele foge do normal ou pede ação.
- **Monoespaçada para datas e durações.** Use a fonte do texto com algarismos tabulares. Monoespaçada é só para IDs, chaves e código.
- **Um nome cortado para caber os detalhes.** O nome vence; os detalhes vão para uma dica ou uma segunda linha.
- **Ícones coloridos por tipo de objeto.** Um só conjunto de ícones cinza. A cor marca apenas estado ou algo que pede ação.
- **Interface antes dos dados.** Veja “Dados primeiro”.
- **Um anel de destaque pesado em repouso.** Um anel de foco forte só para o teclado; um campo em repouso fica discreto.
- **Travessões longos em rótulos.** Rótulos curtos: “Seus motores”, não “Avançado — seus próprios motores na nuvem”.

## Configurações

- Uma visão cobre uma área, e o nome dela é o título.
- Cada seção é um título, uma linha de descrição e um painel de linhas separadas por filetes.
- Um só modelo de salvar por visão: cada controle se salva sozinho, ou um botão Salvar por painel. Nunca os dois.
- Mostre o que uma configuração produz, por exemplo para onde vai o texto ou qual motor responde.
- Esconda as opções que não se aplicam aqui.

## Texto, cor e superfícies

- Títulos têm 18–24 px. Nada menor que 11 px.
- A cor vai nos dados, no estado e na única ação principal, não na interface.
- Cada superfície tem borda ou sombra, nunca as duas. Só o que flutua tem sombra.
- Sem gradientes, vidro ou brilhos em fundos, botões, cartões ou texto. A única exceção é o fundo pintado atrás do vidro da janela, e o conteúdo nunca fica sobre ele.
- Tabelas e listas usam filetes e alinhamento: sem linhas zebradas nem faixas de cabeçalho, e números alinhados à direita.
- Dados de exemplo parecem reais e batem. Nada de Acme, Lorem ipsum ou Fulano de Tal.

## Antes de mostrar uma tela

Responda por escrito olhando capturas em 1440 e 1024 px:

- A maior coisa responde à pergunta da tela e é lida primeiro?
- Todo bloco compartilha as bordas esquerda e direita? Há uma faixa morta ou um cartão esticado?
- A cor está só nos dados, no estado e na ação principal?
- Há palavras internas ou de engenharia?
- Algum dos padrões a evitar aparece nesta tela?

Corrija os três piores e olhe de novo, no máximo três rodadas.

## Produtos de referência

Compare uma tela com o produto indicado para o seu tipo de trabalho. Pegue como eles ordenam, pesam e espaçam as coisas; não copie a marca. O SurfaceOne continua fornecendo os tokens e os componentes.

- **Linear** — listas, linhas, estados, configurações, uma interface discreta.
- **ClickUp** — hierarquia de espaços de trabalho, alternar visões dos mesmos itens.
- **Claude Desktop** — uma conversa: thread, campo de mensagem, fontes, lista de conversas.
- **Codex desktop** — passos de trabalho visíveis, tarefas longas, lista de conversas.

::note
Estas regras adaptam as regras de telas do Taste Skill (MIT, `github.com/Leonxlnx/taste-skill`). Os valores por trás delas — um único raio de 12 px, linhas discretas, uma só ação preenchida — são os padrões do skin Surface; veja [Tema](/theme).
::
