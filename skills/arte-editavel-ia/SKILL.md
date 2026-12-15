---
name: arte-editavel-ia
description: Recuperar editabilidade de arte achatada (JPG/PNG sem arquivo-fonte) com IA e método clássico — separar cartaz ou peça em camadas (fundo, foto, formas, texto), gerar SVG com texto editável via IA na nuvem ou modelo open source local (Unlimited-SVG da Baidu, MIT), reconhecer e casar fonte parecida com licença conferida, reconstruir grade e margens, conferir cor e resolução para o novo uso, e cair para OCR + redesenho manual no Illustrator/Photoshop quando a IA falha. Use quando o usuário só tiver o JPG da peça e precisar mudar data, preço ou texto, quando o cliente perdeu o arquivo-fonte, ou quando for adaptar arte antiga para novo formato.
---

# Arte editável de novo: desmontar o JPG sem perder a peça

Todo designer já viveu: a data do show mudou, o cliente só tem o JPG do cartaz, o arquivo-fonte sumiu com o computador antigo. A peça existe, mas está **achatada** — fundo, foto, forma e texto fundidos num retângulo de pixels. Esta skill é o método de recuperar a editabilidade dessa arte: separar o que dá para separar, reconstruir o que não dá, e entregar um arquivo de trabalho de verdade, não outro JPG disfarçado.

A IA mudou o custo dessa operação. Modelos de imagem atuais conseguem olhar um cartaz e devolver os elementos separados em camadas ou um SVG com o texto como texto. Isso não elimina o designer: elimina a parte braçal de recortar e redesenhar tudo do zero. O que sai da IA é **base de trabalho** — quem confere, corrige e fecha o arquivo continua sendo você. Combine com `carrossel-photoshop-ia` (montagem com camadas nomeadas), `grade-e-layout` (reconstruir grade e margens da peça original) e `combinacao-de-fontes` (casar a fonte e conferir licença e acentos).

## Quando usar

- Mudou um dado da peça (data, preço, endereço, line-up) e só sobrou o JPG/PNG final.
- Cliente perdeu o arquivo-fonte e precisa de alteração, reimpressão ou desdobramento.
- Adaptar arte antiga para novo formato: cartaz vira story, feed vira outdoor, peça de campanha passada vira base da nova.
- Extrair elementos reutilizáveis da própria peça: fundo limpo, foto sem texto por cima, forma/selo isolado.
- Transformar logo ou selo que só existe em raster em vetor editável para aplicação nova.

Não use para: "desmontar" arte de terceiro para reutilizar como sua (ver regras duras), nem para fingir que foto de baixa resolução virou material de impressão grande. Se a peça é simples e o redesenho manual leva vinte minutos, redesenhe — IA aqui é atalho, não obrigação.

## Primeiro: diagnóstico antes da ferramenta

Antes de abrir qualquer ferramenta, responda três perguntas. Elas decidem a rota e evitam trabalho inútil:

1. **O que precisa mudar?** Se é só um número ou uma linha de texto, talvez baste apagar o trecho e reescrever por cima com fonte casada — não precisa separar a peça inteira.
2. **Para qual uso novo?** Tela ou impressão? Mesmo tamanho ou dez vezes maior? A resposta define a resolução e o nível de limpeza que o resultado precisa ter.
3. **O que da peça é insubstituível?** Foto exclusiva, ilustração, logo desenhado à mão pedem extração cuidadosa. Fundo de cor chapada e texto comum se reconstroem em minutos.

Regra de bolso: **recupere só o que vai reutilizar**. Separar camada que ninguém vai tocar é vaidade técnica.

## As quatro rotas

### Rota 1 — IA separa em camadas ou gera SVG

É a rota rápida para cartaz e peça gráfica. No ecossistema Google, o modelo de imagem atual (linha Nano Banana) dentro do **Google Flow** consegue receber um JPG e devolver os elementos separados ou um **SVG com texto editável**; o recurso na web exige plano pago (AI Plus/Pro/Ultra) — quem já assina o Pro usa sem custo extra. No **Gemini**, o truque complementar é salvar o estilo da peça e reusar com `@` para gerar variações mantendo a linguagem visual. Ferramentas equivalentes de outros fornecedores seguem a mesma lógica; o método abaixo vale para qualquer uma.

Como pedir bem:

- Suba a arte na maior resolução que tiver. JPG pequeno e borrado gera camada pequena e borrada.
- Peça a separação nomeando as camadas que você espera: "separe em fundo limpo sem texto, foto principal, formas gráficas e cada bloco de texto como texto editável, mantendo posição, cor e tamanho relativos".
- Peça **uma coisa por vez** quando a peça é complexa: primeiro o fundo limpo, depois o texto em SVG. Pedido único gigante devolve bagunça difícil de auditar.
- Exija o texto transcrito, não redesenhado como imagem: texto que volta como pixel continua achatado, só mudou de lugar.
- Guarde o prompt e a versão gerada. Se precisar refazer, você repete o processo em vez de torcer pela mesma sorte.

