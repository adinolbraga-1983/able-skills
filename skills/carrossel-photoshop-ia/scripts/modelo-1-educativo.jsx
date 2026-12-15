// ============================================================
// MODELO 1 — Carrossel educativo / dicas
// Carrossel IA no Photoshop — Able Branding
//
// COMO USAR:
// 1. Edite apenas o bloco CONFIG abaixo (textos, cores, fontes).
// 2. No Photoshop: Arquivo > Scripts > Procurar... e escolha este arquivo.
// 3. Um documento 1080x1350 (4:5) e criado para cada card,
//    com camadas nomeadas e textos editaveis.
//
// FONTES: use o nome PostScript da fonte (ex.: Arial-BoldMT).
// Se a fonte nao existir no seu computador, o Photoshop usa a padrao.
// IMAGEM: preencha "imagem" com o caminho completo do arquivo
// e "usarImagem": true. Vazio = camada placeholder.
// EXPORTAR: preencha "pastaExportacao" para salvar JPGs automaticamente.
// ============================================================

var CONFIG = {
    "largura": 1080,
    "altura": 1350,
    "margem": 84,
    "fontes": {
        "titulo": "Arial-BoldMT",
        "texto": "ArialMT",
        "rotulo": "Arial-BoldMT"
    },
    "pastaExportacao": "",
    "nomeProjeto": "carrossel-educativo",
    "marca": "SUA MARCA",
    "arroba": "@suamarca",
    "cores": {
        "fundo": "#1D1D1B",
        "destaque": "#E0FF00",
        "texto": "#FFFFFF",
        "textoSuave": "#D9D9D9",
        "textoSobreDestaque": "#1D1D1B",
        "cartao": "#2A2A28"
    },
    "cards": [
        {
            "tipo": "capa",
            "rotulo": "Dicas praticas",
            "titulo": "5 erros que travam o seu Instagram",
            "texto": "O terceiro e o mais comum — e o mais facil de corrigir. Arrasta para o lado.",
            "usarImagem": false,
            "imagem": ""
        },
        {
            "tipo": "conteudo",
            "rotulo": "Erro 01",
            "titulo": "Postar sem objetivo",
            "texto": "Cada post precisa de um trabalho: atrair, ensinar, provar ou vender.",
            "itens": [
                "Defina o objetivo antes da arte",
                "Um post, uma mensagem"
            ]
        },
        {
            "tipo": "conteudo",
            "rotulo": "Erro 02",
            "titulo": "Capa que nao promete nada",
            "texto": "A primeira tela decide se a pessoa arrasta ou passa direto.",
            "itens": [
                "Promessa clara em ate 7 palavras",
                "Beneficio antes do assunto"
            ]
        },
        {
            "tipo": "conteudo",
            "rotulo": "Erro 03",
            "titulo": "Texto pequeno demais",
            "texto": "Se precisa dar zoom para ler, a pessoa desiste no meio do caminho.",
            "itens": [
                "Titulo grande e direto",
                "Pouco texto por tela"
            ]
        },
        {
            "tipo": "conteudo",
            "rotulo": "Erro 04",
            "titulo": "Nenhuma prova do que voce faz",
            "texto": "Quem chega no perfil precisa ver resultado, nao so promessa.",
            "itens": [
                "Mostre bastidores e entregas",
                "Use depoimentos reais"
            ]
        },
        {
            "tipo": "cta",
            "rotulo": "Para fechar",
            "titulo": "Salva este post e revisa o seu perfil hoje",
            "texto": "Comenta PERFIL que eu te mando o checklist completo.",
            "botao": "Comentar PERFIL"
        }
    ]
};

// ============================================================
// MOTOR DO GERADOR — nao precisa editar daqui para baixo.
// Compativel com ExtendScript (Photoshop). Sintaxe ES3.
// ============================================================

function hexParaCor(hex) {
    var limpo = String(hex).replace("#", "");
    var cor = new SolidColor();
    cor.rgb.red = parseInt(limpo.substring(0, 2), 16);
    cor.rgb.green = parseInt(limpo.substring(2, 4), 16);
    cor.rgb.blue = parseInt(limpo.substring(4, 6), 16);
    return cor;
}

