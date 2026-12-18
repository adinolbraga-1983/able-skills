---
name: grade-e-layout
description: Grade editorial e sistema de layout para designer — sistemas de colunas, modular, baseline e grade suíça, margens, sangria e gutter, escolha da grade pelo formato (feed 4:5, story 9:16, A4, embalagem, KV e desdobramentos), hierarquia dentro da grade e quebra intencional, guias e templates reutilizáveis em Illustrator, Photoshop, InDesign e Figma, com biblioteca própria de grades como rota custo zero em vez de plugin pago. Use quando o usuário pedir grade, grid, guias de layout, margem, alinhamento, template de peça, desdobramento de KV ou organização de página/carrossel/embalagem.
---

# Grade e layout: sistema antes da peça

Grade não é enfeite de bastidor nem prisão criativa. É a **decisão repetível** que faz peças diferentes parecerem da mesma família e permite desdobrar um KV em dez formatos sem reinventar a página dez vezes. Quem monta cada peça "no olho" paga o preço no desdobramento: nada alinha, nada conversa, tudo parece primo distante.

Esta skill é o método próprio de montar e reutilizar grades — sem depender de plugin pago. Plugin que desenha guia em poucos cliques vende conveniência, não conhecimento: a grade certa continua sendo decisão do designer, e a biblioteca de arquivos-modelo montada uma vez entrega a mesma conveniência a custo zero. Combine com `combinacao-de-fontes` (baseline e leading nascem juntos), `carrossel-photoshop-ia` (grade aplicada aos cards) e `design-figma-ia` (grade como layout grid e token no Figma). **Quando a peça for da Able: feed 4:5 em 1080×1350, margens consistentes em toda a série, Space Grotesk bold nos títulos.**

## Quando usar

- Começar peça ou série nova: carrossel, campanha, editorial, embalagem, apresentação.
- Desdobrar KV para vários formatos mantendo o mesmo sistema visual.
- Corrigir peça onde tudo flutua: alinhamentos aleatórios, respiros diferentes a cada bloco.
- Criar template reutilizável para cliente ou para a própria produção recorrente.
- Avaliar se vale pagar plugin de grades ou montar a biblioteca própria.

Não use para: forçar grade rígida em peça cuja linguagem é colagem/caos controlado (aí a grade é interna e invisível, não régua aparente), nem para "organizar" arte final de outro designer sem entender a intenção dela.

## Os sistemas de grade

Escolha pelo tipo de conteúdo, não pelo gosto:

- **Colunas** — o cavalo de batalha. Divide a largura útil em colunas com gutter entre elas; texto e imagem ocupam 1, 2, 3… colunas. Serve para editorial, site, carrossel e KV. 6 colunas é o ponto doce: divide em metades, terços e sextos. 12 colunas quando o layout é complexo ou web.
- **Modular** — colunas × linhas, formando módulos (retângulos) onde cada bloco mora. É a grade do cartaz suíço e do feed bem construído: imagem ocupa 4 módulos, título 2, assinatura 1. Ótima quando a peça mistura foto, número grande e texto curto.
- **Baseline** — linhas horizontais invisíveis no ritmo do leading do texto. Todo bloco de texto "pousa" na mesma pauta, como papel pautado. É o que faz página dupla e carrossel parecerem costurados. Nasce junto com a tipografia: defina corpo e leading primeiro (ver `combinacao-de-fontes`), a baseline é múltiplo ou submúltiplo desse leading.
- **Grade suíça (estilo internacional)** — não é um desenho, é uma disciplina: grade modular rigorosa, alinhamento à esquerda, hierarquia por tamanho e peso (não por enfeite), muito espaço em branco ativo, fotografia e tipografia como únicos atores. Use como referência de rigor mesmo quando a peça final é mais solta.

Regra de bolso: **comece com colunas + baseline**. Modular entra quando há muitos blocos de tamanhos variados; suíça é o padrão de exigência, não um preset.

## Anatomia: margem, gutter, sangria

- **Margem** — o respiro entre o conteúdo e a borda. Margem generosa comunica confiança; margem apertada comunica urgência ou economia. O erro não é margem grande ou pequena, é margem diferente em cada peça da série.
- **Gutter (calha)** — o espaço entre colunas. Gutter estreito agrupa; gutter largo separa e areja. Em tela, 16–32 px; em impresso, 3–6 mm. Gutter menor que o leading do texto costuma embolar a leitura.
- **Sangria** — a sobra da arte além da linha de corte, para a guilhotina não deixar filete branco. Impresso: 3 mm padrão (5 mm em embalagem e grandes formatos). Fundo, foto e cor que encostam na borda **sangram**; texto e logo nunca.
- **Área de segurança** — a faixa interna onde nada importante pode morar: dentro do corte no impresso (mínimo 5 mm), fora da interface no digital (topo e rodapé do story têm botões e legenda por cima). Margem de layout e área de segurança são coisas diferentes: a primeira é estética, a segunda é sobrevivência.

