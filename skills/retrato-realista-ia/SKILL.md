---
name: retrato-realista-ia
description: Escreve prompts para retrato fotorrealista gerado por IA com pele de verdade — poros, textura e imperfeições naturais — controlando luz, lente, câmera e cor, e evitando o efeito pele de plástico/boneca. Use quando o usuário pedir retrato realista, foto de pessoa gerada por IA, prompt de realismo de pele (skin realism), personagem consistente entre imagens ou correção de retrato artificial demais.
---

# Retrato Realista com IA

O que denuncia retrato de IA não é a resolução, é a pele: lisa demais, brilhante demais, simétrica demais. Pele de verdade tem poro, pelo fino, mancha, olheira leve e variação de cor. Esta skill é o método para pedir isso ao gerador com precisão de fotógrafo — luz, lente e filme — em vez de empilhar adjetivo ("ultra realistic, 8k, masterpiece"), que é justamente o vocabulário que produz boneca de cera.

Geradores respondem melhor em inglês: monte o raciocínio em português e entregue o prompt final em inglês, explicando as escolhas.

## Quando usar

- Retrato fotorrealista para campanha, conceito, personagem fictício ou banco de imagem próprio.
- Corrigir retrato gerado com cara de plástico, filtro de beleza ou render 3D.
- Manter o mesmo personagem reconhecível em várias imagens (série, carrossel, anúncio).
- Avatar ou apresentador fictício que depois vai para vídeo/lip sync (ver skill `video-e-imagem-ia`).

Não use para: retratar pessoa real identificável sem consentimento (regra dura, abaixo), foto documental ou jornalística, imagem que precise provar um fato, ou "antes e depois" de produto de pele/beleza — retrato gerado não é resultado de tratamento.

## Anatomia do prompt

Monte nesta ordem; cada bloco faz um trabalho que adjetivo genérico não faz:

1. **Sujeito concreto**: idade aproximada, traços, cabelo, expressão contida. "Mulher de 34 anos, sardas no nariz, cabelo castanho preso" gera pessoa; "mulher bonita" gera catálogo.
2. **Pele com textura**: poros visíveis, pelo fino (peach fuzz) contra a luz, leve brilho natural na zona T, pequenas imperfeições — mancha, pinta, linha de expressão, olheira discreta. É o bloco que separa foto de render.
3. **Luz com direção e qualidade**: de onde vem, dura ou difusa, temperatura. "Luz de janela lateral, difusa, fim de tarde" modela o rosto; "iluminação perfeita" achata.
4. **Lente e abertura**: distância focal e f-stop mudam a geometria do rosto. 85mm f/1.8 comprime e desfoca o fundo (retrato clássico); 35mm mostra ambiente e distorce de perto; f/8 deixa tudo nítido, cara de foto de documento ou editorial cru.
5. **Câmera e filme**: o nome de um processo fotográfico ancora o visual — filme 35mm com grão, médio formato, foto de celular sem filtro. Grão fino de filme disfarça metade dos artefatos de IA.
6. **Cor**: paleta e tratamento — tons de pele fiéis, contraste baixo, cor de filme quente, preto e branco com grão. Pele laranja ou saturada demais é assinatura de geração.
7. **Fundo e contexto**: ambiente simples e desfocado, ou fundo de estúdio com textura. Fundo detalhado compete com o rosto e multiplica erro.

## Vocabulário que funciona × o que gera boneca

Funciona (descreve física e fotografia):

- `visible skin pores, natural skin texture, fine facial hair, slight imperfections, freckles, subtle under-eye shadows`
- `shot on 85mm lens, f/1.8, shallow depth of field`
- `soft window light from the left, diffused daylight`
- `35mm film grain, Kodak Portra tones, muted colors` (processo, não marca de pessoa)
- `candid expression, looking slightly off camera, unretouched`

Gera pele de plástico (evite):

- `flawless skin, perfect skin, airbrushed, beauty filter, porcelain skin`
- `ultra realistic, hyper detailed, 8k, masterpiece, trending` — empilhar superlativo empurra o modelo para o visual de render promocional.
- `symmetrical face, perfect features` — rosto humano não é simétrico; pedir simetria é pedir boneca.

## Negativos (quando o modelo aceita)

Em modelos com campo de prompt negativo (Stable Diffusion e afins), o negativo faz metade do trabalho:

```
plastic skin, airbrushed, beauty filter, CGI, 3D render, doll-like,
over-smoothed, waxy, oversaturated, deformed hands, extra fingers,
asymmetric eyes, blurry, cartoon, illustration
```

Em modelos sem negativo (a maioria dos geradores fechados), traduza para afirmação: em vez de "sem filtro de beleza", peça "unretouched, raw photo, natural imperfections". Negação em prompt positivo costuma ser ignorada ou inverter o efeito.

## Fluxo