function criarGrupo(doc, nome) {
    var grupo = doc.layerSets.add();
    grupo.name = nome;
    return grupo;
}

function camadaForma(doc, grupo, nome, x, y, largura, altura, corHex, forma) {
    var camada = doc.artLayers.add();
    camada.name = nome;
    if (grupo) { camada.move(grupo, ElementPlacement.INSIDE); }
    if (forma === "circulo") {
        doc.selection.selectEllipse([x, y, x + largura, y + altura]);
    } else {
        doc.selection.select([[x, y], [x + largura, y], [x + largura, y + altura], [x, y + altura]]);
    }
    doc.selection.fill(hexParaCor(corHex));
    doc.selection.deselect();
    return camada;
}

function camadaTexto(doc, grupo, nome, conteudo, x, y, largura, altura, fonte, tamanho, corHex, alinhamento, entrelinha) {
    var camada = doc.artLayers.add();
    camada.name = nome;
    camada.kind = LayerKind.TEXT;
    if (grupo) { camada.move(grupo, ElementPlacement.INSIDE); }
    var texto = camada.textItem;
    texto.kind = TextType.PARAGRAPHTEXT;
    texto.contents = String(conteudo);
    texto.position = [x, y];
    texto.width = largura;
    texto.height = altura;
    try { texto.font = fonte; } catch (e) { /* fonte ausente: Photoshop usa a padrao */ }
    texto.size = tamanho;
    texto.color = hexParaCor(corHex);
    if (entrelinha) { texto.leading = entrelinha; }
    if (alinhamento === "centro") { texto.justification = Justification.CENTER; }
    else if (alinhamento === "direita") { texto.justification = Justification.RIGHT; }
    else { texto.justification = Justification.LEFT; }
    return camada;
}

function camadaImagem(doc, grupo, nome, caminho, x, y, largura, altura, corPlaceholder, corTexto) {
    var base = camadaForma(doc, grupo, nome + " (mascara)", x, y, largura, altura, corPlaceholder, "retangulo");
    if (!caminho) {
        camadaTexto(doc, grupo, nome + " (aviso)", "SUA IMAGEM AQUI\nTroque esta camada pela sua foto", x + 30, y + (altura / 2) - 60, largura - 60, 140, CONFIG.fontes.rotulo, 34, corTexto, "centro", 44);
        return base;
    }
    var arquivo = new File(caminho);
    if (!arquivo.exists) {
        camadaTexto(doc, grupo, nome + " (aviso)", "IMAGEM NAO ENCONTRADA\nConfira o caminho no CONFIG", x + 30, y + (altura / 2) - 60, largura - 60, 140, CONFIG.fontes.rotulo, 34, corTexto, "centro", 44);
        return base;
    }
    var docImagem = app.open(arquivo);
    var camada = docImagem.activeLayer.duplicate(doc, ElementPlacement.PLACEATBEGINNING);
    docImagem.close(SaveOptions.DONOTSAVECHANGES);
    camada.name = nome;
    if (grupo) { camada.move(grupo, ElementPlacement.INSIDE); }
    var limites = camada.bounds;
    var larguraAtual = limites[2].value - limites[0].value;
    var alturaAtual = limites[3].value - limites[1].value;
    var escala = Math.max(largura / larguraAtual, altura / alturaAtual) * 100;
    camada.resize(escala, escala, AnchorPosition.TOPLEFT);
    limites = camada.bounds;
    var novaLargura = limites[2].value - limites[0].value;
    var novaAltura = limites[3].value - limites[1].value;
    camada.translate(x + ((largura - novaLargura) / 2) - limites[0].value, y + ((altura - novaAltura) / 2) - limites[1].value);
    camada.grouped = true;
    return camada;
}

function doisDigitos(numero) {
    return (numero < 10 ? "0" : "") + numero;
}

