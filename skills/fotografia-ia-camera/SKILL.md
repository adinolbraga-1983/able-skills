---
name: fotografia-ia-camera
description: Direção de fotografia para imagem gerada por IA — escolhe e escreve no prompt distância focal (24 a 135mm), abertura e profundidade de campo, ângulo, enquadramento, obturador e movimento, luz, filme/sensor e grão, e proporção com espaço para texto em KV. Use quando o usuário pedir prompt de câmera (camera prompt), foto de produto, retrato editorial, comida, imóvel ou campanha gerados por IA com controle fotográfico, ou correção de imagem com perspectiva, desfoque ou luz errados.
---

# Fotografia com IA: direção de câmera

Gerador de imagem não entende "foto profissional". Entende vocabulário de câmera: distância focal, abertura, ângulo, luz com direção. Cada termo muda a geometria, o desfoque e o clima da imagem de forma previsível — é direção de fotografia, não enfeite de prompt. Esta skill é o mapa de decisão: qual escolha serve a qual objetivo, e como escrever isso sem empilhar termo contraditório.

Geradores respondem melhor em inglês: raciocine em português, entregue o prompt final em inglês e explique as escolhas. Para pele e retrato, combine com a skill `retrato-realista-ia`; para transformar a foto em vídeo com movimento de câmera, ver `video-e-imagem-ia`.

## Quando usar

- Foto gerada com intenção publicitária: produto, retrato editorial, comida, imóvel, campanha/KV.
- Corrigir imagem com perspectiva estranha, fundo desfocado demais (ou de menos), luz chapada ou clima errado.
- Série de imagens com a mesma linguagem fotográfica (carrossel, campanha, catálogo).
- Peça com copy: gerar já com proporção e espaço negativo para o texto entrar depois.

Não use para: foto documental ou que precise provar um fato, retrato de pessoa real identificável sem consentimento, ou substituir foto real quando o cliente tem o produto na mão e uma janela boa — foto real de produto real ainda ganha de geração em confiança.

## Fluxo

1. **Defina o objetivo antes da câmera**: vender produto, criar clima, mostrar espaço, deixar lugar para headline. A câmera serve a isso, não o contrário.
2. **Escolha a distância focal** pela relação sujeito × ambiente (tabela abaixo).
3. **Escolha abertura** pelo quanto o fundo pode aparecer.
4. **Escolha ângulo e enquadramento** pela relação de poder com o sujeito: de baixo engrandece, de cima diminui, na altura dos olhos iguala.
5. **Defina movimento/obturador**: congelar, borrar ou arrastar luz.
6. **Defina luz**: qualidade (dura/suave), direção, hora e fonte. É o item que mais muda o resultado por palavra gasta.
7. **Feche com filme/sensor, grão, proporção e espaço para texto** quando for peça publicitária.
8. **Revise contradições** antes de gerar: um termo de cada eixo, nenhum brigando com outro.

## Distância focal: o que cada lente faz

| Lente | Efeito visual | Use para | Evite quando |
|---|---|---|---|
| 24mm | Ângulo aberto, perspectiva exagerada, perto fica enorme, longe some | Arquitetura, interior pequeno, campanha com energia e distorção assumida | Rosto de perto (nariz gigante), produto que precisa de proporção fiel |
| 35mm | Natural com ambiente: sujeito e contexto na mesma foto | Retrato editorial com cenário, lifestyle, bastidor, rua | Close de rosto, produto isolado |
| 50mm | Perto do olho humano, sem drama de perspectiva | Produto em cena, retrato de meio corpo, comida na mesa | Fundo muito desfocado (desfoca pouco), espaço apertado |
| 85mm | Compressão: fundo aproxima, rosto sem distorção, desfoque bonito | Retrato clássico, beleza, produto premium com fundo limpo | Mostrar ambiente, grupo, interior |
| 135mm | Compressão forte, fundo vira mancha de cor, sensação de observação distante | Retrato fechado, detalhe de produto, esporte/palco, paparazzi editorial | Qualquer cena em que o lugar importe |

