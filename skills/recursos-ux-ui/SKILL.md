---
name: recursos-ux-ui
description: Usa três recursos de UX/UI com critério — Ultramock para mockup animado de tela em apresentação, skills.sh como diretório de skills de agente a auditar antes de instalar, e Pixelarticons como linguagem de ícone pixel art com licença e legibilidade conferidas. Use quando o usuário pedir mockup animado de site/app, apresentação de identidade ou landing, skill nova para agente, ou ícone com estilo retrô/pixel.
---

# Recursos UX/UI

Três recursos, três papéis diferentes: **apresentar** (mockup), **descobrir ferramenta** (diretório de skills) e **desenhar linguagem** (ícone). O erro comum é tratar os três como "site grátis de designer" e esquecer que cada um tem custo, licença e limite próprios. Preços e licenças abaixo conferidos em dezembro de 2026; reconfira antes de prometer a cliente, porque plano muda sem aviso.

## 1. Ultramock — mockup animado de tela

Editor no navegador que coloca a tela do site, app ou SaaS dentro de dispositivo 3D, com câmera, luz e animação em linha do tempo, exportando imagem e vídeo curto. Serve para apresentar o que já existe: landing pronta, identidade aplicada em tela, lançamento de produto.

**Custo e licença (conferidos em dez/2026):**

- **Grátis**: editor completo e dispositivos liberados, mas exportação limitada (5 imagens/semana sem conta; 1 vídeo/semana de até 30s com conta gratuita), **com marca d'água**, e os termos restringem a saída gratuita a uso pessoal, não comercial, avaliação ou educacional.
- **Pro**: US$ 20/mês ou US$ 120/ano. Exportação ilimitada sem marca d'água, cenas premium, e é o plano que libera **uso comercial** — marketing, site, aplicativo e trabalho de cliente. O que foi gerado durante a assinatura continua licenciado depois do cancelamento.
- **Créditos avulsos**: pacotes a partir de US$ 8 exportam sem marca d'água em qualidade Pro, mas a permissão comercial dos créditos isolados não estava explícita nos termos na conferência. **Confirmar antes de usar em cliente** — não assuma que crédito equivale a licença comercial.

**Quando usar:**

- Apresentação de identidade ou site em que a tela precisa parecer produto real, não print chapado.
- Vídeo curto de lançamento, reel de portfólio, hero de case.
- Proposta comercial em que o cliente precisa enxergar a landing "no aparelho".

**Regras de uso:**

- Mockup apresenta, não inventa. A tela dentro do aparelho é a tela real do projeto; não prometa função, preço ou resultado que o produto não tem só porque o mockup ficou bonito.
- Saída gratuita com marca d'água é rascunho interno e teste de enquadramento, nunca peça entregue. Para cliente, plano pago ativo na data da geração — e registre no projeto em que plano a peça foi gerada.
- Você continua dono do conteúdo que coloca dentro do mockup e precisa ter direito sobre ele; a licença do Ultramock cobre o visual gerado, não a tela de terceiro que você colou dentro.
- Não revenda a saída como stock ou template, e não use os modelos 3D fora do serviço — os termos vedam nos dois casos.
- Confira o formato de saída antes de prometer: no grátis, vídeo é 720p; resolução alta e transparência são do Pro.

## 2. skills.sh — diretório de skills para agentes

Catálogo aberto que indexa skills (pastas com `SKILL.md`) de repositórios públicos do GitHub, para Claude Code, Codex, Cursor, Antigravity e outros agentes que leem o formato. Instalação típica pela CLI aberta: `npx skills add <dono/repo>`, com opção de escolher skill e agente. O catálogo em si é gratuito; cada skill tem autor, licença e qualidade próprios.

**O diretório descobre, não aprova.** Ranking por instalação mede popularidade, não segurança nem qualidade. Auditoria automática do site ajuda como triagem, mas não substitui leitura.

**Regra da casa — auditar antes de instalar qualquer skill de terceiro:**

1. Abra o repositório de origem e leia o `SKILL.md` inteiro, não só a descrição do catálogo.
2. Liste tudo que vem junto: scripts, comandos que a skill manda rodar, acesso a rede, leitura de arquivos fora do projeto, pedido de chave ou credencial.
3. Confira a licença do repositório e quem é o autor; skill sem licença clara não entra em trabalho de cliente.
4. Teste em projeto descartável, sem material confidencial, antes de usar em entrega real.
5. Se a skill resolve algo que o repositório próprio já cobre, prefira a própria: menos dependência, critério conhecido. Skill de terceiro entra quando traz capacidade nova de verdade — e, se o método for bom, vira skill original adaptada, não cópia instalada para sempre.

Nunca instale skill de terceiro em máquina com código ou arquivo de cliente sem essa leitura. Skill é instrução executável na prática: quem escreve a skill escreve o comportamento do agente.

## 3. Pixelarticons — ícone pixel art como linguagem

Pacote de ícones desenhados em grade pixelada estrita (24×24), em SVG, com quatro estilos (Base, Sharp, Glyph, Solid). Não é "ícone genérico grátis": é uma linguagem visual retrô, de jogo e terminal, que só funciona quando a marca pede esse clima.

