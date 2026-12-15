---
name: edicao-de-video-ia
description: Edição de vídeo curto assistida por IA e código, sem abrir linha do tempo — pasta de estúdio organizada (brutos, referência, exportação), roteiro com gancho nos primeiros segundos, cortes por silêncio e ritmo com FFmpeg, legenda sincronizada com Whisper revisada à mão, animação de texto e transição em código a partir de folha de estilo própria da marca, narração TTS e clonagem de voz local custo zero com licença conferida e consentimento, prévia antes do render final, formatos 9:16 com áreas de segurança e áudio licenciado, tudo custo zero primeiro, e estúdio permanente no Antigravity em quatro etapas (pasta originais/referências/finalizados, HyperFrames Apache-2.0 local, FFmpeg, Whisper e Edge TTS só para prévia por falta de licença comercial, identidade de edição como regras do projeto, produzir de voz/roteiro com prévia e ajustes). Use quando o usuário pedir editar reel/vídeo curto com IA, legendar vídeo automaticamente, cortar silêncio, animar texto em código, narrar com voz sintética, clonar a própria voz localmente sem mensalidade, montar estúdio de edição no Antigravity ou fluxo de edição sem editor tradicional.
---

# Edição de vídeo com IA e código: estúdio em pasta, não linha do tempo

Editar vídeo curto não precisa começar abrindo um editor e arrastando clipe em linha do tempo. Com pasta organizada, roteiro fechado e ferramentas gratuitas de código — FFmpeg para cortar e montar, Whisper para legendar, TTS para narrar, animação descrita em código — a IA executa o repetível e o humano dirige: gancho, ritmo, corte final e revisão.

Esta skill é o método próprio desse fluxo, custo zero primeiro. Combine com `usina-de-conteudo-ia` (a edição é uma estação do pipeline), `video-e-imagem-ia` (gerar imagem e vídeo, lip sync, câmera) e `combinacao-de-fontes` (a tipografia que aparece na tela também é marca).

## Quando usar

- Reel, short ou vídeo vertical de conteúdo recorrente, com formato que se repete toda semana.
- Cortar silêncio e respiro de gravação falada sem montar na mão.
- Legendar em lote com sincronia, revisando só o que a máquina erra.
- Animar texto, título e transição com identidade própria, sem template de aplicativo.
- Narrar roteiro quando gravar a própria voz não é viável — com declaração de voz sintética.

Não use para: vídeo que pede direção fina de montagem (documentário, clipe, peça de campanha com timing de frame), nem para publicar sem revisão humana — edição automática erra corte, legenda e ênfase, e quem assina é você.

## A pasta de estúdio

O estúdio é uma pasta com nome e lugar para cada coisa. Sem isso, o fluxo vira arquivo solto e retrabalho:

```text
video-2026-12-12-tema/
  01-brutos/        gravações originais, intactas, nomeadas por tomada
  02-referencia/    folha de estilo, referências anotadas, fonte e logo da marca
  03-roteiro/       roteiro final, texto da narração, lista de cortes
  04-previa/        renders de conferência em baixa resolução
  05-exportacao/    arquivo final por canal + capa + legenda .srt
```

Regras da pasta: bruto nunca é sobrescrito (corte é arquivo novo), nome de arquivo diz conteúdo e versão (`corte-v2.mp4`, não `final-final.mp4`), e a folha de estilo mora junto do projeto para o próximo vídeo nascer consistente.

## Roteiro e gancho antes do corte

Edição boa começa no texto, não na tesoura:

- **Gancho nos primeiros segundos** — a primeira frase diz o assunto e a promessa; quem não entende em 3 segundos rola a tela. Gancho se escreve, não se encontra no bruto.
- **Uma ideia por vídeo** — vídeo curto que tenta dizer três coisas não fixa nenhuma; o excedente vira pauta do próximo (ver `usina-de-conteudo-ia`).
- **Estrutura simples** — gancho → desenvolvimento em blocos curtos → fechamento com um CTA só. Bloco longo sem virada é onde a retenção morre.
- **Roteiro aprovado antes de editar** — cortar sobre roteiro fechado é execução; cortar procurando a ideia é direção disfarçada de edição, e custa dez vezes mais.

## Cortes por silêncio e ritmo (FFmpeg)

O corte repetível é trabalho de máquina:

- **Remover silêncio e respiro** — detecção de trechos mudos com margem pequena nas bordas, para a fala não ficar picotada nem colada. Silêncio também é pontuação: pausa antes da virada segura atenção, não se apaga tudo.
- **Cortes de ritmo** — frases curtas, troca de enquadramento ou zoom leve a cada bloco para renovar o olho sem virar tremedeira.
- **Montagem por lista** — sequência de trechos descrita em texto/código (arquivo, início, fim) e executada pelo FFmpeg: mudar a ordem é editar a lista, não refazer a montagem.
- **Conferência humana do corte** — corte automático pode comer o começo de palavra, juntar frases mudando o sentido e apagar a pausa que fazia a piada funcionar. Ouça o vídeo inteiro antes de aprovar; são 60 segundos.

## Legenda sincronizada, revisada (Whisper)

Legenda não é enfeite: é como a maioria assiste, no mudo.

- **Transcrição automática com tempo** — Whisper (gratuito, roda local) gera texto sincronizado palavra a palavra ou frase a frase.
- **Revisão obrigatória** — Whisper erra nome próprio, marca, número e termo técnico justamente onde o erro aparece. Revisar legenda leva minutos; publicar nome de cliente errado custa credibilidade.
- **Estilo de legenda próprio** — fonte da marca (ver `combinacao-de-fontes`), tamanho legível no celular, contraste garantido sobre qualquer fundo, poucas palavras por vez acompanhando a fala, destaque de palavra-chave com parcimônia.
- **Queimada ou arquivo** — legenda queimada no vídeo garante leitura em qualquer player; arquivo `.srt` separado permite correção e acessibilidade. Para social, queime e guarde o `.srt` na pasta de exportação.

## Animação em código e folha de estilo

Texto animado e transição descritos em código (HTML/CSS, HyperFrames ou equivalente) têm uma vantagem decisiva sobre template de aplicativo: a identidade é sua e se repete igual em todo vídeo.

- **Folha de estilo da marca** — fonte, cores, tamanhos, posição segura, tempo de entrada e saída, curva de movimento. Escrita uma vez, aplicada em todos os vídeos: consistência vira assinatura.
- **Princípio, não cópia** — referência de reel viral se lê pelo princípio (escala do título, ritmo da entrada, contraste), nunca copiando identidade, fonte-assinatura ou animação reconhecível de outro criador.
- **Motion com função** — animação guia o olho e marca virada de bloco; efeito em toda palavra cansa e derruba leitura. Se o movimento não ajuda a entender, ele atrapalha.
- **Prévia ao vivo antes do render** — conferir animação, legenda e corte em prévia rápida e barata; render final é a última etapa, não o lugar de descobrir erro.

## Narração com TTS e clonagem local: uso honesto

Voz sintética resolve quando gravar não é viável — e hoje dá para rodar local, sem mensalidade nem limite de caracteres, inclusive clonando a própria voz. Mas "grátis e local" não significa "liberado para cliente": a licença que manda é a dos pesos do modelo, não a do aplicativo.

### O que o reel promete × o que existe (conferido em dez/2026)

Circula reel alegando que "um dev sozinho reconstruiu a ElevenLabs": clonagem gratuita rodando no computador, poucos segundos de referência, 646 idiomas, dublagem, audiolivro, 16 motores de voz. Os números batem com um projeto real e identificável: **VoiceStudio** (antes OmniVoice-Studio, de Palash Debnath, github.com/debpalash/VoiceStudio) — aplicativo desktop open source, beta ativo, que se anuncia exatamente como alternativa local à ElevenLabs com 646 idiomas no catálogo e 16 motores de TTS. Não é clone do código da ElevenLabs, é um estúdio que empacota modelos open source de terceiros atrás de uma interface.

O que o reel não conta:

- **646 idiomas é catálogo, não qualidade.** A cobertura real depende do motor escolhido; idioma listado não é idioma bem falado, e português brasileiro precisa ser ouvido e testado na peça real antes de virar promessa.
- **O motor padrão não é comercial.** O aplicativo é AGPL-3.0 (usar no trabalho é permitido; redistribuir modificado é que dispara obrigação), mas os pesos do modelo padrão, OmniVoice (k2-fsa), são **CC-BY-NC: uso não comercial**, e o tokenizador de áudio carrega termos separados. Áudio gerado com o motor padrão não vai para cliente, publicidade nem audiolivro vendido.
- **Cada motor tem licença própria.** Dentro do mesmo aplicativo convivem motores MIT/Apache e motores restritos; a escolha do motor é a escolha da licença.
- **Hardware tem piso.** macOS 13.3+ em Apple Silicon (Mac Intel não roda o motor local), 8 GB de RAM no mínimo e 16 GB+ recomendados, ~10 GB de disco livres para aplicativo e pesos. Roda em Mac Mini M4/iMac Apple Silicon via MPS/MLX, com velocidade abaixo de GPU dedicada.
- **Consentimento não é trava do software.** A ferramenta clona qualquer voz de poucos segundos; quem responde pelo uso é quem gera.

### Rotas locais custo zero, por licença (dez/2026)

| Rota | O que faz | PT-BR | Licença comercial | Hardware |
|---|---|---|---|---|
| **Kokoro-82M** (hexgrad) | Narração com vozes prontas, sem clonagem; 54 vozes | Sim, 3 vozes pt-BR | **Apache-2.0, comercial liberado** | Leve: CPU ou Apple Silicon, ~330 MB |
| **Chatterbox Multilingual V3** (Resemble AI) | Clonagem zero-shot de ~5–10 s de referência, 23 idiomas, marca d'água na saída | Sim, inclusive finetune pt-BR dedicado | **MIT, comercial liberado** — mas projeto arquivado desde ago/2026, sem manutenção | 500M, roda em Apple Silicon/CPU com paciência |
| **VoiceStudio** (aplicativo) | Estúdio completo: clonagem, dublagem, audiolivro, vários motores | Depende do motor | App AGPL-3.0; **conferir motor a motor** | Apple Silicon, 16 GB+ recomendados |
| OmniVoice, F5-TTS, XTTS-v2 | Clonagem forte, muita referência em reel | Variável (XTTS tem português; F5 base é EN/ZH) | **Não comercial** (CC-BY-NC / Coqui Public Model License) — teste e estudo, nunca cliente | GPU recomendada |

Leitura prática: para narração de cliente sem clonar ninguém, **Kokoro** é a rota limpa e leve. Para clonar a própria voz com licença comercial, **Chatterbox** é a rota verificável, aceitando que é projeto sem manutenção. VoiceStudio serve como interface para experimentar motores, desde que o motor escolhido tenha licença comercial — o padrão não tem. E qualidade: modelo local bom chega perto em narração funcional, mas ElevenLabs pago ainda ganha em expressividade, estabilidade em texto longo e direção de emoção; quem vende "igual e grátis" está vendendo o funil, não a ferramenta.

### Regras duras de voz

- **Nunca clonar voz de pessoa real sem consentimento expresso** — nem cliente, nem locutor, nem figura pública, nem "só para teste que vai ao ar". Sem consentimento, é deepfake, não recurso de edição. A própria voz e voz contratada com cessão escrita são os caminhos.
- **Nunca se passar por outra pessoa** — voz clonada não assina depoimento, não finge presença, não substitui quem não gravou.
- **Declarar voz sintética** em conteúdo de cliente e publicidade, conforme plataforma e CONAR; audiência enganada não volta.
- **Conferir licença do modelo e da voz de referência antes do uso comercial** — aplicativo livre com peso não comercial é a armadilha padrão; arquivar a licença conferida junto do projeto.
- **Ouvir a narração inteira antes de aprovar** — modelo erra nome, marca, número e ênfase justamente onde aparece; revisão de ouvido é obrigatória, como a de legenda.
- **Roteiro escrito para ser ouvido** — frases curtas, pontuação que marca respiro, número e sigla escritos como se fala. TTS lê o que está escrito, inclusive o que você não queria dizer.

E o limite prático: voz genérica sem direção derruba retenção. Se o formato vive de presença, grave a sua; TTS e clone são ponte, não substitutos de rosto e voz próprios.

## Estúdio de edição no Antigravity: quatro etapas organizadas

Quando o agente de código mora no Antigravity (ou equivalente), o estúdio deixa de ser só pasta de vídeo avulso e vira projeto permanente: o agente lê as regras do projeto, executa corte, legenda, animação e narração, e o humano aprova prévia. O método em quatro etapas, sem depender de comunidade paga nem de funil de comentário:

### Etapa 1 — Pasta do estúdio com lugar para cada coisa

```text
estudio-video/
  originais/       gravações e áudios de voz, intactos, nomeados por data/tema
  referencias/     2–3 vídeos de referência anotados + folha de estilo
  roteiros/        roteiro aprovado de cada vídeo, escrito para ser ouvido
  projetos/        uma subpasta por vídeo (composição, lista de cortes, legenda)
  previas/         renders de conferência em baixa resolução
  finalizados/     arquivo final por canal + capa + .srt
  REGRAS.md        identidade de edição do projeto (ver etapa 3)
```

Original nunca é sobrescrito; prévia e finalizado são arquivos novos, nomeados com conteúdo e versão. A pasta é a memória do estúdio: vídeo novo nasce do mesmo lugar, com as mesmas regras.

### Etapa 2 — Papel de cada ferramenta (verificado dez/2026)

| Ferramenta | Papel no estúdio | Custo e licença |
|---|---|---|
| **HyperFrames** (HeyGen) | Composição em HTML/CSS/JS renderizada para MP4 determinístico; título, legenda animada, transição e motion com identidade própria, editável pelo agente | Framework open source **Apache-2.0, uso comercial liberado**, roda local com Node 22+ e FFmpeg, sem taxa por render. O Studio hospedado tem plano gratuito com créditos e Pro pago — a rota custo zero é o framework local, não o serviço |
| **FFmpeg** | Corte por silêncio, montagem por lista, conversão, mux de áudio e legenda | Gratuito, local, licença livre |
| **Whisper** | Transcrição e legenda sincronizada | Gratuito, local; revisão humana obrigatória |
| **Edge TTS** (`edge-tts`) | Narração rápida a partir do roteiro, vozes neurais pt-BR | Biblioteca gratuita, **mas não é API oficial da Microsoft**: acessa o serviço Read Aloud do Edge, e **não há licença publicada que autorize uso comercial/monetizado do áudio**. Serve para prévia e teste interno; para cliente, publicidade ou vídeo monetizado, usar rota licenciada — Kokoro local (Apache-2.0), Chatterbox com consentimento, ou Azure AI Speech pago |

A lição que o reel não conta: ferramenta gratuita no estúdio não significa saída liberada para cliente. HyperFrames local é limpo comercialmente; Edge TTS é o elo fraco jurídico do conjunto, justamente o que mais aparece em tutorial como "grátis".

### Etapa 3 — Identidade de edição vira regra do projeto

Escolha 2–3 vídeos de referência — de preferência os seus que performaram, ou referências de princípio — e traduza o que funciona em regras escritas no `REGRAS.md` do projeto, que o agente lê antes de editar:

- **Ritmo**: duração-alvo, tempo médio por bloco, onde entra pausa e onde corta seco.
- **Legenda**: fonte, tamanho, posição segura, palavras por vez, cor e uso de destaque.
- **Título e capa**: escala, entrada, tempo de tela, regra de miniatura legível.
- **Movimento**: zoom leve, troca de enquadramento, transição padrão — e o que é proibido.
- **Áudio**: trilha, volume sob a voz, narração própria ou sintética declarada.
- **Fechamento**: um CTA só, assinatura e formato de exportação por canal.

Regra dura: referência ensina princípio (escala, ritmo, contraste), nunca se copia identidade, fonte-assinatura, animação reconhecível ou voz de outro criador. Identidade de edição é assinatura sua; se o vídeo parece o de outra conta, a regra está errada.

### Etapa 4 — Produzir a partir de voz ou roteiro

1. **Entrada**: áudio de voz gravado ou roteiro escrito — roteiro aprovado antes de editar, sempre.
2. **Execução pelo agente**: corte, legenda, composição HyperFrames e narração seguindo o `REGRAS.md`.
3. **Prévia**: render de conferência assistido no celular, som ligado e no mudo, legenda revisada nome a nome.
4. **Ajustes**: pedir mudança pontual ("título maior", "corte mais rápido neste bloco") sobre a prévia, não recomeçar do zero.
5. **Render final**: arquivo por canal em `finalizados/`, com capa e `.srt`, original arquivado.