function cabecalho(doc, cfg, card, indice, total) {
    var grupo = criarGrupo(doc, "Cabecalho");
    var margem = cfg.margem;
    if (card.rotulo) {
        var larguraRotulo = 34 + (String(card.rotulo).length * 19);
        camadaForma(doc, grupo, "Fundo do rotulo", margem, margem, larguraRotulo, 54, cfg.cores.destaque, "retangulo");
        camadaTexto(doc, grupo, "Rotulo", String(card.rotulo).toUpperCase(), margem + 18, margem + 8, larguraRotulo - 30, 44, cfg.fontes.rotulo, 28, cfg.cores.textoSobreDestaque, "esquerda", 34);
    }
    camadaTexto(doc, grupo, "Paginacao", doisDigitos(indice + 1) + " / " + doisDigitos(total), cfg.largura - margem - 180, margem + 4, 180, 44, cfg.fontes.rotulo, 28, cfg.cores.textoSuave, "direita", 34);
}

function rodape(doc, cfg) {
    var grupo = criarGrupo(doc, "Rodape");
    var margem = cfg.margem;
    camadaForma(doc, grupo, "Linha do rodape", margem, cfg.altura - margem - 64, 72, 8, cfg.cores.destaque, "retangulo");
    camadaTexto(doc, grupo, "Marca", cfg.marca, margem, cfg.altura - margem - 42, 520, 44, cfg.fontes.rotulo, 30, cfg.cores.texto, "esquerda", 38);
    camadaTexto(doc, grupo, "Arroba", cfg.arroba, cfg.largura - margem - 420, cfg.altura - margem - 42, 420, 44, cfg.fontes.texto, 28, cfg.cores.textoSuave, "direita", 38);
}

function montarCapa(doc, cfg, card, indice, total) {
    var margem = cfg.margem;
    var larguraUtil = cfg.largura - (margem * 2);
    cabecalho(doc, cfg, card, indice, total);
    var grupo = criarGrupo(doc, "Conteudo");
    camadaForma(doc, grupo, "Barra de destaque", margem, 330, 120, 16, cfg.cores.destaque, "retangulo");
    camadaTexto(doc, grupo, "Titulo", card.titulo, margem, 385, larguraUtil, 520, cfg.fontes.titulo, 104, cfg.cores.texto, "esquerda", 112);
    if (card.texto) {
        camadaTexto(doc, grupo, "Subtitulo", card.texto, margem, 930, larguraUtil - 60, 200, cfg.fontes.texto, 40, cfg.cores.textoSuave, "esquerda", 54);
    }
    if (card.usarImagem) {
        camadaImagem(doc, grupo, "Imagem", card.imagem, margem, 860, larguraUtil, 300, cfg.cores.cartao, cfg.cores.textoSuave);
    }
    rodape(doc, cfg);
}

function montarConteudo(doc, cfg, card, indice, total) {
    var margem = cfg.margem;
    var larguraUtil = cfg.largura - (margem * 2);
    cabecalho(doc, cfg, card, indice, total);
    var grupo = criarGrupo(doc, "Conteudo");
    camadaTexto(doc, grupo, "Numero", doisDigitos(indice + 1), margem, 215, 300, 150, cfg.fontes.titulo, 120, cfg.cores.destaque, "esquerda", 130);
    camadaTexto(doc, grupo, "Titulo", card.titulo, margem, 385, larguraUtil, 280, cfg.fontes.titulo, 72, cfg.cores.texto, "esquerda", 82);
    var y = 690;
    if (card.texto) {
        camadaTexto(doc, grupo, "Texto", card.texto, margem, y, larguraUtil - 40, 260, cfg.fontes.texto, 40, cfg.cores.textoSuave, "esquerda", 56);
        y = y + 290;
    }
    if (card.itens && card.itens.length) {
        var i;
        for (i = 0; i < card.itens.length; i++) {
            camadaForma(doc, grupo, "Marcador " + (i + 1), margem, y + 14, 22, 22, cfg.cores.destaque, "circulo");
            camadaTexto(doc, grupo, "Item " + (i + 1), card.itens[i], margem + 52, y, larguraUtil - 60, 90, cfg.fontes.texto, 38, cfg.cores.texto, "esquerda", 48);
            y = y + 96;
        }
    }
    if (card.usarImagem) {
        camadaImagem(doc, grupo, "Imagem", card.imagem, margem, 860, larguraUtil, 300, cfg.cores.cartao, cfg.cores.textoSuave);
    }
    rodape(doc, cfg);
}

