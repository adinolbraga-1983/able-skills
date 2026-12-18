---
name: assets-3d
description: Encontra modelos, texturas, materiais e HDRIs 3D gratuitos nos sites certos, checa a licença antes de usar em trabalho comercial e captura ambiente real em 3D navegável a partir de fotos do celular. Use quando o usuário pedir asset 3D, modelo pronto, textura PBR, HDRI, cenário, personagem, tour 3D de espaço real ou gêmeo digital para Blender, visualizador 3D, mockup ou ativação.
---

# Assets 3D Gratuitos

Cinco fontes cobrem quase tudo, cada uma com um papel. A regra que separa uso profissional de problema jurídico: **licença se checa antes de baixar, não depois de entregar**.

## As fontes

| Site | O que tem | Licença (resumo) | Melhor uso |
|---|---|---|---|
| **Poly Haven** | Modelos, HDRIs e texturas PBR | CC0 — uso comercial livre, sem atribuição | Iluminação de cena, textura realista, modelo genérico de qualidade |
| **ambientCG** | Materiais PBR, texturas e HDRIs | CC0 — uso comercial livre | Superfície: metal, vidro, tecido, parede, chão |
| **Quaternius** | Personagens, props e ambientes lowpoly | Gratuito (confira o pacote) | Protótipo rápido, cena estilizada, jogo, animação simples |
| **Sketchfab** | Milhares de modelos baixáveis | **Varia por modelo** — de CC0 a uso proibido | Achar o modelo específico que não existe nas fontes CC0 |
| **BlenderKit** | Modelos, materiais e cenas dentro do Blender | Parte gratuita, com regras de atribuição | Montar cena sem sair do Blender |

## Quando usar

- Visualizador 3D de produto, mockup de embalagem, cenário para ativação, protótipo de experiência.
- Textura/HDRI para render fotorrealista sem fotografar estúdio.
- Personagem ou prop rápido para conceito e storyboard 3D.

Não use asset pronto para: elemento central da identidade de um cliente (logo, mascote oficial, produto proprietário) — isso se modela. Asset genérico em papel de protagonista vira marca de todo mundo.

## Fluxo

1. **Defina a necessidade**: objeto, estilo (realista ou lowpoly), formato (glTF/GLB para web, FBX/OBJ para Blender), peso máximo se for para navegador.
2. **Comece pelas fontes CC0** (Poly Haven, ambientCG). Se resolveu, acabou a conversa de licença.
3. **Não achou, vá ao Sketchfab/BlenderKit** filtrando por licença que permita uso comercial. Leia a licença do item específico, não a fama do site.
4. **Registre a procedência**: nome do asset, autor, site, licença e data do download, numa nota do projeto. Em trabalho de cliente, esse registro é a sua defesa.
5. **Adapte, não só cole**: escala, material e luz coerentes com a cena; asset cru destoando entrega o atalho.
6. **Peso para web**: visualizador no navegador pede modelo leve e textura comprimida; otimize antes de publicar.

## Checagem de licença (obrigatória para uso comercial)

- [ ] A licença permite uso comercial? (CC0 sim; CC-BY sim com atribuição; CC-BY-NC **não**; "editorial only" não)
- [ ] Exige atribuição? Se sim, onde ela vai aparecer (créditos da página, ficha técnica)?
- [ ] Permite modificar e redistribuir dentro do produto final?
- [ ] O asset contém marca, personagem ou pessoa reconhecível de terceiro? Licença do arquivo não cobre direito de imagem/marca.
- [ ] Procedência registrada na nota do projeto?

Se qualquer resposta for "não sei", o asset não entra em trabalho de cliente até saber.

## Armadilhas

- **"Grátis para baixar" ≠ grátis para vender**: download livre com licença não-comercial é a armadilha clássica do Sketchfab.
- **Modelo bonito, malha quebrada**: confira topologia, UV e escala antes de prometer prazo.
- **HDRI errado**: iluminação de ambiente define o render inteiro; HDRI de exterior em cena de estúdio entrega o truque.
- **Lowpoly em peça premium**: Quaternius é ótimo no estilo dele; misturar com fotorrealismo sem direção vira colagem.

## Exemplos de pedido

- "Acha um HDRI de estúdio e textura de metal escovado CC0 para o visualizador do produto."
- "Preciso de um cenário lowpoly de cidade para protótipo, pode ser Quaternius."
- "Esse modelo do Sketchfab pode ir no site do cliente? Confere a licença."

## Captura 3D de ambiente real: foto do celular vira espaço navegável

Quando o cenário já existe — estádio, loja, salão de evento, imóvel — não se baixa asset: captura-se o lugar. O fluxo que amadureceu em 2026: panorama 360° feito com o iPhone vira ambiente 3D explorável (gaussian splat), em que a pessoa anda pelo espaço em vez de só girar a cabeça.

### As peças (verificado em dez/2026)