Os limites já registrados valem integralmente neste estúdio: roteiro aprovado antes do corte, legenda automática revisada à mão, voz sintética declarada em cliente/publicidade, nunca clonar voz de terceiro sem consentimento, e licença de cada ferramenta conferida antes de prometer o fluxo a cliente.

## Formato, segurança e áudio

- **9:16 de origem** — grave e edite já vertical (1080×1920); adaptar horizontal depois corta cabeça, mão e legenda.
- **Áreas de segurança** — título, legenda e CTA fora das faixas onde a interface do aplicativo coloca botões, nome e descrição; confira na prévia com a interface simulada.
- **Capa pensada** — primeiro frame ou capa própria legível em miniatura: é ela que vende o clique no feed e na grade do perfil.
- **Áudio licenciado** — música de biblioteca da plataforma ou licenciada para o uso; áudio "em tendência" de outro vídeo pode ser bloqueado, silenciado ou gerar reivindicação em uso comercial. Volume da trilha abaixo da voz, sempre.
- **Exportação por canal** — mesmo vídeo, arquivos nomeados por destino quando formato ou legenda mudarem; original guardado na pasta para reexportar sem reeditar.

## Custo zero primeiro, com limite declarado

FFmpeg e Whisper são gratuitos e rodam local; TTS gratuito e animação em código fecham o fluxo sem mensalidade. Ferramenta de IA com plano gratuito entra com limite conferido antes de prometer o fluxo a cliente: cota de minutos, marca d'água, resolução e licença de uso comercial mudam sem aviso. Se o volume justificar ferramenta paga, ela entra com preço na conta — não como surpresa no meio do lote.

## Fluxo passo a passo

1. **Monte a pasta de estúdio** — brutos nomeados, referência e folha de estilo no lugar.
2. **Feche o roteiro** — gancho, blocos, um CTA; aprovado antes de cortar.
3. **Grave ou gere a base** — fala própria, tela, imagem ou vídeo de IA (ver `video-e-imagem-ia`).
4. **Corte por silêncio e ritmo** — lista de cortes executada no FFmpeg, bruto intacto.
5. **Legende e revise** — Whisper sincroniza, humano corrige nome, número e termo técnico.
6. **Anime com a folha de estilo** — título, legenda e transição em código, identidade da marca.
7. **Narre se preciso** — TTS declarado, roteiro escrito para ouvido, nunca voz de terceiro.
8. **Prévia completa** — assista no celular, com interface simulada, som ligado e no mudo.
9. **Render final e exportação** — arquivo por canal, capa, `.srt` e original arquivados na pasta.

## Armadilhas

- **Legenda automática sem revisão** — nome, marca e número errados publicados com a sua assinatura.
- **Corte que muda o sentido** — silêncio removido demais junta frases e apaga ênfase, ironia e respiro.
- **Template com cara de todo mundo** — animação e legenda idênticas às de mil contas apagam a marca que o vídeo devia construir.
- **Copiar identidade de reel viral** — princípio se aprende, identidade alheia não se veste.
- **TTS genérico em formato de presença** — voz sem direção em vídeo que pede rosto e verdade: retenção cai e a audiência percebe.
- **Clone de voz sem consentimento ou sem licença** — aplicativo gratuito com peso CC-BY-NC em peça de cliente, ou voz de terceiro clonada "porque a ferramenta deixa": problema jurídico e de reputação, não atalho.
- **Música sem licença em uso comercial** — vídeo silenciado ou reivindicado depois de publicado.
- **Render final como conferência** — descobrir erro de legenda e área de segurança só no arquivo exportado, quando corrigir custa o fluxo inteiro.
- **Pasta bagunçada** — bruto sobrescrito, versão confusa, fonte perdida: o próximo vídeo paga a desorganização deste.

## Limites honestos

Edição automática acelera o repetível; direção — o que cortar, onde pausar, que ênfase dar — continua humana, e é ela que separa vídeo assistido de vídeo rolado. Legenda automática sem revisão publica erro com pontualidade. TTS gratuito resolve narração funcional, não presença. E ferramenta gratuita tem limite de cota, qualidade e licença que precisa ser conferido antes de virar promessa para cliente. O ganho real do fluxo é consistência com custo zero: mesmo padrão visual, mesma legenda, mesmo ritmo, toda semana — sem depender de linha do tempo nem de mensalidade.
