---
name: ensaio-multiplos-angulos-ia
description: Transforma uma única foto de referência em um ensaio completo gerado por IA, mantendo a mesma pessoa, roupa, luz e fundo, variando só a câmera — frontal, três-quartos, perfil, de cima, do chão, close de detalhe, plano geral, costas, movimento e reflexo. Use quando o usuário pedir vários ângulos da mesma modelo ou pessoa, ensaio a partir de uma foto só, série consistente para carrossel, catálogo ou campanha, ou correção de série em que a identidade quebra entre as imagens.
---

# Ensaio de múltiplos ângulos com IA

Uma foto boa pode render um ensaio inteiro: mesma modelo, mesma roupa, mesma luz — o que muda é onde a câmera está. O truque não é gerar vinte imagens, é **travar tudo que não muda e variar uma coisa só**. Cada vez que o prompt reescreve a pessoa, ela vira outra pessoa. Ensaio consistente nasce de ficha fixa repetida palavra por palavra e de uma lista de ângulos planejada como roteiro de fotógrafo, não como sorteio.

Geradores e editores de imagem respondem melhor em inglês: monte o raciocínio em português e entregue os prompts finais em inglês, explicando as escolhas. Para a pele não virar plástico, combine com a skill `retrato-realista-ia`; para lente, abertura e luz de cada plano, ver `fotografia-ia-camera`.

## Quando usar

- Série para carrossel, catálogo, lookbook ou campanha a partir de uma foto de referência aprovada.
- Testar enquadramentos e ângulos antes de um ensaio real (pré-produção visual).
- Personagem fictício ou modelo própria que precisa aparecer em vários planos com a mesma identidade.
- Completar um ensaio real que ficou curto: faltou o close, o plano geral, o detalhe da peça.

Não use para: transformar foto de terceiro sem autorização (regra dura, abaixo), simular ensaio que nunca aconteceu para vender pessoa ou produto real, foto documental, ou substituir prova de caimento/qualidade de peça que o cliente vai comprar — roupa gerada não veste ninguém de verdade.

## A ficha de consistência: o que não muda

Antes de gerar qualquer ângulo, escreva a ficha da cena a partir da foto de referência. Ela é colada, sem reescrever, em todos os prompts da série:

- **Pessoa**: idade aparente, tom de pele, formato do rosto, traço marcante (sardas, pintinha, sobrancelha), cabelo (cor, comprimento, textura, repartido), maquiagem.
- **Roupa e acessórios**: peça, cor exata, tecido, caimento, joia/relógio/óculos — acessório é o primeiro lugar onde a consistência quebra, então nomeie um por um.
- **Luz**: direção (janela à esquerda, sol de fim de tarde), qualidade (suave/dura), temperatura de cor.
- **Cenário e paleta**: fundo, elementos fixos, cores dominantes, clima.
- **Fotografia**: lente, abertura, grão/filme, proporção — o mesmo "olhar" em todas (ver `fotografia-ia-camera`).

Regra de ouro: se um elemento não está na ficha, o modelo inventa — e inventa diferente a cada imagem. Ficha curta e concreta ganha de ficha longa e poética.

## A lista de ângulos: o que varia

Planeje a série como pauta de ensaio. Vinte ângulos possíveis, e o que cada um comunica:

| Ângulo | Comunica | Serve para |
|---|---|---|
| Frontal, olhar na câmera | Presença, confronto, capa | Abertura de carrossel, anúncio |
| Três-quartos | Naturalidade, editorial | Plano principal de catálogo |
| Perfil | Silhueta, contemplação | Moda, beleza, perfume |
| Olhar por cima do ombro | Intimidade, convite | Story, bastidor encenado |
| De cima (plongée leve) | Vulnerabilidade, delicadeza | Beleza, editorial suave |
| Do chão (contra-plongée) | Poder, imponência | Campanha, lançamento |
| Close de rosto | Pele, maquiagem, emoção | Beleza, skincare (sem prometer resultado) |
| Close de detalhe (mão, tecido, joia) | Qualidade, textura, desejo | Produto, acessório, acabamento |
| Plano médio (cintura para cima) | Gesto, conversa | Conteúdo, depoimento encenado |
| Plano geral / corpo inteiro | Contexto, proporção, lugar | Lookbook, ambiente |
| De costas | Mistério, identificação do público | Capa alternativa, transição |
| Em movimento (andando, girando) | Vida, espontaneidade | Moda, lifestyle |
| Sentada / apoiada | Pausa, proximidade | Editorial, entrevista |
| Espelho ou reflexo | Duplicidade, bastidor | Beleza, provador, conceito |
| Através de vidro/primeiro plano desfocado | Profundidade, voyeurismo elegante | Editorial, cinema |
| Mãos em ação (segurando o produto) | Uso real, escala | Produto na mão, unboxing |
| Rindo / olhar fora da câmera | Verdade, respiro da série | Quebra o clima posado |
| Contraluz / silhueta | Forma, clima, fim de tarde | Fechamento de carrossel |
| Top-down (deitada, flat lay com pessoa) | Gráfico, padrão | Beleza, moda jovem |
| Distante, pessoa pequena no cenário | Solidão, escala, aspiração | Campanha, viagem, marca |

Não gere os vinte por gerar. Escolha 6 a 10 que contam uma história com começo, meio e fecho — ensaio bom tem ritmo, não inventário.

## Ferramentas: edição com referência, não geração do zero

O caminho certo é **editor de imagem que aceita foto de referência** e instrução de mudança ("mantenha a pessoa e a roupa, mude só o ângulo para..."), não gerador de texto para imagem recriando a modelo a cada vez. Na prática:

- Editores com referência de personagem/identidade (recurso de "mesma pessoa" ou imagem de referência com peso alto) seguram rosto e roupa muito melhor que prompt sozinho.
- Se a ferramenta aceita várias referências, alimente com a foto-mestre mais um close de rosto e um detalhe da roupa — três âncoras valem mais que dez prompts.
- Trave a semente (seed) quando houver essa opção, e anote seed + prompt de cada imagem aprovada: série boa é reproduzível.
- Gere em proporção final da peça (4:5 para feed, 9:16 para story) já na origem; recortar depois corta o ângulo junto.

## Ordem de produção

1. **Escolha a foto-mestre**: nítida, rosto visível, roupa inteira ou quase, luz que você quer repetir. Foto-mestre fraca contamina a série inteira.
2. **Escreva a ficha de consistência** a partir dela (acima) e não mexa mais.
3. **Gere os planos mestres primeiro**: frontal, três-quartos e plano geral. São os que definem identidade; se esses três não parecem a mesma pessoa, ajuste ficha/referência antes de seguir.
4. **Derive os demais ângulos** dos mestres aprovados, um prompt por ângulo: ficha fixa + instrução de câmera + o que muda na pose/expressão.
5. **Gere em lote pequeno e selecione sem piedade** (abaixo). Descarte faz parte do método: conte com gerar 2–3 para aproveitar 1.
6. **Trate a série como um ensaio só** (abaixo) antes de entregar.

## Exemplos de prompt de variação

Estrutura: `[ficha fixa] + [câmera/ângulo] + [pose/expressão] + [o que manter explicitamente]`.

Frontal (plano mestre):

> Same woman as the reference photo: 32 years old, warm brown skin, freckles across the nose, dark wavy shoulder-length hair parted in the middle, wearing a cream linen blazer and gold hoop earrings. Soft window light from the left, warm beige studio background, shot on 85mm at f/2.8, fine film grain. Front view, eye-level, looking straight into the camera, calm confident expression. Keep her face, hair, outfit, earrings and lighting exactly the same; change only the camera angle and pose.

Perfil (derivado do mestre):

> Same woman as the reference photo: 32 years old, warm brown skin, freckles across the nose, dark wavy shoulder-length hair parted in the middle, wearing a cream linen blazer and gold hoop earrings. Soft window light from the left, warm beige studio background, shot on 85mm at f/2.8, fine film grain. Side profile view, chin slightly lifted, eyes looking off-frame, hair falling behind the shoulder. Keep her face, hair, outfit, earrings and lighting exactly the same; change only the camera angle and pose.

Repare: a ficha é idêntica, palavra por palavra. Só o bloco de câmera/pose muda. É isso que segura a identidade.

## Seleção e descarte: onde a consistência quebra

Confira cada imagem lado a lado com a foto-mestre, ampliando. Descarte sem negociar quando aparecer:

- **Rosto que escorregou**: nariz, boca ou idade mudaram — é outra pessoa, mesmo que bonita.
- **Mãos**: dedo a mais, unha fundida, mão segurando o nada. Close de mão em ação é o ângulo que mais reprova.
- **Acessório mutante**: brinco que muda de forma, relógio sem ponteiro, óculos torto.
- **Estampa e tecido**: listra que entorta, logo inventado, botão que some, textura de roupa diferente da referência.
- **Cabelo**: comprimento e cor oscilando entre imagens da mesma série.
- **Fundo**: elemento que aparece e some, sombra para o lado errado, luz que troca de direção.
- **Pele de plástico** em qualquer plano: volta para a skill `retrato-realista-ia` e corrige a ficha, não a imagem isolada.

## Tratamento final: parecer um ensaio só

- **Cor única**: aplique o mesmo ajuste (temperatura, contraste, saturação) em todas — série com cor oscilante denuncia geração.
- **Grão igual**: um grão de filme leve e uniforme costura imagens de origens diferentes.
- **Proporção e margem**: mesmo enquadramento de respiro; rosto na mesma altura nos planos parecidos.
- **Ordem narrativa**: abra com presença (frontal/três-quartos), desenvolva (detalhe, movimento, contexto), feche com clima (contraluz, costas, distante).
- **Nitidez honesta**: upscale não conserta identidade quebrada; imagem reprovada na seleção não volta pelo tratamento.

## Regras duras: consentimento e direito

- **Só foto própria ou com consentimento da pessoa retratada** — por escrito quando o uso é comercial ou de cliente. Gerar "ensaio" de alguém a partir de uma foto achada é uso de imagem sem autorização, mesmo que a roupa e o fundo sejam inventados.
- **Nada de transformar foto de terceiro**: cliente, influenciador, concorrente, pessoa pública. Sem autorização expressa, não gera.
- **Declarar IA em uso comercial/cliente**, conforme regras da plataforma e do CONAR; ensaio gerado não pode fingir ser ensaio real em publicidade.
- **Checar a licença do modelo/plano** usado: nem todo plano gratuito permite uso comercial, e alguns editores restringem edição de rosto de pessoa real.
- Personagem fictício não vira "cliente satisfeita", depoimento ou resultado de produto.

## Limites honestos

- **Consistência perfeita não existe**: mesmo com ficha e referência, algum plano vai escorregar — o método é gerar mais e descartar, não prometer vinte de vinte.
- **Ensaio gerado não substitui ensaio real** quando o cliente vende a pessoa ou o produto real: caimento, textura, cor fiel da peça e confiança do público ainda são do clique de verdade.
- Ângulos extremos (top-down, costas, movimento rápido) quebram mais que os clássicos; prometa a série pelo que os planos mestres entregarem, não pela lista inteira.
- Se a foto-mestre é de celular com luz ruim, a série herda a luz ruim com consistência impecável. Referência boa primeiro, geração depois.
