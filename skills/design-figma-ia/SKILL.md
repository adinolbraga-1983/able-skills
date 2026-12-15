---
name: design-figma-ia
description: Trabalha design de interface com IA conectada ao Figma (MCP ou equivalente) sem quebrar o sistema visual — prepara o arquivo com tokens, variáveis e componentes nomeados, pede criação, alteração ou revisão com escopo fechado, e checa consistência de cor, espaçamento e tipografia antes de aceitar. Use quando o usuário pedir para desenhar, alterar, revisar ou auditar tela, componente ou design system no Figma com ajuda de IA, ou avaliar uma skill de design de terceiros antes de instalar.
---

# Design no Figma com IA

IA conectada ao Figma não substitui direção de arte: ela executa rápido dentro de um sistema que o designer definiu. Se o arquivo está organizado, a IA acerta; se está bagunçado, ela multiplica a bagunça com confiança. A regra que atravessa esta skill: **a IA propõe, o designer aprova** — nada entra no arquivo oficial sem revisão humana.

## Quando usar

- Criar tela nova dentro de um design system existente (landing, app, painel, página de cliente).
- Alterar componente, estado ou variação sem quebrar o resto do arquivo.
- Revisar consistência: cor fora do token, espaçamento fora da grade, tipografia fora da escala.
- Documentar componente, gerar variações de estado (hover, erro, vazio, carregando).
- Avaliar uma skill ou plugin de design de terceiros antes de instalar.

Não use para: identidade visual do zero sem direção definida (aí o trabalho é conceito, não execução), ilustração autoral, ou arquivo de cliente sem backup e sem autorização de escrita.

## Antes de conectar: preparar o arquivo para a IA entender

A IA lê o que está nomeado. O que está solto, ela inventa. Antes do primeiro pedido:

- **Tokens e variáveis nomeados por função, não por aparência**: `cor/primaria`, `cor/texto-secundario`, `espacamento/16`, `raio/card`. Nome tipo `verde-claro-2` ensina a IA a escolher pela cor do dia, não pelo papel.
- **Estilos de texto e cor publicados**: título, subtítulo, corpo, legenda, botão — cada um com nome e uso. Sem estilo, cada tela nasce com um tamanho novo.
- **Componentes com nome claro e variantes nomeadas**: `Botao/Primario`, estado `padrao | hover | desabilitado`. Componente chamado `Frame 482` é invisível para a IA.
- **Auto-layout em tudo que se repete**: card, lista, formulário, cabeçalho. Sem auto-layout, a IA posiciona no olho e a tela quebra no primeiro texto mais longo.
- **Página de fundamentos separada**: paleta, escala tipográfica, grade de espaçamento (múltiplos de 4 ou 8) e exemplos de uso certo e errado. É a página que a IA deve ler primeiro — diga isso no pedido.
- **Nomes de página e frame que contam a história**: `01-Home`, `02-Servicos`, `rascunho-ia-2026-12-12`. Frame sem nome vira terra de ninguém.

Se o arquivo não tem nada disso, o primeiro pedido para a IA não é "desenha uma tela": é "audita este arquivo e propõe a estrutura de tokens e estilos". Sistema primeiro, tela depois.

## Pedir com escopo fechado

Pedido aberto gera tela genérica. Pedido fechado gera execução dentro do sistema:

1. **Contexto**: qual arquivo, qual página de fundamentos ler, qual marca e qual público.
2. **Escopo**: uma tela ou um componente por vez. "Refaz o site inteiro" é convite para a IA reescrever o que já estava aprovado.
3. **Restrições explícitas**: só tokens existentes, só estilos publicados, espaçamento na grade, nenhum componente novo sem avisar.
4. **O que não mexer**: logo, cor-assinatura, textos aprovados, componentes já validados pelo cliente.
5. **Formato da entrega**: criar em página nova de rascunho, nunca por cima da tela oficial; listar o que foi criado e o que fugiu do sistema.

Exemplo de pedido bem fechado:

> Lê a página `00-Fundamentos` deste arquivo. Cria, numa página nova chamada `rascunho-ia`, a tela de preços usando só os tokens e estilos publicados e os componentes `Botao/Primario` e `Card/Plano`. Espaçamento em múltiplos de 8. Não cria cor nem fonte nova. No fim, lista qualquer elemento que não conseguiu montar com o sistema atual.

## Fluxo de trabalho

