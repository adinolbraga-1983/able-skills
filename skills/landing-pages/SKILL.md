---
name: landing-pages
description: Cria landing page que não parece feita por IA — direção visual própria, estrutura editorial, mobile-first e CTA único — incluindo o formato Presença Rápida da Able Branding e o uso crítico de bibliotecas de componentes de interface (shadcn/ui, Magic UI, Animate UI, Aceternity UI, HeroUI) personalizadas com tokens da marca para não virar template genérico. Use quando o usuário pedir landing page, página de vendas, site de uma página, página de captura, redesign de página existente ou avaliação de biblioteca de componentes de UI.
---

# Landing Pages sem cara de IA

Página boa não é a que tem mais seção: é a que tem uma ideia visual própria, hierarquia clara e um único próximo passo. Esta skill codifica o padrão da Able Branding para landing pages, com a skill open-source **Hallmark** (Together AI/Nutlope, licença MIT) como ferramenta complementar de verificação anti-template, quando disponível no ambiente.

## Quando usar

- Landing page nova (oferta, serviço, produto, captura).
- Redesign de página que está com cara de template genérico de IA.
- Página da oferta **Presença Rápida** ou de cliente da Able.

Não use para: e-commerce completo, área logada, blog com CMS — aí a conversa é arquitetura, não landing.

## O formato Presença Rápida (Able Branding)

Oferta padrão quando o pedido for "presença digital rápida" para negócio local:

- Landing page mobile-first pensada para celular.
- Perfil da Empresa no Google estruturado.
- Link de bio personalizado.
- Atendimento direto no WhatsApp.
- Entrega em **7 a 12 dias úteis**.

CTA padrão: WhatsApp da Able, (11) 92100-4133 (`https://wa.me/5511921004133`). Autoridade real, sem invenção: Danilo Braga, diretor de criação, 20+ anos de experiência. Site ablebranding.com.br, Instagram @able.branding.oficial.

## Marca Able (acima de qualquer tema)

- Verde-limão `#E0FF00`, preto `#1D1D1B`, branco `#FFFFFF`. Sem gradiente roxo/azul, sem cor fora da paleta.
- Fonte **Space Grotesk**, bold nos títulos.
- Logo oficial na versão de contraste certa para o fundo, nunca recolorido, nunca esticado.
- Assinatura visual provada: o prazo "7 a 12" em numeral gigante sobre verde-limão; lista editorial numerada em vez de grade de cards iguais; bloco "quem faz é quem assina".

Para cliente com identidade própria, a marca do cliente manda — o padrão Able é o método, não a paleta.

## Fluxo

1. **Briefing em 4 perguntas**: o que vende, para quem, qual a ação única da página, que prova real existe (tempo de mercado, clientes, números verificáveis). Sem prova, não invente: página sem depoimento é melhor que página com depoimento fictício.
2. **Direção antes de código**: defina uma ideia visual só (material, tipografia, ritmo de seções) e escreva a headline. Se a headline não vende sozinha, o layout não salva.
3. **Estrutura enxuta**: hero com promessa e CTA → problema ou prazo em destaque → o que está incluído (lista editorial) → quem faz → CTA final → rodapé. Corte seção que não empurra para a ação.
4. **Construção**: HTML+CSS autocontido quando for prova ou entrega simples; tokens de cor/fonte declarados em `:root`, sem cor literal espalhada; `overflow-x: clip`; `:focus-visible` visível; `prefers-reduced-motion` respeitado; hero curto que caiba na primeira tela do celular.
5. **Verificação**: rode o verificador do Hallmark (`sloplint`) se a skill estiver instalada; corrija contraste, mobile quebrado e reflexos de template. Exceções só com justificativa registrada no arquivo (ex.: branco puro e verde-limão são a paleta oficial da Able).
6. **Olhada visual**: abra a página em desktop e mobile antes de entregar. Lint verde não é design aprovado.

## Regras duras anti-template

- Nada de gradiente roxo/azul, fonte genérica de sistema como display, três cards iguais com ícone em cima.
- Nada de eyebrow em caixa alta espaçada sobre todo título, nem uma palavra colorida no meio da headline como truque.
- Um CTA principal repetido, não cinco ações competindo.
- Nenhum número, depoimento, logo de cliente ou selo inventado. Informação inventada é falha grave, não enfeite.
- Preço só se o usuário fornecer. Sem preço, o CTA é conversa (WhatsApp), não "comprar agora".
- Texto em português brasileiro, frases curtas, voz direta e focada em resultado.

## Bibliotecas de componentes de UI: velocidade sem cara de template