Regra prática: quanto maior a focal, mais o fundo "cola" no sujeito e menos o lugar importa; quanto menor, mais o lugar conta a história e mais a perspectiva distorce o que está perto.

## Abertura e profundidade de campo

- **f/1.4–f/2.0**: desfoque forte, um plano só nítido. Retrato e produto premium. Risco: metade do produto fora de foco, olho nítido e orelha derretida — em IA, desfoque exagerado vira borrão de render.
- **f/2.8–f/4**: desfoque moderado, sujeito separado do fundo sem perder a cena. O ponto seguro da maioria das peças.
- **f/5.6–f/8**: quase tudo nítido. Comida, imóvel, produto em uso, editorial cru. Cara de foto honesta, sem truque.
- **f/11–f/16**: tudo nítido, paisagem e arquitetura. Em retrato, expõe cada artefato da geração.

Escreva a abertura junto da lente ("85mm lens at f/2") — o par é que os modelos reconhecem. Pedir "bokeh" sozinho gera bolinha de fundo de banco de imagem; pedir lente + abertura gera desfoque fotográfico.

## Ângulos

- **Eye-level (altura dos olhos)**: neutro, igual, confiável. Padrão para retrato e produto.
- **Low angle (de baixo)**: engrandece, dá poder e monumentalidade. Herói de campanha, arquitetura, produto que precisa parecer maior que a vida. Em rosto, mostra narina e papada — use com intenção.
- **High angle (de cima)**: diminui, vulnerabiliza ou organiza. Mesa de comida, produto em contexto, personagem frágil.
- **Top-down / flat lay (90° de cima)**: gráfico, organizado, cara de catálogo e Instagram. Comida, cosmético, papelaria, kit. Exige composição: sem grade, vira bagunça vista de cima.
- **Dutch angle (câmera inclinada)**: tensão, urgência, juventude. Campanha esportiva e música. Em peça institucional, parece erro.
- **Over-the-shoulder**: coloca o espectador atrás de alguém, sensação de acompanhar. Bastidor, uso de produto, tela sendo usada.
- **POV (primeira pessoa)**: mãos do espectador na cena. Unboxing, comida, experiência. Mãos são o ponto fraco da geração — confira dedos antes de aprovar.

## Enquadramentos

- **Close / detalhe**: textura, material, acabamento. Vende qualidade. Não vende contexto.
- **Plano médio (meio corpo / produto com respiro)**: o cavalo de batalha de campanha.
- **Plano geral**: lugar e escala. Imóvel, evento, arquitetura, KV com espaço para texto.
- **Plano com espaço negativo**: sujeito deslocado para um terço, resto limpo. É o enquadramento de peça publicitária — peça isso explicitamente ("subject on the right third, clean negative space on the left for headline text").

## Movimento e obturador

- **Congelado** ("frozen motion, fast shutter speed"): gota, salto, esporte, produto em ação sem borrão.
- **Motion blur seletivo** ("slight motion blur on the hands, face sharp"): vida e gesto sem perder o sujeito.
- **Panning** ("panning shot, subject sharp, background streaked horizontally"): velocidade com sujeito legível. Carro, corrida, ciclismo.
- **Longa exposição** ("long exposure, light trails"): cidade à noite, água sedosa, rastro de luz. Clima, não informação.
- **Tremido de mão** ("handheld, slight camera shake, candid"): foto real de celular, bastidor, UGC. O oposto de campanha polida — e às vezes é exatamente o que vende.

## Luz

A luz decide mais que a lente. Especifique qualidade, direção e hora:

- **Dura** (sol direto, flash): sombra marcada, contraste, gráfica. Beleza editorial, produto com atitude, meio-dia assumido.
- **Suave/difusa** (janela, céu nublado, softbox): pele bonita, produto limpo, clima calmo. O padrão seguro.
- **Direção**: lateral modela volume; frontal achata (e é a luz de flash de celular); contraluz cria silhueta e brilho de contorno; de cima afunda olho em sombra.
- **Golden hour**: luz quente e baixa, sombra longa. Lifestyle, imóvel, comida ao ar livre. Todo mundo usa — vira clichê se for a única ideia.
- **Blue hour**: azul profundo com luz artificial acesa. Cidade, imóvel premium, tecnologia.
- **Flash direto** ("direct on-camera flash, harsh shadows"): estética anos 90/2000, festa, moda jovem. Assinatura forte; em peça corporativa, parece foto errada.
- **Neon / luz prática na cena**: cor na pele e no fundo, clima noturno. Beleza, música, game. Cuidado com pele tingida demais.
- **Rembrandt**: luz lateral alta, triângulo de luz na bochecha em sombra. Retrato dramático, autoridade, cinema clássico.
- **Chiaroscuro / low-key**: fundo preto, um feixe só modelando o rosto ou produto. Premium, mistério, lançamento.
- **High-key**: tudo claro, sombra mínima. Beleza limpa, saúde, produto claro sobre claro.
- **Janela lateral com cortina (gobo)**: faixas de luz e sombra projetadas. Editorial, imóvel, clima de manhã real.
- **Luz de vela / fogo**: quente, tremulante, íntima. Gastronomia noturna, hotelaria, romance — pele laranja demais é o risco.
- **Luz subaquática / cáustica**: reflexo ondulado de piscina na pele e na parede. Verão, beleza, bebida gelada.
- **Silhueta de contraluz total**: forma sem detalhe. Abertura de filme, esporte, pôr do sol — só funciona se a forma conta a história.

Regra de repertório: nomeie **um** estilo de luz por prompt, com direção e qualidade. Empilhar três estilos contraditórios devolve a média chapada que você queria evitar. Em vídeo, o estilo se mantém na cena inteira; troca de luz é corte, não transição.

## Filme, sensor e grão

Nomear um processo ancora o visual inteiro numa palavra:

- **Filme 35mm com grão fino**: disfarça artefato de IA, aquece a cor, cara de foto de verdade.
- **Médio formato**: detalhe e transição suave, retrato e produto premium.
- **Foto de celular sem filtro**: realismo cru, bastidor, prova social. Inclui o defeito — é o ponto.
- **Digital limpo, sem grão**: catálogo, e-commerce, produto em fundo branco. Qualquer textura vira sujeira.

Grão é aliado: um pouco de grão esconde a lisura que denuncia geração. Grão demais vira filtro retrô.

## Proporção e espaço para texto (KV e peça)

- Gere já na proporção da peça: 4:5 para feed (1080×1350), 9:16 para stories/reels, 16:9 para banner/vídeo, 1:1 só quando o formato pedir.
- Peça o espaço negativo no prompt, não no corte depois: "copy space at the top third, plain background" — headline sobre foto movimentada não se resolve com sombra no texto.
- Fundo limpo e contínuo atrás da área do texto; contraste pensado: texto branco pede fundo escuro e calmo, texto preto pede fundo claro.
- Sujeito fora do centro quando houver copy; centro é para foto que se basta.

## Tabela de decisão rápida

| Objetivo | Lente | Abertura | Ângulo/enquadramento | Luz |
|---|---|---|---|---|
| Produto premium | 85mm | f/2.8 | Eye-level, plano médio, espaço negativo | Suave lateral, fundo limpo |
| Retrato editorial | 85mm ou 35mm com cenário | f/2–f/4 | Eye-level ou leve low angle, close ou meio corpo | Janela lateral ou dura assumida |
| Comida | 50mm | f/4–f/5.6 | 45° ou flat lay, detalhe com contexto | Janela suave, vapor se for quente |
| Imóvel/interior | 24mm (sem exagerar) | f/8 | Eye-level na altura do peito, plano geral | Dia claro, janelas sem estourar |
| Campanha com copy (KV) | 35–50mm | f/4 | Sujeito num terço, espaço negativo para headline | Direção clara, fundo calmo atrás do texto |
| Esporte/ação | 135mm ou 24mm de perto | f/2.8 | Low angle, congelado ou panning | Dura, contraste alto |
| Bastidor/UGC | 24–35mm (celular) | Automática | POV ou over-the-shoulder, tremido leve | Luz do lugar, flash direto se for noite |