1. **Backup**: duplicar a página (ou o arquivo, se for de cliente) antes de qualquer escrita da IA. Versão nomeada no histórico do Figma também vale — o que não vale é confiar no desfazer.
2. **Leitura**: pedir que a IA resuma o sistema que entendeu (tokens, estilos, componentes) antes de desenhar. Se o resumo está errado, a tela nasce errada.
3. **Proposta em rascunho**: a IA cria em página separada, identificada como rascunho.
4. **Revisão de consistência** (checklist abaixo) — feita pelo designer, com a IA listando desvios se ajudar.
5. **Ajuste fino humano**: hierarquia, respiro, alinhamento óptico, texto real no lugar de texto de mentira.
6. **Promoção**: só depois de aprovado o rascunho substitui ou entra na página oficial, e o histórico registra o que mudou.

## Checklist de revisão antes de aceitar

- [ ] Toda cor vem de token/variável? Nenhum hexadecimal solto, nenhum cinza "quase igual" ao do sistema.
- [ ] Todo texto usa estilo publicado? Nenhum tamanho inventado, nenhum peso fora da escala.
- [ ] Espaçamentos na grade (múltiplos de 4 ou 8), sem valor quebrado tipo 13 ou 27 sem motivo.
- [ ] Componentes são instâncias dos oficiais, não cópias soltas que vão dessincronizar.
- [ ] Auto-layout aguenta texto 30% mais longo e tela mais estreita sem quebrar.
- [ ] Hierarquia: dá para dizer em 3 segundos o que é título, o que é ação e o que é apoio?
- [ ] Contraste de texto sobre fundo passa no mínimo de acessibilidade (WCAG AA).
- [ ] Estados previstos: vazio, erro, carregando, desabilitado — ou a ausência deles foi decisão consciente.
- [ ] Texto real ou marcado como provisório; nada de lorem disfarçado de conteúdo final.
- [ ] Nada fora do escopo foi alterado: conferir o que a IA tocou além do pedido.

## Segurança: skill de terceiro e acesso de escrita

- **Skill de terceiro só instala depois de auditar o conteúdo**, como foi feito com o Hallmark: ler o arquivo inteiro, conferir o que ele manda o agente fazer, que arquivos acessa, se chama rede, se pede credencial. Skill é instrução executável disfarçada de texto — trate como código.
- **Nunca dar acesso de escrita a arquivo de cliente sem backup** e sem o cliente saber que uma IA vai operar no arquivo dele.
- Permissão mínima: leitura para auditar, escrita só na página de rascunho, nunca acesso de administrador por conveniência.
- Conferir plano, conta e limites da ferramenta (MCP e integrações mudam de preço e de cota): o que é grátis hoje pode virar pago ou limitado amanhã. Declarar o custo antes de prometer o fluxo para cliente.

## Armadilhas

- **IA confiante e errada**: ela apresenta desvio do sistema como decisão de design. O checklist existe porque o olho cansa.
- **Hierarquia achatada**: tudo do mesmo tamanho, tudo com o mesmo peso, CTA competindo com legenda. É o erro mais comum e o que mais denuncia tela gerada.
- **Detalhe fino**: alinhamento óptico, kerning de título, ícone desalinhado por 1px — a IA não vê, o designer vê.
- **Componente duplicado**: em vez de instanciar o oficial, a IA desenha um parecido. Hoje parece igual; na próxima atualização do sistema, ele fica para trás.
- **Texto de mentira convincente**: preço, depoimento e número inventados com cara de verdade. Conteúdo real vem do cliente, nunca do modelo.
- **Escopo que cresce sozinho**: pediu um card, a IA "melhorou" a página inteira. Escopo fechado e página de rascunho contêm isso.

## Limites honestos

- IA erra hierarquia e detalhe fino com frequência; o ganho é velocidade de execução e auditoria, não julgamento estético.
- MCP e integrações exigem plano, conta e permissões compatíveis, e têm limites de uso que mudam sem aviso — conferir antes de montar processo em cima.
- Arquivo desorganizado não vira design system por mágica: a preparação inicial é trabalho de designer e leva tempo.
- Tela aprovada no Figma não é página no ar: implementação, responsivo real e teste em aparelho continuam sendo outra etapa (ver `landing-pages`).

## Conexões

- `landing-pages`: quando a tela do Figma vira página de verdade, sem cara de template.
- `referencias-de-design`: prateleira para direção visual e para descobrir skills — sempre auditando antes de instalar.
- `combinacao-de-fontes`: escolha e pareamento tipográfico antes de virar estilo publicado no arquivo.

## Padrão Able

Quando o arquivo for da Able Branding, o sistema é o da marca e não se negocia com a IA: verde-limão `#E0FF00`, preto `#1D1D1B`, branco, Space Grotesk com bold nos títulos, logo oficial sem recolorir nem esticar, feed em 4:5 (1080×1350) quando a peça for social. Token da Able nasce com esses valores; sugestão da IA que fuja deles é desvio, não variação.
