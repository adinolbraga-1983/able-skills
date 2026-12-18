---
name: apresentacao-animada-ia
description: Transformar texto longo (apostila, proposta, treinamento, pitch) em apresentação animada e interativa com IA — dividir o conteúdo em capítulos e cenas, aprovar o plano de cenas antes de gerar, definir estilo visual da marca, animar cada explicação passo a passo em HTML ou vídeo determinístico, e revisar fato por fato contra o texto original. Use quando o usuário pedir transformar documento/apostila/proposta em aula animada, apresentação interativa, pitch animado ou treinamento visual com Claude Code ou agente de código.
---

# Apresentação animada com IA: texto vira cena, não slide de texto

Documento longo não vira apresentação colando parágrafo em slide. Vira quando cada ideia ganha uma cena: o que aparece, em que ordem, o que se desenha, o que se move e o que a pessoa entende antes de avançar. A IA monta e anima; o humano aprova o plano e confere os fatos.

## O fluxo em quatro tempos

1. **Capítulos antes de cenas.** Entregue o texto completo ao agente e peça primeiro a divisão em capítulos, com o objetivo de aprendizagem ou decisão de cada um. Capítulo sem objetivo vira enfeite: corte ou funda.
2. **Plano de cenas aprovado antes de gerar.** Para cada capítulo, o agente propõe as cenas: título, ideia única, elemento visual, animação e texto de tela. Nada é gerado antes da aprovação do plano — corrigir plano custa minutos, corrigir animação pronta custa horas.
3. **Estilo visual fechado.** Uma folha de estilo só: paleta, tipografia, traço, ritmo de transição e regra de movimento (o que entra, o que desenha, o que destaca). Estilo muda no meio, a apresentação perde a voz.
4. **Cena a cena, com prévia.** Gere um capítulo por vez, confira no tamanho real de exibição (projetor, celular, tela compartilhada) e só então avance. Interatividade (avançar, voltar, revelar) é navegação, não distração: um gesto, um passo.

## Regras de cena

- **Uma ideia por cena.** Se a cena precisa de duas frases para ser entendida, são duas cenas.
- **Mostrar o caminho, não o resultado pronto.** Processo se anima em passos (o fluxo, a montagem, o antes/depois); resultado pronto na tela não ensina nem vende.
- **Texto de tela é legenda da imagem**, curto e legível à distância. O texto longo mora na narração, na nota do apresentador ou no documento de apoio.
- **Número e fato vêm do original.** A IA resume e desenha, não inventa dado, prazo, preço ou resultado. Confira cada número contra o texto-fonte antes de apresentar a cliente.
- **Acessibilidade não é opcional:** contraste, tamanho mínimo de fonte, legenda se houver narração, e versão estática (PDF) para quem não roda a interativa.

## Formato de saída

- **HTML único e offline** para apresentar, enviar e abrir sem instalar nada; animação em CSS/JS, sem depender de internet na sala do cliente.
- **Vídeo determinístico** (HTML/CSS/JS renderizado quadro a quadro, como no fluxo HyperFrames da skill `edicao-de-video-ia`) quando a peça precisa circular como vídeo.
- **PDF de apoio** sempre: a versão que fica, imprime e entra no processo de compra.

## Onde isso vende

Aula e treinamento, pitch, proposta comercial, apresentação de produto e defesa de projeto. Para a Able: proposta que se apresenta sozinha vale mais que PDF de texto — mas só com fato conferido e identidade da marca, nunca template genérico de IA.

## Limites honestos

- Skill ou prompt de terceiro baixado por funil de comentário não entra sem auditoria; o método aqui não depende de nenhum.
- Animação não conserta conteúdo fraco: se o texto não tem argumento, a cena só deixa isso mais bonito.
- Tempo de geração e revisão é trabalho de verdade; cobre como produção, não como "a IA fez".