### Rota 2 — Open source local: Unlimited-SVG (Baidu)

Verificado em dez/2026: o projeto existe e é da Baidu (equipe multimodal ERNIE), lançado em 1º de dezembro de 2026. Código em github.com/baidu/Unlimited-SVG, pesos em huggingface.co/baidu/Unlimited-SVG, **licença MIT** nos dois — uso comercial permitido, sem taxa por imagem. Não é traçado de pixel: o modelo lê a imagem e **redesenha** como código SVG estruturado, com formas, caminhos, cores, grupos e elementos de texto editáveis, separando primeiro plano e fundo e estimando partes escondidas por sobreposição. A Baidu posiciona para ilustração, diagrama, gráfico, planta baixa, desenho CAD/mecânico e peça gráfica; foto entra, mas sai simplificada em formas, não é cópia fotográfica.

Por que importa: **custo zero e privacidade**. Rodando na própria máquina, a arte do cliente não sobe para nuvem de terceiro — é a rota certa para material confidencial, campanha não lançada e documento sob sigilo, desde que o hardware aguente.

O hardware é o porém, e ele é sério:

- Modelo de ~3 bilhões de parâmetros no total (~0,5B ativos por token, arquitetura MoE sobre base DeepSeek-OCR); pesos de ~6,7 GB em BF16. "Pequeno" é relativo: pequeno para modelo de fronteira, não para qualquer computador.
- Requisito oficial: **Linux x86-64, GPU NVIDIA compatível com BF16** e driver correspondente, com `uv`; roda via Transformers (teste local) ou vLLM (servir endpoint). Na prática, placa de 12–24 GB de VRAM é a faixa confortável.
- **Não roda em Mac Apple Silicon** pelo caminho oficial: sem GPU NVIDIA, sem BF16 CUDA. Mac Mini/iMac M-series fica de fora até existir porte comunitário confiável — não prometa essa rota numa máquina dessas.
- Entrada: a imagem é ajustada para caber num canvas de 2048×2048 preservando proporção. Transparência precisa ser composta sobre branco antes, senão sai preta. Saída: arquivo `.svg` que abre em Illustrator, Inkscape e Figma, com grupos no painel de camadas.
- Demo gratuita no Hugging Face Spaces existe, mas relatos de dez/2026 mostram a fila ZeroGPU estourando o tempo gratuito e pedindo conta paga para concluir. E demo na nuvem anula justamente a vantagem de privacidade: arte confidencial não vai para Space público.

Limites honestos desta rota:

- A Baidu não publicou benchmark nem comparação com traçadores clássicos; qualidade se prova testando na sua peça, não no vídeo de divulgação.
- Parte escondida é **estimativa** do modelo: o que estava atrás de outra forma é invenção plausível, não recuperação do original. Em planta e CAD, medida reconstruída não é medida conferida — nunca entregue como documento técnico sem validar cada cota.
- Texto volta como texto quando reconhecido, mas continua valendo a regra dura: conferir caractere a caractere, acento e número inclusos.
- Licença MIT cobre modelo e código, não a imagem de entrada: direito sobre a arte continua sendo de quem era. Só arte própria ou autorizada, como em qualquer rota.
- Antes de instalar: auditar o repositório como qualquer código de terceiro (scripts, dependências, rede), ambiente isolado, e testar primeiro com peça descartável. Modelo novo, de dez/2026, ainda vai mudar rápido; confira a versão e os requisitos no repositório antes de cada uso sério.

Quando escolher: peça gráfica, ilustração, diagrama ou planta que precisa virar vetor editável, arte confidencial que não pode subir para nuvem, e máquina Linux com GPU NVIDIA disponível. Sem essa máquina, volte para a Rota 1 (nuvem, se a arte puder subir) ou para as rotas clássicas.

### Rota 3 — Vetorização clássica

Para logo, selo, ícone e forma simples, o traçado vetorial tradicional (Image Trace do Illustrator e equivalentes) continua imbatível: controle total de nós, cor e suavização. Funciona mal em foto e degradê — aí a foto fica raster mesmo, e está tudo bem: arquivo editável pode ser misto, vetor onde é vetor, pixel onde é foto.

### Rota 4 — OCR + redesenho manual (a reserva que sempre funciona)

Quando a IA erra a separação, inventa letra ou entrega camada suja, caia para o clássico sem drama:

1. **OCR** no texto da peça para não redigitar tudo — e confira o resultado, porque OCR também erra acento e número.
2. **Redesenho manual** no Illustrator/Photoshop: grade reconstruída, formas refeitas com as cores amostradas, foto extraída com máscara, texto reescrito com a fonte casada.
3. É a rota mais lenta e a mais limpa. Para peça que vai virar matriz de uma série inteira, costuma valer o investimento: você paga uma vez e desdobra para sempre.

## Fluxo passo a passo