## Tabela de grades por formato

Ponto de partida testável — ajuste ao projeto, mas ajuste uma vez e trave no template:

| Formato | Grade sugerida | Margem | Gutter | Observações |
|---|---|---|---|---|
| Feed 4:5 (1080×1350) | 6 colunas + baseline de 12 px | 72 px laterais, 72–96 px topo/rodapé | 24 px | Padrão Able. Título pode ocupar 6 colunas; apoio, 4–5. Logo sempre na mesma posição da série |
| Story/Reels 9:16 (1080×1920) | 6 colunas | 72 px laterais | 24 px | Segurança: ~250 px no topo e ~340 px no rodapé livres de texto essencial (interface por cima) |
| Carrossel (série 4:5) | Mesma grade do feed em todos os cards | Idêntica em todos | Idêntico | O que muda é o conteúdo, nunca a margem. Numeração e logo em posição fixa viram assinatura |
| A4 impresso (210×297 mm) | 6 ou 12 colunas + baseline do texto | 15–20 mm (interna maior se encadernar) | 4–5 mm | Sangria de 3 mm. Baseline alinhada ao leading do corpo (ex.: texto 10/14 pt → pauta de 14 pt ou metade) |
| Embalagem | Grade por painel, a partir da faca | Segurança mínima de 5 mm do corte e das dobras | Conforme painel | Frente é cartaz; verso é tabela. Código de barras e informações legais têm área própria — grade nenhuma atropela norma |
| KV + desdobramentos | Grade-mãe proporcional (módulo em % da largura) | Proporcional ao formato | Proporcional | Defina o sistema em proporção, não em pixel: margem de 6,5% da largura funciona do story ao outdoor. Cada desdobramento herda colunas e posições relativas |
| Apresentação 16:9 | 12 colunas | 64–96 px em 1920×1080 | 24–32 px | Título sempre no mesmo eixo; dado grande ocupa módulo próprio, não flutua |

## Hierarquia dentro da grade — e a quebra intencional

A grade organiza; a hierarquia decide o que se lê primeiro:

1. **Um elemento manda.** Título ou imagem ocupa mais módulos, quebra a margem ou sangra — um só. Se dois elementos mandam, nenhum manda.
2. **Alinhamento é argumento.** Borda esquerda comum para título, apoio e assinatura cria um eixo que o olho segue sem esforço. Centralizar tudo apaga o eixo e achata a peça.
3. **Espaço em branco é bloco.** Respiro entre título e apoio (na Able, cerca de 0,65× o tamanho do título) faz parte da grade, não é sobra. Peça cheia até a margem parece panfleto, mesmo com grade perfeita.
4. **Quebre a grade uma vez, de propósito.** Foto que invade a margem, número gigante atravessando colunas, palavra que vaza do módulo: a quebra só funciona porque o resto obedece. Quebra em todo bloco não é ousadia, é ausência de sistema.
5. **Repita posições na série.** Logo, numeração, assinatura e CTA no mesmo lugar em todas as peças. A repetição é o que transforma grade em identidade.

## Guias e templates por ferramenta

A grade só vira sistema quando está salva no arquivo, não na cabeça:

- **Illustrator** — pranchetas por formato, camada "GUIAS" travada com as linhas da grade (guias de verdade ou retângulos-fantasma sem preenchimento), estilos de parágrafo/caractere salvos. Salve como modelo (`.ait`) por formato.
- **Photoshop** — layout de guias salvo como preset (colunas, margens, gutter), pranchetas para a série, objetos inteligentes para logo e assinatura. Nos cards gerados por script (ver `carrossel-photoshop-ia`), a grade vai embutida nas coordenadas — confira se o script respeita a mesma margem do template manual.
- **InDesign** — página-mestre com margens, colunas e grade de linha de base; estilos de parágrafo com alinhamento à baseline ligado. É a ferramenta onde grade editorial mora de verdade.
- **Figma** — layout grids salvos como estilo (colunas + gutter + margem), variáveis para espaçamento, auto-layout dentro dos módulos. A grade vira token e a IA conectada lê o sistema (ver `design-figma-ia`).

Em todas: **nomeie a grade** (`feed-4x5-6col-m72`, `a4-12col-base14`) e anote margem/gutter no nome ou numa camada de instrução. Grade sem nome vira grade refeita.

