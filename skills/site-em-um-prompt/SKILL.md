---
name: site-em-um-prompt
description: Escreve um prompt-arquivo-de-design que descreve um site inteiro — estrutura, grade, tipografia, cor, espaçamento, copy, motion com tempos e responsivo — para uma IA reconstruir a página em um HTML único, e transforma referência visual em site com marca própria sem copiar identidade alheia. Use quando o usuário pedir prompt para gerar site, descrever um site para IA reconstruir, clonar o layout de uma referência com a própria marca ou documentar uma página como especificação executável.
---

# Site em um prompt: o prompt-arquivo-de-design

Um prompt comum pede "um site bonito para uma barbearia" e recebe template. Um **prompt-arquivo-de-design** funciona como o arquivo de design em texto: descreve a página inteira com precisão suficiente para outra IA (ou outro designer) reconstruir layout, copy e motion em um HTML único, sem adivinhar nada. Quem escreve o prompt faz a direção de arte; a IA só executa a especificação.

Esta skill é o método inverso das referências de "prompt que reconstrói site": em vez de copiar o prompt de alguém, você aprende a escrever o seu — a partir da sua marca, da sua oferta e do seu repertório. Ela trabalha junto com a skill **landing-pages** (anti-template, padrão Able quando for Able) e usa o **Hallmark** (Together AI/Nutlope, licença MIT) como verificador do resultado, quando disponível.

## Quando usar

- Gerar um site ou landing page em HTML único a partir de uma descrição precisa, em qualquer IA.
- Transformar uma referência visual (print, site, vídeo) em página com a marca do cliente — mesma qualidade de construção, identidade própria.
- Documentar uma página aprovada como especificação reutilizável: trocar a copy, manter a estrutura.
- Entregar para um cliente ou parceiro um prompt que ele mesmo pode rodar e ajustar.

Não use para: sistema com login, e-commerce completo, blog com CMS, ou qualquer página cuja complexidade é de arquitetura e dados, não de apresentação. Prompt-arquivo descreve superfície; backend é outra conversa.

## O princípio: especificar, não sugerir

Cada decisão que o prompt não toma, a IA toma por você — e ela decide pelo caminho mais comum, que é o template. Então o prompt fecha, nesta ordem:

1. **Intenção**: o que a página vende, para quem, qual a ação única.
2. **Estrutura**: seções em ordem, com a função de cada uma.
3. **Sistema visual**: grade, tipografia, cor, espaçamento — com números, não adjetivos.
4. **Copy final**: textos escritos, não "escreva algo sobre nós".
5. **Motion**: o que se move, quando, em quanto tempo, com qual curva.
6. **Responsivo**: o que muda no celular, seção por seção.
7. **Proibições**: o que a IA não pode fazer (é aqui que o template morre).

Adjetivo sem número é sugestão. "Título grande" vira qualquer coisa; "título Space Grotesk bold, `clamp(2.75rem, 8vw, 5.5rem)`, leading 1.02, tracking -0.02em" vira a página que você desenhou na cabeça.

## Fluxo

1. **Briefing curto**: oferta, público, ação única, prova real que existe. Sem prova, a página não inventa depoimento, número nem selo — regra herdada da skill landing-pages.
2. **Direção antes do prompt**: uma ideia visual só (material, tipografia, ritmo). Se a página é da Able, o padrão Able manda: verde-limão `#E0FF00`, preto `#1D1D1B`, branco, Space Grotesk bold nos títulos, logo oficial sem recolorir nem esticar. Se é de cliente, a marca do cliente manda; o método é o mesmo.
3. **Referência vira estrutura, não cópia**: ao partir de um site de referência, extraia o esqueleto (ordem das seções, proporção, ritmo, tipo de motion) e descarte a identidade (logo, cores de marca, fonte proprietária, textos, imagens). Reescreva copy e sistema visual com a marca do projeto. Referência boa ensina construção; copiar identidade é plágio e risco jurídico.
4. **Escreva o prompt-mestre** na estrutura abaixo, completo, sem lacuna do tipo "complete com algo legal".
5. **Rode e compare com a especificação**: o HTML gerado bate com grade, tempos e copy do prompt? Divergência é defeito de execução ou de especificação — corrija a origem, não remende o resultado.
6. **Verifique**: rode o verificador do Hallmark (`sloplint`) se instalado; confira contraste, mobile, `prefers-reduced-motion` e foco visível. Depois olhe a página em desktop e celular: especificação cumprida não é design aprovado.
7. **Guarde o prompt como ativo**: o prompt-mestre versionado vale mais que o HTML gerado — ele regenera a página em qualquer IA, com outra copy, sem começar do zero.

## Estrutura do prompt-mestre

