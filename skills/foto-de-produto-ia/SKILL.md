---
name: foto-de-produto-ia
description: Gera ou edita foto de produto com IA que parece fotografada, não renderizada — nomeando a textura de cada material (metal escovado, trama de tecido, plástico fosco, vidro e líquido com refração), luz de estúdio com reflexo controlado, fundo e sombra de contato, mantendo forma, rótulo, texto e cor da marca intactos. Use quando o usuário pedir foto de produto com IA, packshot, imagem de e-commerce, campanha de produto, upscale com textura realista ou variação de cenário sem mudar o produto.
---

# Foto de Produto com IA

O que denuncia produto gerado por IA não é a resolução, é o material: metal sem direção de escova, tecido sem trama, plástico com brilho de espelho, vidro que não refrata. Render trata toda superfície como o mesmo plástico liso; fotografia mostra cada material respondendo à luz do seu jeito. Esta skill é o método para pedir isso ao gerador — nomear material, acabamento e luz com precisão — sem deixar a IA redesenhar o produto no caminho.

A regra que organiza tudo: **a IA muda o cenário e a luz, nunca o produto.** Forma, rótulo, texto e cor são do cliente; o resto é direção de arte.

Geradores respondem melhor em inglês: monte o raciocínio em português e entregue o prompt final em inglês, explicando as escolhas.

## Quando usar

- Packshot e imagem de e-commerce (fundo branco, recorte limpo) a partir de foto real do produto.
- Campanha e social (4:5, 9:16) com o produto em cenário que não foi fotografado.
- Variações de fundo, estação ou contexto mantendo o mesmo produto reconhecível.
- Upscale e recuperação de textura de foto de produto existente, sem inventar detalhe.
- Conceito e pré-visualização de embalagem ainda em desenvolvimento (declarado como conceito).

Não use para: fazer o produto parecer maior, mais nobre ou mais eficaz do que é; "antes e depois" de resultado; substituir foto real quando o cliente vende exatamente aquilo que a imagem mostra (caimento, textura e cor de roupa e cosmético são o produto); ou produto de terceiro sem autorização.

## Ponto de partida: foto real sempre que o produto existe

Se o produto existe fisicamente, a imagem nasce de uma foto real dele — celular com luz de janela já serve como referência. A IA entra para limpar fundo, trocar cenário, ajustar luz e gerar variações **a partir** dessa referência, com o peso de identidade alto. Gerar do zero só para conceito, protótipo e embalagem que ainda não saiu do papel; nesse caso a imagem é conceito, não foto, e deve ser tratada assim na entrega.

Foto de referência boa: produto inteiro no quadro, ângulo que mostra o rótulo legível, luz difusa sem reflexo estourado, fundo neutro. Referência ruim contamina todas as variações.

## Nomear o material: o bloco que separa foto de render

Descreva cada superfície pelo acabamento físico, não por adjetivo de qualidade. É o mesmo princípio da pele na skill `retrato-realista-ia`: textura concreta vence superlativo.

- **Metal**: direção e grão da escova — `brushed stainless steel, fine horizontal brush lines, soft elongated highlights`. Metal polido pede reflexo de ambiente controlado, não brilho branco chapado.
- **Plástico fosco**: pontilhado fino da injeção — `matte injection-molded plastic, fine stippled texture, diffuse reflection, no mirror shine`.
- **Tecido**: trama e caimento — `woven cotton canvas, visible weave, natural folds, slight lint`. Tecido sem trama vira borracha.
- **Vidro e líquido**: luz atravessando, não só batendo — `clear glass, light refracting through the liquid, caustic highlights on the surface below, visible glass thickness at the base`.
- **Transparente (BOPP, filme, acrílico)**: refração e borda — `transparent film with subtle refraction, edge highlights, contents visible through the packaging`. Transparente sem borda some; com borda demais vira vidro.
- **Metálico / hot stamping**: brilho controlado e localizado — `metallic foil label, controlled specular highlight, not blown out`. Metálico estourado apaga o texto que está sobre ele.
- **Madeira, papel, cerâmica**: veio, fibra e poro — `natural wood grain, matte paper texture with slight fiber, glazed ceramic with soft reflection`.

E o que gera render (evite): `ultra realistic, 8k, masterpiece, perfect product shot, flawless, glossy` em tudo. "Glossy" genérico é o culpado número um: ele plastifica tecido, papel e fosco de uma vez.

## Luz, reflexo, fundo e sombra

1. **Luz de estúdio nomeada**: softbox lateral, luz de janela, contraluz para vidro. Direção e qualidade, como em `fotografia-ia-camera` — 50–85mm para produto sem distorcer proporção, abertura fechada o bastante para o rótulo inteiro nítido.
2. **Reflexo controlado**: em vidro e metal, o reflexo **é** a forma. Peça reflexo de janela/softbox desenhando a silhueta (`long softbox reflection along the bottle edge`) e proíba estouro (`no blown highlights, highlight detail preserved`).
3. **Fundo com função**: branco puro para e-commerce, cor da marca para campanha, cenário realista só quando ele vende contexto — fundo detalhado compete com o produto e multiplica erro.
4. **Sombra de contato**: produto sem sombra flutua; sombra dura demais denuncia recorte. `soft contact shadow beneath the product, natural falloff` ancora o objeto na superfície.
5. **Superfície de apoio coerente**: bancada, madeira, tecido — a textura do apoio segue a mesma regra do produto, nomeada, não genérica.