## A rota custo zero: biblioteca própria de grades

Em vez de pagar plugin para desenhar guia, monte uma vez a sua biblioteca:

1. **Liste os formatos recorrentes** — para a Able e clientes típicos: feed 4:5, story 9:16, carrossel, A4, apresentação 16:9, embalagem quando houver faca. Seis a dez arquivos cobrem 95% da produção.
2. **Crie um arquivo-modelo por formato** — documento vazio com guias travadas, margens, estilos de texto de partida, logo e assinatura em posição (camada oculta ou objeto inteligente), área de segurança marcada.
3. **Guarde numa pasta única e versionada** — `grades/` com subpastas por ferramenta; nome no padrão `formato-colunas-margem.ext`. Folha de prévia (um PDF/PNG com todas as grades desenhadas) ajuda a escolher sem abrir arquivo por arquivo.
4. **Comece toda peça duplicando o modelo** — nunca do documento em branco. O ganho do plugin (poucos cliques) vira o ganho do template (zero clique de grade).
5. **Script simples, quando fizer sentido** — se um formato novo aparece toda semana, um script curto que cria as guias a partir de margem/colunas/gutter resolve: no Photoshop, por exemplo, um ExtendScript que lê os três números e adiciona as guias verticais e horizontais ao documento ativo. Escreva uma vez, teste num arquivo descartável, guarde junto da biblioteca. Script seu, auditável, sem mensalidade.
6. **Plugin pago só com conta feita** — se o volume de formatos únicos for alto e a biblioteca não der conta, aí sim avalie plugin: preço, licença por máquina/usuário, funciona nas suas versões de Illustrator/Photoshop/InDesign? Conveniência se compra com número, não com reel.

## Fluxo passo a passo

1. **Formato e destino primeiro** — tamanho final, tela ou impresso, corte/sangria/interface por cima. Grade sem destino é desenho.
2. **Conteúdo real na mesa** — headline mais longa, texto de apoio, imagem, assinatura, CTA. Grade desenhada para lorem quebra no primeiro texto de verdade.
3. **Escolha o sistema** — colunas (+ baseline se há texto corrido; modular se há muitos blocos). Use a tabela como ponto de partida.
4. **Trave margem, gutter e segurança** — e anote os números. Série inteira herda os mesmos.
5. **Monte com hierarquia** — um elemento manda, eixo de alinhamento claro, respiro como bloco.
6. **Quebre uma vez, se a peça pedir** — e só uma.
7. **Teste em tamanho real** — celular para social, prova impressa ou zoom 100% para impresso. Margem que some no corte e texto sob botão de story só aparecem no teste.
8. **Salve como template** — a peça aprovada vira o modelo da próxima. Biblioteca cresce do trabalho real, não de exercício.

## Armadilhas

- **Grade bonita que não aguenta texto real** — headline de duas linhas vira quatro, apoio dobra, e a grade "perfeita" desaba. Desenhe para o pior caso de conteúdo, não para o ideal.
- **Margem que some no corte** — arte sem sangria ou texto colado na borda: a guilhotina e o crop da plataforma cobram. Segurança não é margem estética.
- **Desdobramento sem sistema** — KV aprovado em um formato e refeito "no olho" nos outros: cada peça com margem e eixo próprios, campanha sem família. Grade-mãe proporcional resolve antes.
- **Colunas demais** — 12 colunas em card de Instagram é precisão fingida; 6 bem usadas vencem 12 ignoradas.
- **Baseline decorativa** — pauta que não é múltiplo do leading: texto nenhum pousa nela e ela vira ruído visual no arquivo.
- **Quebra em todo bloco** — se tudo vaza da grade, não há grade; há bagunça com guias ligadas.
- **Template que ninguém usa** — biblioteca sem nome claro, sem prévia e fora do caminho do trabalho vira pasta morta. Modelo bom é o que se duplica sem pensar.

## Limites honestos

Grade não salva conceito fraco nem texto ruim — ela expõe os dois mais rápido, o que já é serviço. Formato novo de plataforma muda área de segurança sem avisar: confira a interface atual antes de fechar série longa. E biblioteca própria exige uma tarde de montagem e disciplina de uso; quem não duplica o modelo volta a pagar o custo no olho, plugin ou não.

## Psicologia do olhar (2026-12-18)
Espaço em branco guia, hierarquia ordena, cor emociona e o efeito Von Restorff faz o diferente ser lembrado: um elemento que quebra o padrão por peça, não cinco. Design que prende é cérebro, não enfeite.