Biblioteca de componente não faz site "parecer caro": faz site parecer **com os outros que usam a mesma biblioteca**, a menos que você personalize de verdade. O valor real é outro — velocidade, acessibilidade já resolvida e consistência de comportamento. Referências comuns no ecossistema React:

- **shadcn/ui** (ui.shadcn.com) — componentes acessíveis no modelo copia-e-personaliza: o código entra no seu projeto e vira seu. É a base mais saudável porque não cria dependência fechada.
- **Magic UI** (magicui.design) — componentes e efeitos animados voltados a landing: brilho, marquee, texto animado. Poderoso e perigoso na mesma medida: efeito reconhecível denuncia a origem.
- **Animate UI** (animate-ui.com) — camada de animação sobre o shadcn, trocando o import. Herda a base e adiciona movimento; o risco é animar tudo porque pode.
- **Aceternity UI** (ui.aceternity.com) — 200+ componentes, blocos e templates copia-e-cola de alto impacto visual. Bloco pronto de hero é o caminho mais curto para a página igual à de todo mundo.
- **HeroUI** (heroui.com) — biblioteca open source para React e React Native, sistema mais fechado e opinativo; consistência alta, personalização dentro das regras dela.

### Quando ajuda, quando atrapalha

Ajuda quando: o projeto já é React, o prazo é curto, os componentes são de comportamento (modal, acordeão, formulário, navegação acessível) e a direção visual já está decidida — a biblioteca executa, não decide. Atrapalha quando: a página é HTML simples de entrega rápida (biblioteca React é peso morto), o bloco pronto dita o layout, ou o efeito animado vira o argumento da página no lugar da oferta.

### Personalizar de verdade

Componente colado sem tocar nos tokens é template com seu logo por cima. O mínimo para a página ter cara própria:

1. **Tokens da marca primeiro** — cor, fonte, raio de borda, sombra e espaçamento declarados como variáveis e aplicados à biblioteca inteira, não componente a componente.
2. **Tipografia é identidade** — trocar a fonte display e a escala de títulos muda mais a percepção que qualquer efeito.
3. **Raio e sombra com intenção** — canto reto e sombra dura comunicam uma marca; canto redondo e sombra difusa, outra. Escolha um sistema e trave.
4. **Motion com parcimônia** — um momento animado bem colocado (entrada do hero, hover do CTA) vale mais que a página inteira se mexendo. Respeite `prefers-reduced-motion` sempre.
5. **Remova o reconhecível** — efeito que você já viu em dez landings sai ou muda até não ser mais a assinatura da biblioteca.

Depois de personalizar, rode o verificador anti-template (Hallmark/`sloplint`, quando disponível): biblioteca não isenta a página de reflexo de template — gradiente, card igual e eyebrow continuam reprovando. E mantenha os tokens sincronizados com o arquivo de design: componente no código e componente no Figma com os mesmos nomes e valores evitam divergência (ver `design-figma-ia`).

### Custo, performance, manutenção e licença

- **Performance** — cada biblioteca e efeito entra no peso da página. Landing de negócio local vive de celular e rede móvel: meça o carregamento com os componentes reais, não com a página vazia.
- **Manutenção** — copia-e-personaliza (shadcn) significa código seu para manter; biblioteca fechada significa atualização e quebra na mão de terceiro. Escolha sabendo quem paga a conta depois.
- **Licença** — confira a licença de cada biblioteca e de cada bloco/template antes de uso comercial em cliente: "open source" e "grátis para baixar" nem sempre cobrem revenda, template de cliente ou remoção de crédito. Registre a licença no projeto, como qualquer fonte ou imagem.

## Armadilhas

- **Tema bonito, marca errada**: aplicar tema pronto por cima de marca real apaga a identidade. Marca real é a direção; tema é repertório.
- **Mobile como adaptação**: a maioria do tráfego local é celular. Desenhe mobile primeiro, desktop depois.
- **Página longa por insegurança**: cada seção extra sem função dilui o CTA.
- **Formulário que finge enviar**: se não há backend, o botão leva ao WhatsApp. Nunca simule envio.
- **Bloco pronto ditando a página**: hero copiado da biblioteca com texto trocado é a cara de template mais rápida de produzir — e de reconhecer.

## Exemplos de pedido

- "Landing da Presença Rápida no padrão Able, CTA pro WhatsApp."
- "Página para uma clínica de estética vender avaliação gratuita, marca dela é branco e verde-menta."
- "Redesign dessa página que está com cara de IA, mantendo o conteúdo."

## Limites honestos

- Landing não resolve oferta fraca nem tráfego zero. Ela converte a visita que chega; aquisição é outra frente (Google, Instagram, indicação).
- Verificador automático barra erro técnico e reflexo de template; julgamento de design continua humano.
