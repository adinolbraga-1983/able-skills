---
name: agente-de-codigo-gratis
description: Monta agente de código no terminal sem mensalidade pelas duas rotas custo zero — OpenCode + Nemotron 3 Ultra da NVIDIA via chave gratuita, ou Freebuff financiado por anúncios — e computação gratuita na nuvem (Kaggle Notebooks, Colab) para rodar modelo aberto pesado em teste, com cotas, limites e privacidade declarados. Use quando o usuário quiser programar com IA de graça, alternativa ao Claude Code/Codex, GPU/TPU gratuita, ou automatizar tarefa repetitiva de código sem pagar assinatura.
---

# Agente de Código Grátis

Fluxo estilo Claude Code com custo zero: **OpenCode** (agente open-source de terminal) como corpo e **Nemotron 3 Ultra** (modelo aberto da NVIDIA, 550B de parâmetros, contexto de até 1 milhão de tokens, português brasileiro suportado) como cérebro, via chave gratuita da NVIDIA. Sem GPU própria: o modelo roda hospedado na API da NVIDIA.

## Quando usar

- Tarefa de código repetitiva ou bruta: script, landing, automação, refatoração mecânica, protótipo.
- Aprender fluxo de agente sem assinar plano pago.
- Segundo agente para volume, reservando o modelo de fronteira para julgamento fino.

Não use para: código confidencial de cliente, segredo, senha ou dado pessoal — nas duas rotas o que você envia sai da sua máquina (API de avaliação numa, nuvem de terceiros com anúncios na outra). Também não substitui modelo de fronteira em arquitetura complexa ou design de interface refinado.

## Instalação (macOS/Linux)

1. **Instale o OpenCode** seguindo a documentação oficial em opencode.ai (comando de instalação de uma linha no terminal). Confira o comando vigente na documentação, não em reel ou blog antigo — o endereço já mudou entre versões.
2. **Crie a chave gratuita da NVIDIA**: conta gratuita em build.nvidia.com, página do modelo Nemotron 3 Ultra, opção de gerar API key. A chave começa com `nvapi-`. Guarde como segredo: nunca cole em repositório, print ou chat público.
3. **Conecte**: dentro da pasta do projeto, rode `opencode`, digite `/connect`, escolha NVIDIA e cole a chave. Depois `/models` e selecione o Nemotron 3 Ultra.
4. **Teste pequeno primeiro**: peça uma tarefa descartável (criar uma página simples, renomear arquivos) e confira o resultado antes de confiar tarefa real.

Alternativa sem conta NVIDIA: agregadores com endpoint gratuito do mesmo modelo existem, mas some uma camada de terceiro entre você e o modelo — prefira a fonte oficial.

## As duas rotas custo zero

"Grátis" sempre tem quem pague. Numa rota, quem paga é a NVIDIA, com uma API de avaliação para divulgar o modelo. Na outra, quem paga é o anunciante — e o produto é a sua atenção. Escolha sabendo disso.

### Rota 1 — OpenCode + Nemotron (chave gratuita)

A descrita acima: você cria conta na NVIDIA, gera a chave e conecta no OpenCode. Modelo único, forte e previsível; limite é o da API de avaliação. Você controla a chave e sabe exatamente para onde o código vai: um fornecedor só, com termos publicados.

### Rota 2 — Freebuff (anúncios na interface)

O **Freebuff**, do time do Codebuff (código aberto, licença Apache-2.0), é um agente de terminal/desktop financiado por anúncios de texto exibidos na interface. Sem assinatura, sem chave de API, sem cartão: instala com `npm install -g freebuff` e usa. O limite é uma cota diária de **100 Freebucks**, que renova à meia-noite do horário do Pacífico e não acumula — acabou, só amanhã.

O que ele roda são modelos abertos na nuvem (famílias como DeepSeek, Kimi, MiniMax, GLM e MiMo). **Não é Claude**, apesar de o marketing se vender como "alternativa ao Claude Code": alternativa de formato, não de cérebro. Em compensação, ele lê os arquivos de instrução que você já tem — `AGENTS.md`/`CLAUDE.md`, skills em `.agents/skills` ou `.claude/skills` e MCP em `.agents/mcp.json` — então entra num projeto configurado sem retrabalho. Atenção: o acesso a modelos varia por país; fora da lista atendida, o funcionamento é limitado, então confira a disponibilidade antes de contar com ele.

### Quando cada rota serve

| Critério | OpenCode + Nemotron | Freebuff |
|---|---|---|
| Atrito para começar | Conta + chave na NVIDIA | Instalar e usar, sem conta de API |
| Modelo | Um só, conhecido e estável | Vários abertos, variam por país e disponibilidade |
| Limite | Cota da API de avaliação da NVIDIA | 100 Freebucks/dia, renova à meia-noite do Pacífico, não acumula |
| Quem paga a conta | NVIDIA (divulgação do modelo) | Anunciantes (sua atenção na interface) |
| Privacidade | Um fornecedor, termos de avaliação | Vários modelos + camada de anúncios (ver regra abaixo) |
| Melhor para | Fluxo recorrente e previsível, tarefa longa | Teste rápido, tarefa avulsa, experimentar modelos diferentes |