```text
PAPEL: Você é um desenvolvedor front-end sênior. Gere UM arquivo HTML
autocontido (CSS e JS embutidos, sem framework, sem imagem externa)
que implemente exatamente a especificação abaixo. Não invente seção,
texto, número ou depoimento fora do especificado.

PÁGINA: [oferta] para [público]. Ação única: [CTA e destino].
Tom: [voz]. Idioma: português brasileiro.

SISTEMA VISUAL
- Cores (tokens em :root): --fundo #...; --texto #...; --destaque #...
- Tipografia: [fonte] — títulos [peso, clamp, leading, tracking];
  corpo [tamanho, leading]; legenda [tamanho, caixa].
- Grade: container máx. [largura], margens laterais [valor],
  espaçamento entre seções [valor], raio de borda [valor].
- Superfície: [plano / textura / borda de 1px / sombra — descreva].

SEÇÕES (nesta ordem, com a copy exata)
1. Hero: [headline] / [apoio] / [botão]. Composição: [alinhamento,
   proporção, elemento visual e onde ele fica].
2. [Seção]: [função] + [copy exata] + [composição].
... (todas as seções, até o rodapé)

MOTION
- Entrada do hero: [elementos] sobem [distância] com fade,
  [duração]ms, curva [cubic-bezier], atraso escalonado de [valor]ms.
- Scroll: seções revelam com [efeito] ao entrar [percentual] na tela.
- Hover: [o que muda, em quantos ms]. Nada se move sem função.
- prefers-reduced-motion: desligar tudo.

RESPONSIVO
- Abaixo de [breakpoint]: [o que empilha, o que some, o que encolhe],
  seção por seção. Hero cabe na primeira tela do celular.
- overflow-x: clip. Toque mínimo de 44px nos botões.

PROIBIÇÕES
- Sem gradiente roxo/azul, sem três cards iguais com ícone, sem
  eyebrow em caixa alta sobre todo título, sem lorem ipsum, sem
  preço ou depoimento não fornecido, sem biblioteca externa.
```

### Exemplo curto e original (trecho de hero)

```text
SEÇÕES
1. Hero sobre fundo preto #1D1D1B. Headline em Space Grotesk bold,
   clamp(2.75rem, 8vw, 5.5rem), leading 1.02, branco, com a palavra
   "vende" em verde-limão #E0FF00: "Seu site vende. Ou só existe?"
   Apoio em 1.125rem, branco a 80%: "Presença digital completa em
   7 a 12 dias úteis: página, Google e WhatsApp trabalhando juntos."
   Botão verde-limão, texto preto bold, raio 999px, padding 1rem 2rem:
   "Chamar no WhatsApp" → https://wa.me/5511921004133.
   À direita, o numeral "7 a 12" em Space Grotesk bold, 12rem,
   verde-limão, cortado pela borda da tela.
MOTION
- Headline, apoio e botão entram com fade + subida de 24px,
  600ms, cubic-bezier(0.22, 1, 0.36, 1), atrasos de 0/120/240ms.
- O numeral entra deslizando da direita em 900ms, sem repetir.
```

## Regras duras

- **Número no lugar de adjetivo**: tamanho, tempo, cor e espaçamento sempre com valor. "Suave", "moderno" e "elegante" não especificam nada.
- **Copy escrita, não delegada**: headline, apoio, botões e textos finais entram prontos no prompt. IA que escreve a copy escreve genérico.
- **Um CTA principal**, repetido; não cinco ações competindo.
- **Nada inventado**: preço, depoimento, número, selo e logo de cliente só se o usuário fornecer. Sem preço, o CTA é conversa.
- **Marca real acima do tema**: referência e tema são repertório de construção; identidade de marca alheia nunca é copiada — nem cor-assinatura combinada com fonte e layout do mesmo site.
- **HTML único e autocontido** como padrão de entrega: abre em qualquer lugar, sem build, sem dependência que quebra.
- **Motion com função e tempo declarado**: entrada, revelação e hover especificados em milissegundos e curva; animação decorativa infinita, não.

## Armadilhas

- **Prompt de referência copiado**: colar o prompt que reconstrói o site de outra agência entrega a identidade dela com seu nome em cima. Extraia a estrutura, reescreva o resto.
- **Especificar o desktop e esquecer o celular**: a maioria do tráfego local é mobile. Responsivo é seção do prompt, não esperança.
- **Motion pesado**: parallax em tudo, vídeo de fundo e animação encadeada derrubam a performance justamente no celular do cliente. Cada efeito paga seu custo em tempo de carregamento.
- **Fonte e imagem sem direito de uso**: fonte proprietária da referência e foto baixada do site alheio não entram. Use fonte licenciada ou livre e imagem própria ou licenciada — confira antes, não depois.
- **Prompt gigante sem hierarquia**: especificação longa sem ordem (intenção → estrutura → sistema → copy → motion) faz a IA priorizar o fim e esquecer o começo. A estrutura acima é a ordem de leitura dela.
- **Aceitar o primeiro HTML**: a primeira geração é rascunho executado. Compare com a especificação, ajuste o prompt e regenere — corrigir o prompt corrige todas as próximas páginas.

## Exemplos de pedido

- "Escreve o prompt-mestre da landing da Presença Rápida pra eu rodar em qualquer IA."
- "Gostei da estrutura desse site de referência; monta a versão com a marca do meu cliente, sem copiar a identidade deles."
- "Transforma essa página aprovada num prompt-arquivo pra eu reaproveitar com outra copy."

## Limites honestos

- Prompt não substitui direção de arte: ele executa a decisão que você tomou. Sem ideia visual e copy boa, a especificação precisa só entrega template com precisão.
- Reconstrução nunca é pixel a pixel: cada IA interpreta a especificação com variação. O prompt reduz a variação; não elimina.
- Motion e efeito visual custam performance e acessibilidade. O limite é a página abrir rápido no celular comum e funcionar com movimento reduzido.
- Direitos de fonte, imagem e identidade são responsabilidade de quem publica. Referência é estudo de construção, não licença de uso.
