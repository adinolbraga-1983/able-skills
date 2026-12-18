---
name: foto-de-produto-ia
description: Gera ou edita foto de produto com IA que parece fotografada, não renderizada — nomeando a textura de cada material (metal escovado, trama de tecido, plástico fosco, vidro e líquido com refração), luz de estúdio com reflexo controlado, fundo e sombra de contato, mantendo forma, rótulo, texto e cor da marca intactos. Inclui trava de produto em série (ficha de trava repetida palavra por palavra) para série produto+modelo sem o produto mudar entre imagens. Use quando o usuário pedir foto de produto com IA, packshot, imagem de e-commerce, campanha de produto, upscale com textura realista, variação de cenário sem mudar o produto ou série de imagens com modelo e o mesmo produto.
---

# Foto de Produto com IA

O que denuncia produto gerado por IA não é a resolução, é o material: metal sem direção de escova, tecido sem trama, plástico com brilho de espelho, vidro que não refrata. Render trata toda superfície como o mesmo plástico liso; fotografia mostra cada material respondendo à luz do seu jeito. Esta skill é o método para pedir isso ao gerador — nomear material, acabamento e luz com precisão — sem deixar a IA redesenhar o produto no caminho.

A regra que organiza tudo: **a IA muda o cenário e a luz, nunca o produto.** Forma, rótulo, texto e cor são do cliente; o resto é direção de arte.

Geradores respondem melhor em inglês: monte o raciocínio em português e entregue o prompt final em inglês, explicando as escolhas.

## Quando usar

- Packshot e imagem de e-commerce (fundo branco, recorte limpo) a partir de foto real do produto.
- Campanha e social (4:5, 9:16) com o produto em cenário que não foi fotografado.
- Variações de fundo, estação ou contexto mantendo o mesmo produto reconhecível.
- Série produto+modelo (campanha, social, e-commerce lifestyle): várias cenas com modelo e o **mesmo** produto, sem o tubo, o rótulo ou o tom mudarem de uma imagem para outra — ver "Trava de produto em série".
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

## Trava de produto em série: produto+modelo sem o produto mudar

Imagem avulsa tolera desvio pequeno; série não. Quando o mesmo produto aparece em várias cenas — sobretudo na mão ou ao lado de modelo — qualquer mudança de tubo, rótulo, cor ou proporção entre uma imagem e outra denuncia a IA e quebra a confiança na marca. A solução não é "pedir com mais ênfase": é travar o produto numa **ficha de trava** e repetir essa ficha **palavra por palavra** em todo prompt da série, variando só o que é cena.

É o mesmo princípio da ficha de consistência de `ensaio-multiplos-angulos-ia`, aplicado ao produto: **trava tudo que não muda, varia uma coisa só.**

### A ficha de trava (escrever uma vez, colar sem editar)

Monte a ficha a partir da foto real de referência e do manual da marca, nesta ordem:

1. **Embalagem**: formato e silhueta (tubo, frasco, pote, caixa), tampa/fecho, material e acabamento nomeados como no bloco de materiais — ex.: "tubo flexível fosco, tampa flip-top branca, ombro arredondado, costura selada no topo".
2. **Rótulo**: posição e hierarquia exatas (o que está no topo, no centro, na base), texto literal entre aspas — nome, variante, peso/volume, selos — e a ordem de leitura. Texto que não está na ficha, a IA inventa.
3. **Cor amostrada**: cor da marca tirada da foto real ou do manual, registrada como código quando houver (HEX/Pantone do manual) **e** como descrição visual ("verde-limão vivo, não amarelo") — gerador não lê código com precisão, mas a descrição ancora o tom; o código serve para a sua conferência depois.
4. **Proporção e escala**: relação altura×largura do produto e escala contra a mão/corpo do modelo — ex.: "tubo de 150 ml, altura aproximada da palma da mão, nunca maior que o antebraço". Escala errada é o erro mais comum com modelo: produto vira miniatura ou garrafa.
5. **Tom da série**: temperatura de luz e paleta que se repetem (luz quente de janela, fundo neutro claro), para a série parecer um ensaio só, não dez imagens soltas.

Guarde a ficha num arquivo do projeto (`trava-produto.md`) junto da foto de referência. Prompt da série = ficha colada + bloco da cena. Se precisar corrigir a ficha, corrija o arquivo e **regenere a série inteira** — corrigir só uma imagem recria o desvio que a trava existia para evitar.

### O que varia (e só isso)

- **Cena**: fundo, superfície, contexto de uso, props que não competem com o rótulo.
- **Luz**: direção e qualidade, dentro do tom travado.
- **Modelo**: pose, enquadramento, mão segurando, aplicando, ao lado do produto — com a escala da ficha respeitada. Se o modelo também precisa ser o mesmo em toda a série, ele ganha ficha própria (ver `ensaio-multiplos-angulos-ia`); não misture as duas fichas num parágrafo só.
- **Enquadramento**: 4:5, 9:16, close no rótulo, plano aberto — proporção final desde a origem, como no fluxo.