### Regra de privacidade reforçada na rota com anúncios

Na rota Freebuff, o cuidado dobra. Alguns dos modelos servidos **retêm prompts ou podem usar dados para treino**, conforme os termos de cada um, e mensagens e traces da sessão **podem alimentar a segmentação dos anúncios**. Ou seja: além do código sair da sua máquina para a nuvem de terceiros, ele pode virar insumo de publicidade.

Regra dura: **nunca código confidencial de cliente, segredo, credencial ou dado pessoal no Freebuff** — nem em comentário, nem em nome de arquivo, nem em variável de ambiente que o agente possa ler. Use-o para projeto próprio, código aberto, protótipo descartável e aprendizado. Se a tarefa encosta em cliente, a rota é a 1 (com os limites dela) ou modelo pago com política clara — e, para dado sensível de verdade, nenhuma nuvem gratuita.

## Computação gratuita na nuvem: Kaggle e Colab

Agente de terminal resolve código; não resolve **máquina**. Quando o gargalo é rodar modelo aberto pesado, treinar, gerar lote de imagem ou testar o que o Mac não aguenta, a rota custo zero é notebook na nuvem com GPU/TPU emprestada. Quem paga é o Google, para manter a comunidade e o funil para a nuvem paga. O preço é cota, fila, sessão que morre e dado fora da sua máquina.

### Kaggle Notebooks (verificado dez/2026)

Os números do reel conferem, com contexto:

| Recurso | O que entrega de graça |
|---|---|
| CPU | 4 núcleos, 30 GB de RAM, sessão de até 12 h |
| GPU | 2× NVIDIA T4 (16 GB cada), 29 GB de RAM, sessão de até 12 h, cota de ~30 h/semana (às vezes mais, conforme demanda) |
| TPU | TPU de 8 núcleos, sessão de até 9 h, cota de até 20 h/semana; a VM documentada chega a 330 GB de RAM |
| Disco salvo | 20 GB em `/kaggle/working`; fora dali é rascunho e some no fim da sessão |
| Ociosidade | Sessão interativa morre após ~20 min sem editar/rodar; sessão aberta consome cota |

- **"Projeto rodando sozinho"** é o *Save & Run All*: o notebook roda inteiro como sessão própria, sem você olhando, dentro do teto de 12 h (9 h na TPU). Dá para agendar reexecução. Não é servidor 24/7: acabou a cota ou a sessão, acabou.
- Disponibilidade não é garantida: em horário de pico pode haver fila. Cota e hardware mudam sem aviso; confira o que sua conta mostra em Settings → Accelerator antes de planejar.
- Notebook e dataset nascem privados, mas a conta é pessoal e o conteúdo fica nos servidores do Google/Kaggle. Notebook tornado público vira open source (Apache 2.0) — confira a visibilidade antes de subir qualquer coisa.
- **Termos de uso (o limite que o reel não conta): uso pessoal, interno e não comercial, não em nome de terceiro.** Ou seja: estudo, teste e projeto próprio, sim; produção de cliente rodando no Kaggle, não. Dado confidencial de cliente, nunca.

### Google Colab gratuito (verificado dez/2026)

- GPU típica: 1× NVIDIA T4 (16 GB) **quando há disponibilidade** — o Google não garante hardware nem publica a cota gratuita; limite é dinâmico e uso pesado bloqueia GPU por um dia ou mais.
- Sessão de até ~12 h, ociosidade derruba bem antes (~90 min relatados), ~12–13 GB de RAM. Disco da sessão é apagado no fim: salve no Drive.
- Vantagem: integração com Google Drive e familiaridade. Desvantagem: imprevisibilidade — planejar entrega em cima de cota não publicada é aposta.
- Recurso de IA do Colab coleta prompts/código de quem usa; trate como qualquer nuvem gratuita: nada confidencial.

### Para que serve no fluxo de quem cria

- **Testar modelo aberto pesado** que não cabe no Mac (LLM quantizado maior, modelo de imagem/vídeo aberto) antes de decidir pagar API ou hardware.
- **Lote descartável**: gerar variações, processar dataset público, treino curto de LoRA de estudo, benchmark.
- **Aprender**: notebook de referência rodando sem instalar nada.
- Não serve para: produção de cliente (termos do Kaggle vedam uso comercial; Colab gratuito não garante disponibilidade), serviço contínuo/API para terceiros, dado pessoal ou confidencial, prazo fechado com cliente.

Regra prática: Kaggle quando quer cota publicada e sessão longa previsível; Colab quando quer rapidez e Drive. Nos dois, checkpoint salvo fora da sessão (Drive ou download) a cada etapa importante — sessão gratuita morre sem pedir licença.

## Como trabalhar com o agente