## Fidelidade: regra dura, não preferência

- **Rótulo e texto conferidos letra a letra** contra a foto real: nome, variante, peso/volume, selos. Texto fino e letra pequena são o primeiro lugar onde a IA inventa — se não dá para ler e conferir, não entrega.
- **Cor da marca amostrada** da foto real ou do manual, e comparada lado a lado na entrega. Cor gerada desvia: vermelho vira laranja, verde-limão vira amarelo. Desvio de cor de marca é defeito, não variação.
- **Forma e proporção intactas**: altura, gargalo, tampa, dobra da embalagem. Se a IA "melhorou" a silhueta, a imagem está errada mesmo bonita.
- **Nada que o produto não tem**: sem ingrediente voando que não está na fórmula, sem acessório que não acompanha, sem tamanho relativo enganoso ao lado de mão ou objeto de referência.

## Fluxo passo a passo

1. **Foto real de referência** (ou conceito declarado, se o produto não existe).
2. **Inventário de materiais**: listar cada superfície e seu acabamento antes de escrever o prompt.
3. **Definir o destino**: e-commerce fundo branco, campanha, social 4:5/9:16 — o destino decide fundo, margem e espaço para texto.
4. **Prompt em blocos**: produto e fidelidade ("keep the product, label and text exactly as in the reference") → materiais nomeados → luz e reflexo → fundo e sombra → câmera (lente, abertura, proporção final desde a origem).
5. **Gerar em lote pequeno**: 2–3 variações por vez, mudando uma coisa só (cenário **ou** luz), como na ficha de consistência de `ensaio-multiplos-angulos-ia`.
6. **Conferência de fidelidade**: rótulo letra a letra, cor amostrada, forma, reflexo sem estouro, sombra ancorando. Reprovou em fidelidade, descarta — não conserta com retoque o que nasceu errado.
7. **Upscale e textura por último**: ampliar depois de aprovada a imagem, pedindo textura do material nomeado; upscale não cria detalhe que o produto não tem, só maquia o que existe.
8. **Entrega no formato**: recorte e fundo conforme o canal, arquivo nomeado por produto/variante/canal, original de referência arquivado junto.

## Exemplos curtos de prompt

E-commerce, a partir de foto real:

```
Keep the product, label and all text exactly as in the reference photo.
Matte injection-molded plastic bottle, fine stippled texture, diffuse
reflection. Studio softbox light from the left, soft contact shadow,
pure white background, shot on 85mm lens, f/8, label fully sharp,
no blown highlights.
```

Campanha, vidro e líquido:

```
Keep the bottle shape, label and text unchanged from the reference.
Clear glass with light refracting through the amber liquid, caustic
highlights on the stone surface, long softbox reflection along the
bottle edge. Dark background, warm side light, 4:5 crop with copy
space above, photorealistic product photography, not a 3D render.
```

## Honestidade comercial

- A imagem não pode fazer o produto parecer **melhor do que é** — material mais nobre, tamanho maior, resultado que ele não entrega. Isso não é direção de arte, é propaganda enganosa.
- **Declarar imagem gerada/editada por IA** conforme as regras da plataforma e do CONAR quando for publicidade; em e-commerce, a foto principal deve representar o produto real que o cliente recebe.
- Produto de cliente só com **autorização e foto real de referência** dele; nada de gerar o produto do concorrente "parecido" para comparar.
- Conceito de embalagem ainda não produzida é apresentado como conceito, nunca como foto do produto final.

## Armadilhas

- **Texto do rótulo derretido**: letra pequena vira rabisco convincente de longe. Confira em 100% de zoom, não na miniatura.
- **Reflexo inventado**: vidro e metal ganham reflexo de ambiente que não existe na cena; reflexo errado denuncia mais que reflexo nenhum.
- **Transparente que vira vidro** (ou some): BOPP e filme pedem borda e refração sutis, nomeadas.
- **Cor que desvia em silêncio**: cada variação muda um pouco a cor da marca; amostre e compare em todas.
- **Cenário que rouba a cena**: fundo lindo, produto errado. A ordem de conferência é fidelidade primeiro, beleza depois.
- **Upscale como conserto**: ampliar imagem com rótulo quebrado só entrega o erro maior.

## Limites honestos

Rótulo pequeno e texto fino ainda quebram com frequência; reflexo em vidro e metal é o ponto fraco dos geradores; cor gerada desvia da cor real e exige conferência manual; e nenhuma variação de cenário substitui a foto real quando o que está à venda é a textura, o caimento ou a cor exata do produto. A IA acelera cenário, luz e variação — a verdade do produto continua vindo da foto dele.
