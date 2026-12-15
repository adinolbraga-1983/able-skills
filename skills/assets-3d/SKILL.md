---
name: assets-3d
description: Encontra modelos, texturas, materiais e HDRIs 3D gratuitos nos sites certos e checa a licença antes de usar em trabalho comercial. Use quando o usuário pedir asset 3D, modelo pronto, textura PBR, HDRI, cenário ou personagem para Blender, visualizador 3D, mockup ou ativação.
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

## Limites honestos

- Asset gratuito acelera cena e conceito; direção de arte, luz e acabamento continuam sendo o trabalho que o cliente paga.
- Catálogo gratuito tem buraco: objeto muito específico ou marca registrada não vai estar lá, e modelar é o caminho certo.