function montarCta(doc, cfg, card, indice, total) {
    var margem = cfg.margem;
    var larguraUtil = cfg.largura - (margem * 2);
    cabecalho(doc, cfg, card, indice, total);
    var grupo = criarGrupo(doc, "Conteudo");
    camadaForma(doc, grupo, "Circulo de destaque", (cfg.largura / 2) - 55, 300, 110, 110, cfg.cores.destaque, "circulo");
    camadaTexto(doc, grupo, "Titulo", card.titulo, margem, 470, larguraUtil, 360, cfg.fontes.titulo, 88, cfg.cores.texto, "centro", 98);
    if (card.texto) {
        camadaTexto(doc, grupo, "Texto", card.texto, margem + 40, 850, larguraUtil - 80, 160, cfg.fontes.texto, 40, cfg.cores.textoSuave, "centro", 56);
    }
    if (card.botao) {
        var larguraBotao = 120 + (String(card.botao).length * 24);
        var xBotao = (cfg.largura - larguraBotao) / 2;
        camadaForma(doc, grupo, "Botao", xBotao, 1040, larguraBotao, 92, cfg.cores.destaque, "retangulo");
        camadaTexto(doc, grupo, "Texto do botao", String(card.botao).toUpperCase(), xBotao + 20, 1062, larguraBotao - 40, 56, cfg.fontes.rotulo, 34, cfg.cores.textoSobreDestaque, "centro", 42);
    }
    rodape(doc, cfg);
}

function exportarJpg(doc, cfg, indice) {
    if (!cfg.pastaExportacao) { return null; }
    var pasta = new Folder(cfg.pastaExportacao);
    if (!pasta.exists) { pasta.create(); }
    var opcoes = new JPEGSaveOptions();
    opcoes.quality = 10;
    opcoes.embedColorProfile = true;
    var arquivo = new File(pasta.fsName + "/" + cfg.nomeProjeto + "-" + doisDigitos(indice + 1) + ".jpg");
    doc.saveAs(arquivo, opcoes, true, Extension.LOWERCASE);
    return arquivo.fsName;
}

function montarCard(cfg, card, indice, total) {
    var nome = cfg.nomeProjeto + " - card " + doisDigitos(indice + 1);
    var doc = app.documents.add(cfg.largura, cfg.altura, 72, nome, NewDocumentMode.RGB, DocumentFill.TRANSPARENT);
    var grupoFundo = criarGrupo(doc, "Fundo");
    camadaForma(doc, grupoFundo, "Fundo", 0, 0, cfg.largura, cfg.altura, cfg.cores.fundo, "retangulo");
    if (card.tipo === "capa") { montarCapa(doc, cfg, card, indice, total); }
    else if (card.tipo === "cta") { montarCta(doc, cfg, card, indice, total); }
    else { montarConteudo(doc, cfg, card, indice, total); }
    exportarJpg(doc, cfg, indice);
    return doc;
}

function executarGerador(cfg) {
    var documentos = [];
    var erros = [];
    var i;
    for (i = 0; i < cfg.cards.length; i++) {
        try {
            documentos.push(montarCard(cfg, cfg.cards[i], i, cfg.cards.length));
        } catch (e) {
            erros.push("Card " + (i + 1) + ": " + e.message);
        }
    }
    return { documentos: documentos, erros: erros };
}

function main() {
    var unidadeAnterior = app.preferences.rulerUnits;
    var dialogosAnteriores = app.displayDialogs;
    app.preferences.rulerUnits = Units.PIXELS;
    app.displayDialogs = DialogModes.NO;
    var resultado = executarGerador(CONFIG);
    app.preferences.rulerUnits = unidadeAnterior;
    app.displayDialogs = dialogosAnteriores;
    var mensagem = "Pronto! " + resultado.documentos.length + " card(s) criado(s) com camadas editaveis.";
    if (resultado.erros.length) {
        mensagem += "\n\nProblemas encontrados:\n" + resultado.erros.join("\n");
    }
    alert(mensagem);
}

if (typeof app !== "undefined" && typeof module === "undefined") {
    main();
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        CONFIG: CONFIG,
        hexParaCor: hexParaCor,
        executarGerador: executarGerador,
        montarCard: montarCard
    };
}