Uma variação por geração. Mudou cena **e** luz **e** pose ao mesmo tempo e o produto desviou, você não sabe qual bloco puxou o desvio.

### Prompts-modelo da série (originais, em português)

Preencha os colchetes uma vez na ficha; depois só troque o bloco final de cena. Se o gerador responder melhor em inglês, traduza a ficha inteira uma vez e trave a tradução — o que não pode é retraduzir a cada prompt.

Ficha de trava (colar idêntica em todos):

```
Produto travado, idêntico em todas as imagens da série: [tubo/frasco/pote]
de [material e acabamento], [formato e tampa], rótulo [posição] com o
texto exato "[NOME]", "[variante]" e "[peso/volume]" nesta ordem, cor da
marca [descrição do tom, ex.: verde-limão vivo, nunca amarelo], proporção
[altura x largura] e escala de [referência na mão/corpo]. Não redesenhar
a embalagem, não trocar fonte, cor, texto nem posição do rótulo.
```

Cena 1 — modelo segurando, campanha:

```
[ficha de trava colada aqui]
Modelo segurando o produto com uma mão, rótulo virado para a câmera e
totalmente legível, dedos sem cobrir o texto. Luz suave de janela pela
esquerda, fundo neutro claro, sombra de contato natural, foto publicitária
realista, lente 85mm, enquadramento 4:5 com respiro acima para título.
```

Cena 2 — uso/aplicação, social:

```
[ficha de trava colada aqui]
Modelo aplicando o produto, produto em primeiro plano nítido e rótulo
legível, gesto natural sem esconder a embalagem. Mesmo tom de luz da
série, cenário de banheiro claro e desfocado ao fundo, foto realista,
enquadramento 9:16.
```

Cena 3 — produto protagonista, modelo de apoio:

```
[ficha de trava colada aqui]
Produto sobre [superfície nomeada] em primeiro plano, modelo desfocado
ao fundo sem tocar a embalagem. Reflexo controlado sem estouro no
rótulo, sombra de contato ancorando o produto, foto de campanha
realista, enquadramento 4:5.
```

### Conferência da série (antes de entregar qualquer imagem)

1. **Lado a lado com a referência real**: silhueta, tampa, proporção. Desviou, descarta a imagem — não "aceita porque ficou bonita".
2. **Rótulo letra a letra em 100% de zoom**: nome, variante, peso/volume, selos, ordem dos textos. Mão de modelo cobrindo parte do texto não é desculpa para texto inventado na parte visível.
3. **Cor comparada entre as imagens da série**, não só contra a referência: amostre a cor da marca em cada imagem entregue; a série inteira tem que ler como o mesmo produto sob a mesma luz.
4. **Escala contra mão e corpo** em todas as cenas: mesmo produto, mesmo tamanho relativo.
5. **Tom consistente**: temperatura e paleta da ficha em todas; uma imagem fria no meio da série quente quebra o ensaio.

Reprovou em trava, regenera com a ficha intacta mudando só a cena. Nunca corrija desvio de produto editando a ficha para "combinar" com o erro.

### Modelo, consentimento e declaração

- Modelo gerado por IA é pessoa sintética: **não é cliente, não é depoimento, não assina resultado** ("antes e depois" com modelo sintético é propaganda enganosa, ver "Honestidade comercial").
- Modelo real identificável só com consentimento — por escrito para uso comercial — e nunca transformar foto de terceiro em "modelo da marca" sem autorização.
- **Declarar imagem gerada/editada por IA** conforme plataforma e CONAR quando for publicidade; em e-commerce, a foto principal continua sendo o produto real, e a série lifestyle não pode prometer tamanho, textura ou resultado que o produto não tem.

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

## Close-up 8K sem inventar detalhe (2026-12-18)
Ao ampliar detalhe de produto com IA, o modelo tende a inventar foil, relevo e textura de outro material. Prompt deve mandar reconstruir só o detalhe que já existe: bordas nítidas e textura real do material, design, cores e texto exatamente iguais. Trocar só o alvo entre colchetes: logo, costura, tampa, sola. Conferir rótulo letra por letra em zoom 100% antes de entregar.

## Foto de comida premium (2026-12-18)
Transformar foto comum de prato em foto de cardápio: ângulo alto quase zenital, prato levemente fora do centro, superfície escura fosca com muito espaço vazio, uma luz suave lateral caindo para sombra, brilho nos molhos e cor natural rica. O prato fica exatamente como foi montado; espaço vazio reservado para texto.