1. **Defina o uso antes do prompt**: onde a imagem vai rodar, tamanho final, se é personagem fictício ou referência autorizada, e se precisa declarar IA (regra abaixo). Isso decide modelo, licença e enquadramento.
2. **Escreva o prompt pela anatomia**, um bloco por vez, em inglês. Uma pessoa, uma luz, uma ideia por geração.
3. **Gere em lote pequeno e selecione como fotógrafo**: 4 variações, escolha pela pele e pelos olhos, não pelo "mais bonito". O mais bonito costuma ser o mais falso.
4. **Corrija um problema por vez**: pele lisa → reforce textura e grão; olho estranho → aproxime o enquadramento ou peça olhar fora da câmera; fundo errado → simplifique. Mudar tudo de uma vez perde o que já funcionou.
5. **Consistência de personagem**: fixe uma "ficha" do personagem (idade, traços, cabelo, marca registrada como pinta ou cicatriz leve) e repita a ficha palavra por palavra em cada prompt; quando o modelo aceitar, use a melhor imagem como referência de personagem/rosto e varie só luz, roupa e fundo. Aceite variação: consistência total entre gerações ainda não existe sem treino dedicado.
6. **Pós-produção leve, sem apagar textura**: ajuste exposição, cor e corte; grão fino por cima unifica. Nada de suavização de pele, clareamento de olho ou "embelezamento" — é exatamente o que devolve a cara de IA. Texto, logo e marca entram na edição, nunca gerados na imagem.
7. **Registre**: guarde prompt final, modelo, seed/parâmetros quando houver e arquivo escolhido. Retrato aprovado sem registro não se repete.

## Exemplos de prompt (originais)

Retrato editorial natural:

```
Portrait of a 34-year-old woman with freckles across the nose, brown hair
tied back, calm expression looking slightly off camera. Natural skin
texture, visible pores, fine facial hair, subtle under-eye shadows,
unretouched. Soft diffused window light from the left, late afternoon.
Shot on 85mm lens, f/2, shallow depth of field, plain warm-grey studio
background. 35mm film grain, muted warm tones, true-to-life skin color.
```

Retrato masculino cru, luz dura:

```
Close portrait of a 47-year-old man with short grey-streaked beard, deep
expression lines, small scar on the chin, tired honest eyes. Real skin
texture, visible pores, slight shine on the forehead, no retouching.
Hard side sunlight through blinds, strong shadows. Shot on 50mm lens,
f/4, dark workshop background out of focus. Documentary photography,
film grain, desaturated colors.
```

A mesma estrutura em português, para raciocinar antes de traduzir: sujeito concreto → pele com textura → luz com direção → lente e abertura → filme/grão → cor fiel → fundo simples. Se um bloco estiver vazio, o modelo preenche com o padrão dele — e o padrão dele é boneca.

## Ética e direito (regras duras)

- **Pessoa real identificável só com consentimento** dela, por escrito quando for uso comercial. Sem consentimento, não gere — nem "parecido com", nem a partir de foto dela.
- **Nada de deepfake**: não coloque rosto de terceiro em cena, fala ou situação que não aconteceu. Lip sync e vídeo seguem a mesma regra (ver `video-e-imagem-ia`).
- **Declare a IA**: em publicidade e conteúdo de cliente, identifique a imagem como gerada por IA conforme as regras da plataforma onde vai rodar e as orientações do CONAR para publicidade. Esconder a origem é risco para a marca do cliente, não esperteza.
- **Licença do modelo**: confira se o plano/modelo usado permite uso comercial da imagem gerada antes de vender a peça; plano gratuito frequentemente não permite.
- **Não imite fotógrafo ou artista vivo identificável** em trabalho comercial; descreva o processo ("luz de janela, filme 35mm"), não a assinatura de alguém.
- Personagem fictício em campanha não pode fingir ser cliente real, depoimento ou resultado de produto.

## Armadilhas

- **Pele perfeita demais**: o erro número um. Se saiu lisa, não adianta aumentar resolução; volte ao bloco de textura e ao grão.
- **Olhos, dentes e mãos**: ainda são os pontos de falha — olho com brilho duplo, dente fundido, dedo a mais. Enquadre para esconder mão, evite sorriso aberto em close e confira em 100% de zoom antes de aprovar.
- **Simetria e "beleza de catálogo"**: modelo tende ao rosto médio e simétrico; traço concreto e imperfeição nomeada quebram o padrão.
- **Luz sem direção**: "bem iluminado" vira luz frontal achatada de selfie com filtro. Sempre diga de onde a luz vem.
- **Prompt herdado de reel**: lista de prompt pronta de terceiro envelhece com o modelo e costuma vir carregada de superlativo. Método transfere; prompt copiado, não.
- **Upscale como conserto**: ampliar imagem com pele de plástico só produz plástico maior. Corrija na geração.

## Limites honestos

- Realismo varia muito por modelo e versão: o mesmo prompt rende foto num gerador e render em outro. Teste no modelo que você tem antes de prometer para cliente.
- Consistência de personagem é aproximação, não identidade garantida; série longa pede referência fixa ou treino dedicado, com custo declarado.
- Retrato gerado substitui banco de imagem e conceito; não substitui fotografia de pessoa real, produto real ou prova de resultado.
- Custo zero serve para testar prompt e conceito; peça final de cliente pode pedir modelo pago com licença comercial — declare antes, não depois.

## Detalhe por nível de zoom (2026-12-18)
Detalhe real não vem de escrever "8K": cada nível de zoom pede instrução própria e concreta — fibra da íris e anel limbal no olho, brilho natural de oleosidade no nariz, borda do lábio, penugem na bochecha, luz correndo em fios individuais do cabelo. Nomear a anatomia, não o superlativo.