- Um objetivo por sessão, com critério de pronto verificável ("rode e mostre a saída", "a página abre sem erro no console").
- Leia o que ele propõe antes de aprovar escrita em arquivo importante; agente gratuito erra com a mesma confiança do pago.
- Projeto em git desde o início: commit antes da tarefa, diff depois. Reverter é o plano B de qualquer agente.
- Contexto gigante não é memória infinita: aponte os arquivos certos em vez de despejar o projeto inteiro.

## Limites honestos

- **API de avaliação**: tem limite de requisições e a NVIDIA pode mudar termos, cota ou disponibilidade sem aviso. Não construa processo crítico de cliente em cima dela.
- **Privacidade**: prompts e código vão para os servidores da NVIDIA sob os termos do serviço de avaliação. Nada de cliente confidencial.
- **Qualidade**: modelo aberto forte, mas abaixo do Claude de fronteira em julgamento de design, código sutil e seguir instrução longa. Para tarefa fina, use o pago; para volume, o gratuito.
- **Rodar local não é opção doméstica**: o modelo completo pede cluster de GPUs (várias H100/B200). "Open-source" aqui significa pesos abertos, não rodar no seu Mac.

## E o programa Claude for Open Source?

Existe e é oficial: 6 meses do plano topo da Anthropic para mantenedores open-source. Mas a barra é alta — coisas como 500 repositórios dependentes, 200 mil downloads mensais de pacotes, 100 PRs aprovados em projetos alheios no ano ou 20 contribuidores externos, além de conta GitHub com 2+ anos e atividade recente. Ter um repositório público não basta. Caminho realista: publicar skills e ferramentas úteis, manter atividade e crescer até a barra — enquanto isso, este fluxo gratuito cobre o dia a dia.

## Armadilhas

- **Chave vazada**: chave em repositório público é revogada e pode gerar abuso na sua conta. Use variável de ambiente ou o cofre do próprio OpenCode.
- **Instalador de terceiro**: só rode comando de instalação da documentação oficial do OpenCode e da NVIDIA. Guia de reel com `curl` de domínio desconhecido é vetor clássico de malware.
- **Agregador "grátis" anônimo**: serviço novo prometendo modelo de fronteira a fração do preço, sem empresa identificada, é risco de privacidade e de crédito sumindo. Fonte oficial ou nada.
- **Aprovar sem ler**: o agente executa comando no seu terminal. Comando destrutivo (`rm`, sobrescrever config) pede leitura humana sempre.
- **"100% grátis, sem créditos"**: no Freebuff há sim uma cota (100 Freebucks/dia) e há um pagador (o anunciante). Desconfie de qualquer "grátis" que não diga quem paga nem qual é o limite — e trate o marketing "alternativa ao Claude" como formato, não como equivalência de qualidade.

## Exemplos de pedido

- "Instala o OpenCode com Nemotron pra mim e testa numa pasta descartável."
- "Usa o agente gratuito para gerar as variações dessa landing e me mostra o diff."
- "Isso aqui é tarefa pro gratuito ou pro Claude pago? Justifica pelo risco e pela qualidade."
- "Testa o Freebuff nesse protótipo descartável e me diz se a cota diária aguenta meu ritmo."
- "Esse projeto pode ir pro agente com anúncios ou tem código de cliente no meio?"
- "Isso cabe numa sessão gratuita do Kaggle ou preciso pagar GPU? Calcula pela cota."
- "Monta o notebook de teste desse modelo aberto no Kaggle, com checkpoint salvo."

## Critério de escolha rápido

| Situação | Agente |
|---|---|
| Volume, repetição, protótipo, aprendizado | OpenCode + Nemotron (grátis) |
| Teste rápido, tarefa avulsa, projeto próprio ou aberto | Freebuff (grátis, com anúncios) |
| Arquitetura, design fino, código de cliente sensível | Modelo de fronteira pago |
| Dado confidencial ou segredo | Nenhuma rota gratuita — local, manual ou pago com política clara |
| Rodar/testar modelo aberto pesado, estudo, lote descartável | Kaggle Notebooks (cota publicada) ou Colab gratuito |
| Produção de cliente ou serviço contínuo | Nenhuma nuvem gratuita — termos e disponibilidade não sustentam |

## Harness² — agente que melhora o próprio harness (2026-12-17)
Framework open source do Google Research (github.com/google-research/harness2, Apache 2.0, não é produto oficial suportado). Otimiza o sistema ao redor do modelo — prompt, guardrails, memória, skills, ferramentas, subagentes, scripts, plugins — sem mexer nos pesos. Loop Propose–Probe–Compose: propõe edições, testa em contextos isolados, compõe o que melhorou; lições persistem para tarefas futuras. Requer Linux, Python 3.12 e uv; executores OpenCode e Codex; editor padrão Claude. Custo real: cada rodada multiplica chamadas de API — "grátis" é o código, não a inferência. Testar em tarefa repetitiva e mensurável antes de adotar; nunca em material confidencial sem revisar o que é gravado na memória de lições.
