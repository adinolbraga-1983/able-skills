---
name: fonte-propria-ia
description: Fonte display proprietária com IA programando a ferramenta de desenho — glifo de referência desenhado à mão define grade e parâmetros de estilo, a IA escreve um editor ao vivo com controles globais (linhas, colunas, escala, espaçamento, arredondamento, fusão), expansão para o conjunto completo com acentos do português, teste em palavra e tamanho reais, kerning básico, exportação OTF/TTF e licença própria registrada. Use quando o usuário quiser criar fonte própria ou exclusiva para marca/campanha, tipografia pixel/modular/display com sistema, ou avaliar se vale desenhar fonte em vez de licenciar uma pronta.
---

# Fonte própria com IA: a IA escreve o sistema, você desenha a letra

A tese que organiza esta skill: **IA não faz tipografia, mas escreve o código do sistema que faz**. Quem decide a forma da letra é o designer, num glifo de referência desenhado à mão. A IA entra como programadora da ferramenta — um editor de desenho ao vivo, com controles globais que aplicam a mesma regra a todos os glifos. É assim que uma fonte pixel, modular ou "líquida" deixa de ser 60 desenhos manuais inconsistentes e vira um sistema repetível: mudou o arredondamento, muda o alfabeto inteiro junto.

Para escolher e parear fontes prontas, ver `combinacao-de-fontes`; para a fonte como parte do sistema de marca, `identidade-visual-estrategica`; para a grade que a fonte vai habitar nas peças, `grade-e-layout`.

## Quando usar

- Marca ou campanha cuja voz é tipográfica: a letra é o ativo reconhecível, não um acessório.
- Display com sistema construtivo claro — pixel, modular, grade de pontos, stencil, traço único — onde uma regra gera a família inteira.
- Peça ou produto que pede exclusividade real: ninguém mais tem aquela letra, e isso aparece no resultado.
- Protótipo rápido de direção tipográfica para apresentar ao cliente antes de investir em desenho fino.

Não use para: texto corrido, interface, documento ou qualquer leitura longa (fonte display própria quase nunca sustenta parágrafo); prazo curto com entrega fechada; ou quando uma fonte licenciada resolve com menos risco. Fonte própria por vaidade é custo de manutenção disfarçado de originalidade.

## O glifo de referência manda

Tudo começa em **um glifo desenhado à mão** — de preferência um caractere com muita informação estrutural: o `&`, o `R`, o `a` minúsculo, o `g`. Um `&` bem desenhado revela curva, diagonal, junção, ritmo e atitude de uma vez. Desenhe no Illustrator (ou papel escaneado) sobre uma grade declarada, e escreva os parâmetros antes de qualquer código:

1. **Grade** — módulo base, linhas e colunas por glifo, altura-x, ascendentes e descendentes em unidades do módulo.
2. **Traço** — espessura em módulos, contraste (uniforme ou com eixo), terminal (reto, arredondado, cortado em ângulo).
3. **Junção** — como os módulos se fundem: canto vivo, filete, fusão "líquida" entre células vizinhas, sobreposição.
4. **Ritmo** — largura padrão, respiro lateral (sidebearing) como fração do módulo, o que é fixo e o que varia por letra.
5. **Proibições** — o que a fonte nunca faz (curva livre, serifada, peso variável sem regra). Proibição escrita é o que mantém 60 glifos parecendo uma família.

Sem esse documento de parâmetros, a IA programa uma ferramenta genérica e você volta a desenhar letra por letra dentro dela — o pior dos dois mundos.

## A ferramenta: controles globais, prévia de texto real

Peça à IA um editor de desenho ao vivo (página HTML/canvas ou script) com, no mínimo:

- **Grade editável por glifo** — clicar acende/apaga módulo, com o desenho de referência ao fundo como guia.
- **Controles globais** — linhas, colunas, escala do módulo, espaçamento entre células, arredondamento dos cantos, grau de fusão entre módulos vizinhos, espessura do traço. Global significa: mexeu num controle, todos os glifos já desenhados respondem — é isso que permite afinar o estilo depois de desenhar o alfabeto, em vez de redesenhar.
- **Prévia de texto real** — campo onde você digita palavra e frase de verdade ("Able Branding", o nome do cliente, a headline da campanha) e vê a fonte trabalhando, em vários tamanhos, claro sobre escuro e escuro sobre claro.
- **Exportação** — SVG por glifo ou fonte compilada (ver abaixo), e salvar/carregar o projeto em arquivo (JSON) para não perder o trabalho ao fechar a aba.

Audite o código gerado como qualquer código de terceiro: ele roda local, não envia seus desenhos para servidor nenhum sem você saber, e o arquivo do projeto fica com você.

## Expansão: o conjunto completo, sem atalho no português

Desenhe na ordem que expõe problema cedo:

1. **Caixa alta e baixa** completas — comece pelas letras-problema do sistema (`R`, `a`, `g`, `s`, `e`, `Q`) e só depois as fáceis (`H`, `O`, `I`).
2. **Acentos do português, obrigatórios e desenhados, não improvisados**: `ç ã õ é ê à ü á í ó ô ú â`. Acento é parte do desenho: posição, tamanho e ângulo seguem o parâmetro de estilo. Fonte brasileira sem `ç` e `ã` bem resolvidos nasce quebrada — e o teste é palavra real: "ação", "coração", "você", "açaí".
3. **Números** — tabulares se a fonte vai aparecer em preço, data ou placar; confira `1`, `4` e `7`, os que mais confundem.
4. **Pontuação e sinais** — `. , ! ? : ; - – — ' " ( ) / & @ % R$`. O `&` do glifo de referência entra aqui como cidadão, não como enfeite.
5. **Teste em palavra real e tamanho real** — nome da marca, headline mais longa da campanha, no tamanho final da peça e no celular. Fonte display que só funciona no "Aa" gigante da apresentação não funciona.

## Espaçamento e kerning básico

Fonte sem espaçamento pensado é desenho solto, não tipografia:

- **Sidebearings por regra** — respiro lateral como fração do módulo, ajustado por classe de forma: letra reta (`H`) pede menos respiro que letra redonda (`O`) ou diagonal (`A`, `V`).
- **Kerning dos pares óbvios** — `AV`, `VA`, `To`, `Yo`, `r.` e os pares que aparecem nas palavras reais do projeto. Kerning fino de todos os pares é ofício de type designer; o básico bem feito resolve 90% do incômodo visível.
- **Teste de cor tipográfica** — parágrafo de caixa alta e baixa em corpo grande, olhando de longe: manchas escuras e buracos claros denunciam espaçamento irregular melhor que qualquer número.

## Exportação, instalação e licença

1. **Exporte OTF ou TTF** a partir dos glifos (a própria ferramenta pode compilar, ou exporte SVG e compile num editor de fontes gratuito como o FontForge). Nomeie a família, defina versão e preencha os metadados de autoria — fonte sem metadado vira órfã no computador do cliente.
2. **Instale e teste onde vai ser usada** — Illustrator, Photoshop, Figma, navegador (webfont com `@font-face`). Confira acento, kerning e peso em cada destino; nem todo programa lê a tabela da fonte do mesmo jeito.
3. **Registre a licença por escrito**, mesmo sendo sua: quem é o dono (você, a Able ou o cliente), onde pode usar (marca, campanha, produto), exclusividade (o cliente é o único? por quanto tempo?), se pode sublicenciar, modificar ou revender, e o que acontece no fim do contrato. Fonte proprietária entregue sem esse papel é disputa futura esperando data.
4. **Guarde o projeto-fonte** — arquivo da ferramenta, parâmetros escritos e glifo de referência arquivados junto do brandbook. Sem isso, corrigir um glifo daqui a um ano é arqueologia.

## Quando vale, quando é vaidade

| Situação | Veredito |
|---|---|
| Marca com voz tipográfica, letra como ativo reconhecível | Vale — é diferenciação que concorrente não compra pronta |
| Campanha ou lançamento com headline como protagonista | Vale — display exclusiva em peça de impacto |
| Sistema construtivo claro (pixel, modular, grade) | Vale — a ferramenta multiplica seu desenho |
| Texto corrido, interface, documento, legenda longa | Não vale — legibilidade e hinting são ofício; licencie uma fonte de texto |
| Prazo curto, entrega fechada, cliente sem verba de sistema | Não vale — fonte pronta boa ganha de fonte própria apressada |
| "Para ficar diferente" sem papel claro na marca | Vaidade — diferença sem função vira ruído e manutenção |

## Armadilhas

- **Começar pelo código, não pelo glifo** — ferramenta sem desenho de referência gera fonte genérica com sotaque de template.
- **Acento como remendo** — desenhar o alfabeto "internacional" e colar acento no fim: o `ã` denuncia. Acento entra no desenho, desde o parâmetro.
- **Controle global que não é global** — se ajustar arredondamento exige redesenhar glifo a glifo, a ferramenta falhou no único trabalho dela.
- **Testar só no gigante** — display linda em 200pt e ilegível no tamanho da peça. Tamanho real, palavra real, celular na mão.
- **Kerning zero** — letras bem desenhadas com espaçamento de fábrica parecem amadoras em qualquer headline.
- **Entregar sem licença escrita** — exclusividade presumida vira conflito quando o cliente usa a fonte em outro produto ou troca de agência.
- **Confundir display com texto** — usar a fonte própria no parágrafo porque "ficou bonita": legibilidade manda, e ela cobra em leitura abandonada.

## Limites honestos

- Fonte display não é fonte de texto: sem desenho para corpo pequeno, ela não sustenta leitura longa nem interface.
- Kerning fino, hinting e múltiplos pesos bem interpolados são ofício especializado; esta skill entrega display funcional e exclusiva, não uma família profissional completa.
- Acessibilidade não é opcional: contraste, tamanho mínimo e distinção entre caracteres parecidos (`I`, `l`, `1`, `O`, `0`) decidem se a fonte pode assinar peça pública.
- A IA acelera o sistema, não o julgamento: quem aprova cada glifo, palavra de teste e espaçamento é o designer — letra errada em escala é só erro mais rápido.