1. **Preserve o original.** Trabalhe sobre cópia; o JPG recebido é documento e prova do que foi aprovado um dia.
2. **Inventarie os elementos.** Liste fundo, fotos, formas, selos, cada bloco de texto com sua função (título, data, preço, assinatura). Esse inventário vira o nome das camadas.
3. **Separe pela rota escolhida.** IA primeiro quando a peça é gráfica e o prazo aperta; modelo local open source quando a arte é confidencial e há GPU NVIDIA disponível; clássico quando é logo simples ou quando a IA já falhou uma vez.
4. **Case a fonte.** Identifique a família provável (serviços de reconhecimento ajudam), mas trate como hipótese: compare letra a letra os caracteres distintivos (a, g, R, Q, números), confira **acentos do português** e confira a **licença** antes de usar em cliente — fonte parecida gratuita e licenciada vale mais que a original pirata (ver `combinacao-de-fontes`).
5. **Reconstrua a grade.** Meça margens, alinhamentos e respiros da peça original e transforme em guias (ver `grade-e-layout`). É a grade que faz a peça remontada parecer a mesma, e não uma imitação torta.
6. **Confira cor e resolução.** Amostre as cores do original com conta-gotas, mas desconfie de JPG comprimido: cor chapada vira nuvem de pixels parecidos — escolha o valor central e trave como cor do sistema. Para impressão, converta e confira em CMYK; para tela, trave em RGB/hex. Resolução: confira o tamanho real de saída; upscale de IA melhora a aparência, não inventa detalhe que não existia.
7. **Remonte com camadas nomeadas.** Fundo, foto, forma, texto — cada um no seu lugar, texto como texto, forma como vetor quando der. Arquivo recuperado que ninguém entende é só um achatado com mais passos.
8. **Confira contra o original, lado a lado.** Sobreponha com transparência, alterne a visibilidade, leia cada palavra. Só depois aplique a alteração pedida (a data nova, o preço novo) — primeiro prove que você reproduziu a peça, depois mude a peça.

## Regras duras

- **Só arte própria ou do cliente, com autorização.** Recuperar editabilidade da peça do cliente para o cliente é trabalho legítimo. Desmontar arte de terceiro para reutilizar fundo, ilustração ou layout como seu é apropriação — a ferramenta não muda a natureza do ato.
- **Confira o texto gerado letra a letra.** IA troca acento, come letra, inventa número plausível. Data, preço, telefone, endereço e nome próprio se conferem caractere a caractere contra o original e contra a informação nova — é exatamente aí que o erro custa caro.
- **Resultado de IA é base, não arquivo final.** Nenhuma camada separada vai para gráfica ou para o ar sem revisão humana de borda, cor, texto e resolução.
- **Não prometa o que a fonte não tem.** Se o JPG é pequeno, diga ao cliente o tamanho máximo honesto de saída antes de vender o desdobramento.

## Armadilhas

- **Camada separada não é vetor limpo.** O SVG que volta pode vir com nós demais, forma tremida e texto quebrado em pedaços. Limpe ou redesenhe o que for crítico.
- **Vetor redesenhado não é o original.** Modelo que reconstrói a peça estima o que não vê e simplifica o que vê: confira em tamanho real, lado a lado com o original, antes de tratar como arquivo-fonte. Em planta/CAD, nenhuma cota vale sem conferência.
- **Fundo "limpo" com fantasma.** A IA apaga o texto e preenche o buraco com invenção; em fundo fotográfico ou texturizado, o remendo aparece. Confira em zoom de 200%.
- **Fonte casada é aproximação.** Peso, largura e desenho de letra raramente são idênticos. Se a peça é assinatura de marca, a diferença aparece — avise ou redesenhe o logotipo.
- **Cor que muda no caminho.** JPG, tela, IA e gráfica falam línguas diferentes. Sem amostragem e trava de cor, a peça volta "quase igual", que é o pior tipo de diferente.
- **Texto como imagem disfarçado.** Se o bloco "editável" não aceita cursor e digitação, não é editável. Teste antes de comemorar.
- **Separar tudo e não usar nada.** Tempo gasto desmontando elemento que vai ser descartado é tempo roubado do que importa.

## Limites honestos

- Foto de baixa resolução não vira alta resolução de verdade; upscale é maquiagem competente, não informação nova.
- Ilustração complexa e pintura voltam da separação com perda; às vezes o honesto é tratar a arte como imagem única e só trocar o texto por cima.
- A qualidade da rota de IA varia com o modelo, o plano e a peça; o que funcionou no cartaz limpo pode falhar na peça cheia de textura.
- Reconhecimento de fonte sugere candidatas, não certifica origem nem licença — a conferência continua sua.

## Exemplos de pedido

- "Só tenho o JPG do cartaz e mudou a data do show. Separa em camadas e me devolve editável."
- "O cliente perdeu o arquivo-fonte da campanha. Reconstrói a peça em arquivo de trabalho e me diz o tamanho máximo de impressão honesto."
- "Adapta essa arte antiga de feed para story 9:16 mantendo foto, título e assinatura editáveis."
- "Extrai o fundo limpo dessa peça, sem o texto, para reusar na série nova."