- **Teleport: 360° Camera** (HDReye, iPhone/iPad/Vision Pro): guia a captura de 16 fotos sobrepostas e costura o panorama 360° em menos de um minuto, sem câmera 360°. Download gratuito; compras no app listadas como Teleport Pro (US$ 6,99 e US$ 39,99, período não declarado na loja) e Explore in 3D (US$ 9,99). É este o app do fluxo "16 fotos por ambiente". Atenção: existe outro app chamado Teleport (tour virtual, outra empresa) — confira o desenvolvedor antes de baixar ou assinar.
- **World Labs**: a tecnologia por trás da conversão. O produto **Marble** gera mundo 3D explorável a partir de texto, imagem, panorama 360° e vídeo, com exportação para Blender/Unity/Unreal e splats; planos Free (7.000 créditos, até 4 mundos, **sem direitos comerciais**), Standard US$ 20/mês, **Pro US$ 35/mês (direitos comerciais e mesh texturizada em alta)**, Max US$ 95/mês. A **World API** é cobrada à parte, em créditos pré-pagos (US$ 1 = 1.250 créditos, compra mínima US$ 5; geração de mundo ~1.500 créditos). O modelo novo, **Atlas**, tem API própria em créditos (1.000 = US$ 1; reconstrução de splat refinada US$ 5, rascunho US$ 0,50) e termos em que cliente pagante é dono da saída e pode usar comercialmente, enquanto saída de acesso gratuito/teste é pessoal e não comercial. Confira preço e termo vigentes antes de orçar: é produto novo e a tabela muda.
- **Saída**: splat (SPZ/PLY) para navegação web leve — o renderizador Spark, da própria World Labs, é MIT — e mesh (GLB) quando precisa entrar no Blender ou em cena maior.

### Fluxo de captura

1. **Autorização primeiro**: consentimento do dono/gestor do local para capturar e publicar, por escrito em trabalho de cliente. Rosto de pessoa identificável só com consentimento; borre ou capture com o espaço vazio.
2. **Um panorama por ambiente**, do ponto de vista que interessa (centro do salão, meio-campo, porta da loja). Ambiente conectado é panorama vizinho com ponto de passagem pensado, não um panorama gigante.
3. **Luz estável e espaço arrumado**: o modelo inventa o que a foto não mostra; contraluz forte, espelho e vidro geram artefato.
4. **Gere, navegue e confira** antes de prometer: caminhe pelo resultado procurando parede derretida, texto ilegível e objeto duplicado.
5. **Exporte e arquive** splat/mesh junto das fotos originais; o original é a prova do que existia.

### Aplicações que pagam

- **Estádio e arena** (ex.: Vila Belmiro): tour navegável de camarote, memorial e setores para venda de experiência e apresentação a patrocinador — conceito e pré-venda, não operação de bilheteria.
- **Live marketing e evento**: gêmeo digital do espaço para aprovar cenografia, fluxo e sinalização antes da montagem; registro navegável do evento montado para case.
- **Varejo e franquia**: loja-modelo navegável para treinamento, padrão de exposição e apresentação a franqueado.
- **Imóvel e arquitetura**: tour que anda pelo ambiente, acima do panorama estático, para lançamento e locação de espaço para evento.

### Limites duros

- **Não é levantamento métrico**: escala, distância e medida saem aproximadas e parte do espaço é gerada pelo modelo. Nunca use para obra, planta, acessibilidade, segurança ou qualquer decisão que dependa de medida real — para isso, medição de verdade.
- **Direito comercial depende do plano**: mundo gerado em plano gratuito não entra em trabalho de cliente. No Marble, comercial a partir do Pro; na API/Atlas, saída de conta pagante. Arquive o comprovante do plano junto do projeto.
- **Privacidade do envio**: foto de espaço de cliente sobe para servidor de terceiro e pode entrar em treino conforme o plano/termo. Espaço confidencial, bastidor e documento visível na parede não se capturam sem acordo explícito.
- **Texto e marca no ambiente** saem deformados com frequência; confira letreiro e logo quadro a quadro antes de publicar.

## Modelagem 3D por agente, sem abrir o Blender

Motor 3D headless feito para agente de IA (ex.: Sculta, código aberto GPL-3.0, binário leve em Rust, CLI/MCP) monta peça sólida a partir de instrução curta em texto: caixa, furo, flange, suporte, prop imprimível, com checagem de malha fechada e exportação em formatos comuns (GLB, OBJ, STL, STEP).

- **Serve para**: peça geométrica simples, mockup estrutural, prop de impressão 3D, conceito rápido sem script frágil de Blender.
- **Não serve para**: escultura, personagem, rig, animação, física ou render final de campanha — isso continua Blender e direção de arte.
- **Licença**: GPL-3.0 permite usar e vender o arquivo 3D gerado; embutir o motor dentro de produto distribuído obriga abrir o código desse produto. Usar como ferramenta externa, processo separado, é o caminho limpo.
- **Projeto novo, pré-1.0**: números de velocidade e acerto são do próprio autor; fixe a versão, confira a malha e espere falha ocasional. Não instale por funil de comentário; fonte é o repositório oficial, auditado antes.

## Limites honestos

- Asset gratuito acelera cena e conceito; direção de arte, luz e acabamento continuam sendo o trabalho que o cliente paga.
- Catálogo gratuito tem buraco: objeto muito específico ou marca registrada não vai estar lá, e modelar é o caminho certo.

## Mundos 3D com agente (2026-12-18)
Pipeline aberto: MapAnything (Meta, Apache 2.0) reconstrói cena em escala de fotos/vídeo; Blender MCP conecta o agente ao Blender; Hunyuan3D-2 (Tencent) foto vira modelo com textura; UniRig (MIT) rig automático; Poly Haven CC0 dentro do fluxo. Código grátis não é compute grátis: modelos pesados pedem GPU; no Mac, testar leve ou nuvem gratuita com limite. Auditar antes de instalar.