**Custo e licença (conferidos em dez/2026):**

- **Grátis**: 1.036 ícones do estilo Base, licença **MIT** — uso pessoal e comercial liberado, sem atribuição obrigatória. Instalável via npm (`pixelarticons`).
- **Pro**: a partir de € 99, pagamento único, sem assinatura. Libera o conjunto completo (5.708 ícones nos quatro estilos na conferência), atualizações vitalícias e licença comercial ilimitada, incluindo trabalho de cliente. Não permite revender nem redistribuir os arquivos dos ícones.

**Quando usar:**

- Marca com território retrô, game, tech nostálgico ou humor controlado, em que o pixel é decisão de identidade, não enfeite.
- Interface, landing ou conteúdo social em que o ícone pixelado vira assinatura reconhecível.

**Regras de uso:**

- Ícone é linguagem, não tempero. Se o restante da identidade é corporativo e limpo, ícone pixelado entra como ruído. Decida no sistema visual, não peça a peça.
- **Teste de legibilidade em tamanho real**: pixel art em 24×24 perde leitura rápido em tamanho pequeno ou escalado fora de múltiplos limpos da grade. Confira no tamanho final de uso (16, 20, 24, 32px), em tela de verdade, e com o rótulo que acompanha — ícone que precisa de legenda para ser entendido não está comunicando.
- Não misture com outro pacote de ícones na mesma interface. Dois sistemas de ícone brigando entregam o atalho.
- Confira se o ícone específico que você quer está no conjunto gratuito MIT ou só no Pro antes de desenhar a tela inteira em volta dele. Descobrir na entrega que o ícone-chave é pago é retrabalho evitável.
- Registre a procedência no projeto: pacote, estilo, licença e data. Em trabalho de cliente, esse registro é a defesa.

## Fluxo combinado

1. **Identidade e tela primeiro**: o sistema visual nasce do posicionamento (ver `identidade-visual-estrategica`); ícone pixelado só entra se o território da marca pedir.
2. **Landing ou interface pronta** (ver `landing-pages`), com ícone testado em tamanho real.
3. **Apresentação com mockup animado** a partir da tela real, em plano que cubra o uso que será feito da peça.
4. **Skill nova só com auditoria**: skills.sh para descobrir, leitura integral para decidir, repositório próprio como destino do método que vale guardar. Para prateleira maior de referências, ver `referencias-de-design`.

## Armadilhas

- **"Grátis" com marca d'água em peça de cliente**: além de feio, a saída gratuita do Ultramock é não comercial por termo de uso.
- **Crédito avulso presumido como licença**: exportar limpo não é o mesmo que ter direito comercial confirmado.
- **Skill popular instalada sem leitura**: instalação alta não audita script nem intenção.
- **Pixel como enfeite**: ícone retrô em marca que não é retrô vira fantasia, e fantasia cansa em três meses.
- **Ícone ilegível no tamanho real**: bonito ampliado na apresentação, borrão no celular do cliente.

## Instalação no Antigravity (Google)

Esta skill é um `SKILL.md` portátil, no formato aberto que o Antigravity lê. Caminhos conferidos na documentação e guias do Antigravity em dez/2026 — confirme na sua versão, porque a ferramenta ainda muda de caminho entre versões:

- **Num projeto só**: copie a pasta para `<projeto>/.agents/skills/recursos-ux-ui/`, com o `SKILL.md` direto dentro dela. Versões mais antigas também aceitam `.agent/skills/` (singular) por compatibilidade.
- **Em todos os projetos (app/IDE)**: copie para `~/.gemini/config/skills/recursos-ux-ui/`.
- **Na CLI (`agy`)**: ela também lê `~/.gemini/antigravity-cli/skills/` e `~/.gemini/skills/`.

```bash
# projeto
mkdir -p .agents/skills && cp -r recursos-ux-ui .agents/skills/
# global (app/IDE)
mkdir -p ~/.gemini/config/skills && cp -r recursos-ux-ui ~/.gemini/config/skills/
```

Depois abra uma conversa nova (ou rode `/skills reload` na CLI) e chame pelo nome, `/recursos-ux-ui`, ou descreva a tarefa — a `description` do frontmatter dispara a skill. Se não aparecer, confira se a pasta não ficou aninhada duas vezes (`.agents/skills/recursos-ux-ui/recursos-ux-ui/SKILL.md` não carrega).

## Limites honestos

- Preços, limites e licenças acima são os conferidos em dezembro de 2026 nas páginas oficiais; plano e termo mudam, e a conferência vale para a data da entrega, não para sempre.
- Ultramock apresenta tela existente; não substitui protótipo navegável nem teste de usabilidade.
- skills.sh indexa o que existe no GitHub; presença no catálogo não é selo de qualidade, segurança ou licença.
- Pixelarticons resolve linguagem retrô; não resolve sistema de ícones de produto sério, que pede desenho próprio ou pacote neutro licenciado.