## Exemplos de prompt

Produto premium com espaço para headline:

```
matte black perfume bottle on wet stone, 85mm lens at f/2.8, eye-level,
subject on the right third, clean dark negative space on the left for headline text,
soft window light from the left, fine film grain, vertical 4:5 composition
```

Lógica: 85mm comprime e limpa o fundo; f/2.8 separa sem derreter o frasco; sujeito no terço direito reserva a esquerda para a copy; luz de janela modela o vidro sem reflexo duro; grão fino tira a cara de render.

Retrato editorial com cenário:

```
woman in her 40s, tailored coat, standing in a concrete parking garage,
35mm lens at f/4, slight low angle, medium shot, hard direct flash,
deep shadows, 35mm film grain, muted colors
```

Lógica: 35mm mantém o lugar na foto; low angle leve dá presença; flash direto cria a assinatura de moda; grão e cor contida seguram o realismo (pele detalhada entra pela skill `retrato-realista-ia`).

Comida:

```
bowl of ramen with steam rising, chopsticks lifting noodles, 50mm lens at f/4,
45-degree angle, soft window light, shallow depth of field on the background,
natural colors, no plastic shine on the broth
```

Lógica: 50mm sem distorcer a tigela; 45° é o ângulo de quem vai comer; vapor vende temperatura; "sem brilho de plástico" combate o defeito clássico de comida gerada.

## Armadilhas

- **Empilhar termo contraditório**: "24mm, 85mm portrait, flat lay, low angle" — o modelo escolhe um e ignora o resto, ou mistura tudo em perspectiva impossível. Um termo por eixo: lente, abertura, ângulo, luz.
- **Lente e ângulo brigando**: close de rosto em 24mm de baixo distorce; flat lay com "eye-level" não existe; 135mm em interior pequeno não cabe. Pense como fotógrafo no lugar: a câmera caberia ali?
- **Superlativo vazio**: "ultra realistic, 8k, masterpiece, professional photography" não especifica nada e empurra para o visual de banco de imagem. Troque adjetivo por decisão: lente, luz, hora.
- **Desfoque como muleta**: f/1.4 em tudo esconde fundo mal resolvido e entrega geração. Às vezes f/8 com cena bem montada convence mais.
- **Golden hour em tudo**: luz bonita genérica apaga a identidade da peça. Hora do dia é escolha de marca, não padrão.
- **Esquecer a proporção**: gerar quadrado e cortar para 4:5 ou 9:16 amputa composição e espaço de texto. Proporção entra no prompt.
- **Mão, reflexo e texto na cena**: POV e produto em mão exigem conferir dedos; espelho e vidro geram reflexo errado; texto dentro da imagem gerada sai ilegível — copy entra depois, na arte.

## Direito e ética (resumo)

Valem as mesmas regras da skill `retrato-realista-ia`, sem exceção por ser "só câmera": pessoa real identificável só com consentimento (por escrito em uso comercial); nada de deepfake; imagem gerada por IA em publicidade ou peça de cliente deve ser declarada conforme a plataforma e as regras do CONAR; confira a licença comercial do modelo/plano usado; personagem fictício não finge ser cliente, depoimento ou resultado. Detalhe completo na skill de retrato.

## Limites honestos

- O modelo interpreta vocabulário de câmera de forma aproximada: "85mm f/2" orienta, não garante a óptica exata. Gere variações e escolha como quem edita contato de filme.
- Consistência entre imagens da série exige repetir o bloco de câmera inteiro, palavra por palavra — mudar um termo muda a linguagem.
- Termo técnico não conserta ideia fraca: direção de fotografia amplifica conceito, não substitui.
- Confira sempre mão, olho, reflexo, borda de produto e sombra coerente com a luz pedida antes de aprovar para cliente.
