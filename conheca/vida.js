'use strict';
(() => {
  const { Nimbo } = window;
  const botao = (id, texto, cor = '', aria = '') =>
    `<button class="vd-btn ${cor}" data-acao="${id}"${aria ? ' aria-label="' + aria + '"' : ''}>${texto}</button>`;
  const irPara = (p, texto, cor = '') => `<button class="vd-btn ${cor}" data-ir="${p}">${texto}</button>`;
  const menu = (id, texto, selecionado) =>
    `<button class="vd-aba" data-acao="${id}" aria-pressed="${selecionado}">${texto}</button>`;
  const topo = (t, acao = '') => `<div class="vd-top"><h2>${t}</h2>${acao}</div>`;
  const grupo = (titulo, html) => `<section class="vd-bloco"><h3>${titulo}</h3>${html}</section>`;
  const linha = (icone, titulo, detalhe, acao = '') =>
    `<div class="vd-item">${icone}<div><b>${titulo}</b><small>${detalhe}</small></div>${acao}</div>`;
  const grande = (texto, numero) =>
    `<div class="vd-metrica"><small>${texto}</small><strong>${numero}</strong></div>`;
  const preco = (valor) => (valor / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const debitos = [
    ['Internet', 'Amanhã', 11990, 'rede'],
    ['Fatura do cartão', 'Sexta', 82640, 'cartoes'],
  ];
  const saldo = (s) => 485000 - debitos.reduce((d, v, i) => d + (s.pagos[i] ? v[2] : 0), 0);
  const foto = (i) => 'amostra-ensaio' + (i + 1) + '.webp';
  const descricoes = [
    'Cosmos ao sol',
    'Primeira luz',
    'Caminho do jardim',
    'Flores no ateliê',
    'Magnólia',
    'Peônia',
  ];
  const albumAtual = (s) => s.albuns.find((a) => a.id === s.album);
  const favoritas = (album) => album.fotos.filter((i) => album.curtidas.has(i));
  const fotosVisiveis = (album) => (album.filtro ? favoritas(album) : album.fotos);
  const totalFotos = (n) => (n === 1 ? '1 foto' : n + ' fotos');
  // A amostra usa apenas as três fotos de exemplo que não fazem parte do álbum inicial.
  const disponiveis = (album) => [3, 4, 5].filter((i) => !album.fotos.includes(i));
  const nomesDeAlbum = (s) =>
    ['Meu jardim', 'Primavera', 'Flores'].map((base) => {
      let nome = base;
      for (let n = 2; s.albuns.some((a) => a.nome === nome); n++) nome = base + ' ' + n;
      return nome;
    });

  function galeria(s, album, ico) {
    const adicionar =
      album.id && disponiveis(album).length ? botao('adicionar-fotos', 'Adicionar fotos', 'vd-forte') : '';
    const nova = botao(
      'novo-album',
      '<span aria-hidden="true">＋&nbsp;</span>Novo álbum',
      adicionar ? '' : 'vd-forte',
    );
    const albuns = s.albuns
      .map((a) => {
        const miniatura = a.fotos.length ? `<img src="${foto(a.capa)}" alt="">` : ico('album', 32);
        return menu('album-' + a.id, miniatura + a.nome, a === album);
      })
      .join('');
    const acoes = `<div class="vd-barra">${album.id ? botao('desfazer-album', 'Desfazer criação') : ''}${irPara('inicio', 'Voltar ao Início')}</div>`;
    const cabecalho =
      topo('Fotos', nova) + `<div class="vd-barra vd-albuns" role="group" aria-label="Álbuns">${albuns}</div>`;
    if (!album.fotos.length)
      return (
        cabecalho +
        `<section class="vd-bloco vd-vazio">${ico('album', 64)}
        <h3>${album.nome}</h3><p>Escolha fotos de exemplo para começar este álbum.</p>${adicionar}</section>` +
        acoes
      );
    const fotos = fotosVisiveis(album);
    const filtros =
      menu('todas', 'Todas · ' + album.fotos.length, !album.filtro) +
      menu('favoritas', 'Favoritas · ' + favoritas(album).length, album.filtro);
    return (
      cabecalho +
      `<div class="vd-dupla"><div class="vd-barra">${filtros}</div>${adicionar}</div>
      <div class="vd-album">${fotos
        .map(
          (i) => `<article class="vd-bloco">
        <button class="vd-ampliar" aria-label="Abrir foto ${descricoes[i]}" data-acao="foto-${i}"><img src="${foto(i)}" alt="${descricoes[i]}"></button>
        <div class="vd-dupla">${i === album.capa ? '<b>Capa atual</b>' : botao('capa-' + i, 'Usar como capa')}
          <button class="vd-vida" data-acao="favorita-${i}" aria-pressed="${album.curtidas.has(i)}" aria-label="Favoritar foto ${descricoes[i]}">${album.curtidas.has(i) ? '♥' : '♡'}</button>
        </div></article>`,
        )
        .join('')}</div>
      ${!fotos.length ? grupo('Nenhuma favorita ainda', `<p>Use o coração para guardar uma foto aqui.</p>${botao('todas', 'Ver todas as fotos')}`) : ''}` +
      acoes
    );
  }

  function criarAlbum(s) {
    const opcoes = nomesDeAlbum(s)
      .map((nome, i) => menu('nome-' + i, nome, i === 0))
      .join('');
    return `<div class="vd-dialog vd-criacao">
      <fieldset class="vd-nome"><legend>Nome do álbum</legend><div class="vd-barra">${opcoes}</div></fieldset>
      <p>Na amostra, escolha um nome de exemplo. Você pode adicionar fotos depois.</p>
      <div class="vd-dupla">${botao('fechar', 'Cancelar')}${botao('criar-album', 'Criar álbum', 'vd-forte')}</div>
    </div>`;
  }

  function adicionarFotos(album) {
    const opcoes = disponiveis(album)
      .map((i) =>
        menu(
          'incluir-' + i,
          `<img src="${foto(i)}" alt="${descricoes[i]}"><span aria-hidden="true"></span>`,
          false,
        ),
      )
      .join('');
    return `<div class="vd-dialog vd-criacao">
      <p>Escolha as fotos de exemplo para o álbum <b>${album.nome}</b>.</p>
      <div class="vd-escolha">${opcoes}</div>
      <div class="vd-dupla">${botao('fechar', 'Cancelar')}<button class="vd-btn vd-forte" data-acao="adicionar-selecao" disabled>Adicionar fotos</button></div>
    </div>`;
  }
  const quadro = (s, ico) =>
    debitos
      .map(([nome, dia, valor, icone], i) =>
        linha(
          ico(icone, 28),
          nome,
          `${s.pagos[i] ? 'Pago' : dia} · ${preco(valor)}`,
          s.pagos[i]
            ? botao('desfazer-' + i, 'Desfazer', '', 'Desfazer pagamento · ' + nome)
            : botao('pagar-' + i, 'Registrar', i ? '' : 'vd-forte', 'Registrar pagamento · ' + nome),
        ),
      )
      .join('');
  const extrato = (s) => {
    const acumulado = [218000, 265000, 260000, 340000, 292000, 362000, 343000, 420000, 485000, saldo(s)];
    const pontos = acumulado.map((v, i) => [i * 32, Math.round(64 - (v - 180000) / 5600)]);
    const traco = pontos.map((p) => p.join(',')).join(' ');
    return `<span class="vd-tag">Conta corrente · Saldo atual</span>
      <strong class="vd-saldo">${preco(saldo(s))}</strong>
      <svg class="vd-grafico" viewBox="-4 0 296 67" role="img" aria-label="Evolução do saldo. Há 30 dias, R$ 2.180. Hoje, ${preco(saldo(s))}." preserveAspectRatio="none">
        <defs><linearGradient id="vd-g" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".28"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
        <polygon points="0,66 ${traco} 288,66" fill="url(#vd-g)"/>
        <polyline points="${traco}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
        <circle cx="288" cy="${pontos.at(-1)[1]}" r="3.5" fill="currentColor"/>
      </svg>
      <div class="vd-dupla"><small>Últimos 30 dias</small><b class="vd-verde">+ ${preco(saldo(s) - 218000)}</b></div>`;
  };
  const documentos = [
    ['Apólice do carro', 'Carro / Seguro', 'Renovação na quinta-feira. A apólice atual fica na coleção Seguro.'],
    ['Contrato de internet', 'Casa / Internet', 'Plano de 500 Mb · Mensalidade de R$ 119,90.'],
    ['Garantia da câmera', 'Casa / Garantias', 'Cobertura de 24 meses. Documento recebido na Entrada.'],
  ];
  // Os valores de cada linha já incluem as quantidades indicadas.
  // Marcar produtos na lista muda apenas a simulação do carrinho.
  const compras = [
    ['Arroz', '1 pacote de 5 kg', 2490],
    ['Feijão', '1 pacote de 1 kg', 890],
    ['Leite', '2 caixas de 1 L', 1098],
    ['Detergente', '1 frasco de 500 ml', 349],
  ];
  const somar = (itens) => itens.reduce((total, item) => total + item[2], 0);
  const noCarrinho = (s) => compras.filter((_, i) => s.carrinho.has(i));
  const progresso = (s) => s.carrinho.size + ' de ' + compras.length + ' itens';

  function mercado(s, ico) {
    const lista = compras
      .map(
        ([produto, quantidade, valor], i) =>
          `<button class="vd-produto" data-acao="carrinho-${i}" aria-pressed="${s.carrinho.has(i)}">
        <span aria-hidden="true">${s.carrinho.has(i) ? '✓' : ''}</span>
        <span><b>${produto}</b><small>${quantidade}</small></span><b>${preco(valor)}</b>
      </button>`,
      )
      .join('');
    const valor = somar(noCarrinho(s));
    const conferir = s.carrinho.size ? botao('conferir', 'Conferir carrinho', 'vd-forte') : '';
    return (
      topo('Mercado', irPara('inicio', 'Voltar ao Início')) +
      `
      <div class="vd-grade vd-compras">
        ${grupo('Compras da semana', '<p>Marque o que já colocou no carrinho.</p>' + lista)}
        <section class="vd-bloco vd-carteira">
          <div class="vd-dupla"><h3>No carrinho</h3>${ico('mercado', 36)}</div>
          <strong class="vd-saldo">${preco(valor)}</strong>
          <p>${progresso(s)}</p>
          <div class="vd-trilho" aria-hidden="true"><span style="width:${(100 * s.carrinho.size) / compras.length}%"></span></div>
          <div class="vd-dupla">Lista completa <b>${preco(somar(compras))}</b></div>
          <small>Preços de exemplo</small>
          ${conferir}
        </section>
      </div>`
    );
  }

  const paginas = [
    ['inicio', 'Início', 'sol'],
    ['entrada', 'Entrada', 'entrada'],
    ['documentos', 'Documentos', 'projetos'],
    ['fotos', 'Fotos', 'galeria'],
    ['agenda', 'Calendário', 'calendario'],
    ['contas', 'Contas', 'contas'],
    ['mercado', 'Mercado', 'mercado'],
  ];
  Nimbo.registrar('pessoal', {
    paginas,
    posicao: (s, pagina) => (pagina === 'contas' ? s.conta : pagina === 'fotos' ? s.album : undefined),
    entrar(s, pagina, aba) {
      if (pagina === 'contas' && ['resumo', 'cartoes', 'movimentos'].includes(aba)) s.conta = aba;
      if (pagina === 'fotos' && aba !== undefined) s.album = s.albuns.some((a) => a.id === aba) ? aba : 0;
    },
    iniciar: () => ({
      pagos: [false, false],
      conta: 'resumo',
      guardado: false,
      albuns: [{ id: 0, nome: 'Fim de semana', fotos: [0, 1, 2], capa: 0, curtidas: new Set(), filtro: false }],
      album: 0,
      proximoAlbum: 1,
      carrinho: new Set(),
    }),
    render({ s, p, ico }) {
      const cobrado = s.pagos[1];
      const guardado = s.guardado;
      const album = albumAtual(s);
      const qtd = favoritas(album).length;
      const doc = (v, i) => linha(ico('pdf', 30), v[0], v[1], botao('doc-' + i, 'Abrir', '', 'Abrir ' + v[0]));
      const entrada = () =>
        linha(
          ico('entrada', 28),
          guardado ? 'Entrada em dia' : 'Garantia da câmera',
          guardado ? 'Casa / Garantias' : '1 documento para guardar',
          guardado ? botao('devolver', 'Desfazer') : irPara('entrada', 'Revisar'),
        );
      const conteudo = () => {
        if (p === 'inicio')
          return (
            topo('Início', irPara('agenda', 'Minha semana →')) +
            `
          <div class="vd-grade">
            <div class="vd-foto" ${album.fotos.length ? `style="background-image:linear-gradient(0deg,#0a101be8,transparent 98%),url('${foto(album.capa)}')"` : ''}>
              <span>ÁLBUM · ${totalFotos(album.fotos.length).toUpperCase()}</span><strong>${album.nome}</strong>
              <button data-ir="fotos">Abrir álbum ${qtd ? '· ' + qtd + ' ♥' : ''} →</button>
            </div>
            <button class="vd-bloco vd-carteira" data-ir="contas">${extrato(s)}<span class="vd-link">Ver contas →</span></button>
            ${grupo('Vencimentos', quadro(s, ico))}
            ${grupo('Documentos', doc(documentos[0], 0) + entrada())}
          </div>
          <div class="vd-bloco vd-lista">${linha(ico('mercado', 33), 'Compras da semana', progresso(s) + ' no carrinho · ' + preco(somar(noCarrinho(s))), irPara('mercado', 'Abrir lista'))}</div>`
          );
        if (p === 'mercado') return mercado(s, ico);
        if (p === 'entrada')
          return (
            topo('Entrada') +
            `<div class="vd-bloco vd-receber">
          ${ico(guardado ? 'arquivos' : 'pdf', 70)}
          <div><h3>${guardado ? 'Tudo guardado' : 'Garantia da câmera.pdf'}</h3>
          <p>${guardado ? 'O documento está em Casa / Garantias.' : 'Recebido hoje · PDF · 128 KB'}</p>
          ${guardado ? irPara('documentos', 'Ver em Documentos', 'vd-forte') + botao('devolver', 'Desfazer') : botao('doc-2', 'Ver documento') + botao('guardar', 'Guardar em Casa / Garantias', 'vd-forte')}</div></div>`
          );
        if (p === 'documentos')
          return (
            topo('Documentos', irPara('entrada', 'Abrir Entrada')) +
            grupo(
              'Em casa',
              documentos
                .slice(0, guardado ? 3 : 2)
                .map(doc)
                .join(''),
            )
          );
        if (p === 'agenda')
          return (
            topo('Calendário', irPara('inicio', 'Voltar ao Início')) +
            grupo(
              'Próximos dias',
              linha(
                ico('rede', 32),
                'Amanhã · Internet',
                s.pagos[0] ? 'Pagamento registrado' : 'Vence amanhã',
                botao('internet', 'Ver internet'),
              ) +
                linha(
                  ico('agenda', 32),
                  'Quinta · Renovar seguro',
                  'Apólice do carro',
                  botao('doc-0', 'Ver apólice'),
                ) +
                linha(
                  ico('cartoes', 32),
                  'Sexta · Fatura',
                  cobrado ? 'Fatura paga' : preco(82640),
                  botao('fatura', 'Ver fatura'),
                ),
            )
          );
        if (p === 'fotos') return galeria(s, album, ico);
        const conta = s.conta;
        const abas = `<div class="vd-barra">${menu('resumo', 'Resumo', conta === 'resumo')}${menu('cartoes', 'Cartões', conta === 'cartoes')}${menu('movimentos', 'Extrato', conta === 'movimentos')}</div>`;
        let miolo;
        if (conta === 'cartoes')
          miolo = `<div class="vd-grade"><div class="vd-cartao"><span>Horizonte · Crédito</span><span class="vd-chip"></span><strong>•••• &nbsp; •••• &nbsp; •••• &nbsp; 2085</strong><span>Limite disponível &nbsp; ${preco(cobrado ? 400000 : 317360)}</span></div>
          ${grupo(
            'Fatura · Vence sexta',
            linha(
              ico('cartoes', 28),
              preco(82640),
              cobrado ? 'Paga' : 'Fechada',
              cobrado ? botao('desfazer-1', 'Desfazer') : botao('pagar-1', 'Registrar pagamento', 'vd-forte'),
            ) +
              linha(ico('galeria', 26), 'Câmera · 2 de 4', 'Equipamentos', '<b>R$ 690,00</b>') +
              linha(ico('estudo', 26), 'Livraria', 'Livros', '<b>R$ 136,40</b>'),
          )}</div>`;
        else if (conta === 'movimentos')
          miolo = grupo(
            'Conta corrente · últimos 30 dias',
            debitos
              .map(([n, , v, k], i) =>
                s.pagos[i] ? linha(ico(k, 26), n, 'Hoje · Pago', `<b class="vd-vermelho">− ${preco(v)}</b>`) : '',
              )
              .join('') +
              linha(ico('contas', 26), 'Entradas', 'No período', '<b class="vd-verde">+ R$ 4.200,00</b>') +
              linha(
                ico('extrato', 26),
                'Outras despesas',
                'Antes de hoje',
                '<b class="vd-vermelho">− R$ 1.530,00</b>',
              ) +
              linha(ico('contas', 26), 'Saldo atual', 'Saldo inicial de R$ 2.180,00', `<b>${preco(saldo(s))}</b>`),
          );
        else
          miolo = `<div class="vd-grade"><div class="vd-bloco vd-carteira">${extrato(s)}${botao('movimentos', 'Ver extrato →')}</div>${grupo('Contas a pagar', quadro(s, ico) + botao('cartoes', 'Ver fatura do cartão →'))}</div>`;
        return topo('Contas', irPara('inicio', 'Voltar ao Início')) + abas + miolo;
      };
      return `<div class="vd">${conteudo()}</div>`;
    },
    agir(id, { s, p, alvo, abrir, fechar, avisar, ir, refazer }) {
      const [a, n] = id.split('-'),
        i = Number(n);
      if (a === 'doc' && !/^[012]$/.test(n)) return;
      const album = albumAtual(s);
      if (['favorita', 'foto', 'capa'].includes(a) && !album.fotos.includes(i)) return;
      if (a === 'album') return ir('fotos', i);
      if (id === 'novo-album') {
        abrir('Novo álbum', criarAlbum(s));
        return document.querySelector('#dialogo [data-acao="nome-0"]').focus();
      }
      if (id === 'adicionar-fotos' && album.id) return abrir('Adicionar fotos', adicionarFotos(album));
      // As escolhas vivem no diálogo até a confirmação. Escape descarta o rascunho.
      const caixa = alvo.closest('.vd-criacao');
      if (caixa && a === 'nome') {
        caixa.querySelectorAll('.vd-aba').forEach((b) => b.setAttribute('aria-pressed', String(b === alvo)));
        return;
      }
      if (caixa && id === 'criar-album') {
        const nome = nomesDeAlbum(s).find((_, j) =>
          caixa.querySelector(`[data-acao="nome-${j}"][aria-pressed=true]`),
        );
        if (!nome) return;
        const novo = s.proximoAlbum++;
        s.albuns.push({ id: novo, nome, fotos: [], curtidas: new Set(), filtro: false, origem: album.id });
        ir('fotos', novo);
        document.querySelector('#tela [data-acao="adicionar-fotos"]').focus();
        return avisar('Álbum ' + nome + ' criado na amostra.');
      }
      if (id === 'desfazer-album' && album.id) {
        s.albuns = s.albuns.filter((item) => item !== album);
        s.album = s.albuns.some((item) => item.id === album.origem) ? album.origem : 0;
        refazer('[data-acao="novo-album"]');
        return avisar('Criação de ' + album.nome + ' desfeita.');
      }
      if (caixa && album.id && (a === 'incluir' || id === 'adicionar-selecao')) {
        if (a === 'incluir')
          alvo.setAttribute('aria-pressed', String(alvo.getAttribute('aria-pressed') !== 'true'));
        const marcadas = disponiveis(album).filter((j) =>
          caixa.querySelector(`[data-acao="incluir-${j}"][aria-pressed=true]`),
        );
        if (a === 'incluir') {
          const incluir = caixa.querySelector('[data-acao=adicionar-selecao]');
          incluir.disabled = !marcadas.length;
          incluir.textContent = marcadas.length ? 'Adicionar ' + totalFotos(marcadas.length) : 'Adicionar fotos';
          return;
        }
        if (!marcadas.length) return;
        album.fotos.push(...marcadas);
        album.capa ??= marcadas[0];
        album.filtro = false;
        fechar();
        refazer(`[data-acao="foto-${marcadas[0]}"]`);
        return avisar(album.nome + ' · ' + totalFotos(album.fotos.length));
      }
      if (['pagar', 'confirmar', 'desfazer'].includes(a) && !debitos[i]) return;
      if (a === 'carrinho' && compras[i]) {
        if (s.carrinho.has(i)) s.carrinho.delete(i);
        else s.carrinho.add(i);
        refazer();
        return avisar('Carrinho · ' + progresso(s) + ' · ' + preco(somar(noCarrinho(s))));
      }
      if (id === 'conferir' && s.carrinho.size) {
        const itens = noCarrinho(s);
        return abrir(
          'Conferir carrinho',
          `<div class="vd-dialog">
          ${itens.map(([nome, quantidade, valor]) => `<div class="vd-dupla"><span>${nome}<small>${quantidade}</small></span><b>${preco(valor)}</b></div>`).join('')}
          ${grande('Total no carrinho', preco(somar(itens)))}
          <p>Esta conferência não registra despesas em Contas.</p>
          ${botao('fechar', 'Voltar à lista', 'vd-forte')}</div>`,
        );
      }
      const verFoto = (j) => {
        const fotos = fotosVisiveis(album);
        const posicao = fotos.indexOf(j);
        if (posicao < 0) return;
        const mover = (delta, nome) =>
          fotos.length <= 1 ? '' : botao('foto-' + fotos[(posicao + delta + fotos.length) % fotos.length], nome);
        abrir(
          album.nome + ' · ' + (posicao + 1) + ' de ' + fotos.length,
          `<div class="vd-dialog">
          <img class="vd-inteira" src="${foto(j)}" alt="${descricoes[j]}">
          <div class="vd-barra">
            ${mover(-1, 'Anterior')}
            ${botao('capa-' + j, j === album.capa ? 'Manter capa' : 'Usar como capa', 'vd-forte')}
            ${mover(1, 'Próxima')}
          </div>
        </div>`,
        );
      };
      if (a === 'doc') {
        const [nome, local, texto] = documentos[i];
        return abrir(
          nome,
          `<div class="vd-dialog"><p class="vd-tag">${i === 2 && !s.guardado ? 'Entrada' : local}</p><p>${texto}</p>${i === 1 ? botao('internet', 'Ver mensalidade') : i === 2 ? (s.guardado ? botao('devolver', 'Devolver à Entrada') : botao('guardar', 'Guardar em Casa / Garantias', 'vd-forte')) : irPara(p === 'agenda' ? 'documentos' : 'agenda', p === 'agenda' ? 'Ver documentos' : 'Ver no calendário')}</div>`,
        );
      }
      if (a === 'foto') return verFoto(i);
      if (a === 'favorita') {
        if (album.curtidas.has(i)) album.curtidas.delete(i);
        else album.curtidas.add(i);
      }
      if (a === 'capa') {
        album.capa = i;
        fechar();
        avisar('Capa do álbum atualizada no Início.');
        return refazer('[data-acao="foto-' + i + '"]');
      }
      if (a === 'todas' || a === 'favoritas') album.filtro = a === 'favoritas';
      if (a === 'pagar') {
        const [nome, , valor] = debitos[i];
        return abrir(
          'Registrar pagamento',
          `<div class="vd-dialog">${grande(nome, preco(valor))}<p>Conta corrente · Hoje</p><p>Saldo após o registro <b>${preco(saldo(s) - valor)}</b></p><p>Esta simulação não movimenta dinheiro.</p>${botao('confirmar-' + i, 'Confirmar registro', 'vd-forte') + botao('fechar', 'Cancelar')}</div>`,
        );
      }
      if (a === 'confirmar' || a === 'desfazer') {
        s.pagos[i] = a === 'confirmar';
        fechar();
        avisar(s.pagos[i] ? 'Pagamento registrado. Saldo atualizado.' : 'Registro desfeito. Saldo recomposto.');
      }
      if (a === 'guardar' || a === 'devolver') {
        s.guardado = a === 'guardar';
        fechar();
        avisar(s.guardado ? 'Garantia guardada em Casa.' : 'Garantia de volta à Entrada.');
      }
      // Um compromisso abre o lançamento correspondente mesmo após navegar por outras abas.
      if (a === 'internet') return ir('contas', 'resumo');
      if (a === 'fatura') return ir('contas', 'cartoes');
      if (['resumo', 'cartoes', 'movimentos'].includes(a)) return ir('contas', a);
      refazer();
    },
  });
  const horarios = ['9h', '10h', '15h', '17h'];
  const rotinas = [
    {
      nome: 'Oficina de cerâmica',
      grupos: 'Turmas',
      itens: 'Encontros',
      grupo: 'turma',
      item: 'Encontro',
      novo: 'Nova turma',
      primeira: 'Turma de sábado',
      evento: 'Esmaltação',
      outro: 'Queima das peças',
      arquivo: 'Paleta de esmaltes.pdf',
      dia: 'Sábado',
      descricao: 'Teste as cores nas placas de argila.',
    },
    {
      nome: 'Clube de leitura',
      grupos: 'Livros',
      itens: 'Encontros',
      grupo: 'livro',
      item: 'Encontro',
      novo: 'Novo livro',
      primeira: 'A moreninha',
      evento: 'Capítulos 1 a 3',
      outro: 'Discussão final',
      arquivo: 'Roteiro de leitura.pdf',
      dia: 'Terça',
      descricao: 'Releia a abertura do capítulo três.',
    },
    {
      nome: 'Viagem a Paraty',
      grupos: 'Destinos',
      itens: 'Passeios',
      grupo: 'destino',
      item: 'Passeio',
      novo: 'Novo destino',
      primeira: 'Paraty',
      evento: 'Centro histórico',
      outro: 'Trilha das praias',
      arquivo: 'Mapa de Paraty.pdf',
      dia: 'Domingo',
      descricao: 'Separe o mapa para o passeio pelo centro.',
    },
  ];
  const menuDaRotina = (r, agenda) => [
    ['hoje', 'Hoje', 'sol'],
    ['entrada', 'Entrada', 'entrada'],
    ['itens', r.itens, 'projetos'],
    ['grupos', r.grupos, 'clientes'],
    ...(agenda ? [['agenda', 'Calendário', 'calendario']] : []),
    ['ajustes', 'Configurações', 'config'],
  ];
  const vaso = `<svg class="vd-ceramica" aria-hidden="true" viewBox="0 0 260 154" fill="none">
    <defs><linearGradient id="vd-barro"><stop stop-color="#934b36"/><stop offset=".16" stop-color="#c56d50"/><stop offset=".48" stop-color="#f2af84"/><stop offset=".77" stop-color="#dd815a"/><stop offset="1" stop-color="#ab533c"/></linearGradient>
    <linearGradient id="vd-esmalte"><stop stop-color="#22636b"/><stop offset=".2" stop-color="#48a3a3"/><stop offset=".43" stop-color="#ade3ce"/><stop offset=".75" stop-color="#44958d"/><stop offset="1" stop-color="#1e615e"/></linearGradient>
    <linearGradient id="vd-areia"><stop stop-color="#ac826a"/><stop offset=".45" stop-color="#f8edce"/><stop offset="1" stop-color="#d3a788"/></linearGradient></defs>
    <circle cx="140" cy="78" r="75" fill="#fea46b" opacity=".22"/><circle cx="54" cy="43" r="14" fill="#ffc58d"/>
    <ellipse cx="132" cy="137" rx="108" ry="9" fill="#542836" opacity=".18"/>
    <path d="M149 72c-3-35 18-47 21-68M162 72c7-29 25-32 42-52" stroke="#345e56" stroke-width="2.5"/>
    <path fill="#41968b" d="M163 30q-21-11-14-30 18 9 14 30m0 1q8-19 24-18-6 17-24 18m8 20q21-16 38-8-16 14-38 8m19-18q4-20 32-23-5 19-32 23m-36 17q-23-1-29-24 21 3 29 24"/>
    <path d="M134 57q-2 16-20 33-15 23 8 42 30 12 64 0 23-19 8-42-18-17-20-33" fill="url(#vd-areia)"/>
    <ellipse cx="154" cy="57" rx="20" ry="4" fill="#a77859" stroke="#ebcfad" stroke-width="2"/>
    <path d="M63 46C64 76 23 61 43 127Q80 143 115 127C135 61 95 76 96 46Z" fill="url(#vd-barro)"/>
    <ellipse cx="79.5" cy="46" rx="17" ry="4.5" fill="#87412e" stroke="#e39772" stroke-width="2"/>
    <path d="M39 87Q76 99 119 87M38 95Q76 107 120 95M39 103Q76 115 119 103" stroke="#ffebc7" opacity=".78" stroke-width="2"/>
    <path d="M151 112Q160 148 221 137Q237 130 239 112Z" fill="url(#vd-esmalte)"/>
    <ellipse cx="195" cy="112" rx="44" ry="8" fill="#34786f" stroke="#89cab6" stroke-width="2"/>
  </svg>`;
  const desenho = (i, ico) =>
    i === 0 ? vaso : `<span class="vd-emblema">${ico(i === 1 ? 'estudo' : 'galeria', 96)}</span>`;
  // Duas opções por nível mantêm a personalização no universo dos exemplos.
  // Mudar as palavras não muda os dados da rotina nem desfaz uma escolha anterior.
  const alternativas = [
    { grupos: 'Classes', grupo: 'classe', novo: 'Nova classe', itens: 'Módulos', item: 'Módulo' },
    { grupos: 'Títulos', grupo: 'título', novo: 'Novo título', itens: 'Debates', item: 'Debate' },
    { grupos: 'Lugares', grupo: 'lugar', novo: 'Novo lugar', itens: 'Roteiros', item: 'Roteiro' },
  ];
  const nomear = (indice, nomes) => {
    const r = rotinas[indice];
    const { grupos, grupo, novo, itens, item } = alternativas[indice];
    return {
      ...r,
      ...(nomes.grupos ? { grupos, grupo, novo } : {}),
      ...(nomes.itens ? { itens, item } : {}),
    };
  };
  const padrao = (s) => nomear(s.rotina, modelo(s).nomes);
  const modelo = (s) => s.modelos[s.rotina];
  const escolherNomes = (s, campo, titulo) => {
    const opcoes = [rotinas[s.rascunho][campo], alternativas[s.rascunho][campo]];
    return `<fieldset class="vd-nome"><legend>${titulo}</legend>
      <div class="vd-barra">${opcoes.map((v, i) => menu(campo + '-' + i, v, s.nomes[campo] === i)).join('')}</div>
      </fieldset>`;
  };
  const preview = (r, agenda, ico) =>
    `<div class="vd-preview">${menuDaRotina(r, agenda)
      .slice(0, -1)
      .map(([, v, k]) => `<span>${ico(k, 21)}${v}</span>`)
      .join('')}</div>`;
  const paginasOutro = menuDaRotina(rotinas[0], true);
  Nimbo.registrar('outro', {
    paginas: paginasOutro,
    paginasAtuais: (s) => menuDaRotina(padrao(s), modelo(s).agenda),
    iniciar: () => ({
      rotina: 0,
      rascunho: 0,
      modelos: rotinas.map(() => ({
        agenda: true,
        criado: false,
        feito: false,
        guardado: false,
        hora: '10h',
        nomes: { grupos: 0, itens: 0 },
      })),
      nomes: { grupos: 0, itens: 0 },
      usarAgenda: true,
    }),
    sair(s) {
      // Sair pelo menu sem aplicar equivale a cancelar o rascunho.
      s.rascunho = s.rotina;
      s.usarAgenda = modelo(s).agenda;
      s.nomes = { ...modelo(s).nomes };
    },
    render({ s, p, ico }) {
      const m = modelo(s),
        r = padrao(s);
      const art = desenho(s.rotina, ico);
      const resumo = `<div class="vd-atelier"><div><span class="vd-tag">${m.criado ? r.primeira : 'Meu espaço'}</span><strong>${r.nome}</strong>${m.criado ? irPara('itens', 'Ver ' + r.itens.toLowerCase() + ' →', 'vd-forte') : botao('adicionar', r.novo + ' +', 'vd-forte')}</div>${art}</div>`;
      const inicio = irPara('hoje', 'Voltar ao Hoje');
      const agendar = () =>
        linha(ico('calendario', 29), r.dia + ' · ' + m.hora, r.evento, botao('hora', 'Reagendar'));
      const primeiro = () => linha(ico('projetos', 30), r.evento, r.primeira, botao('evento', 'Abrir'));
      const documento = () =>
        linha(
          ico('pdf', 30),
          r.arquivo,
          m.guardado ? r.primeira + ' / ' + r.evento : 'Aguardando destino',
          botao(m.guardado ? 'voltar-entrada' : 'arquivar', m.guardado ? 'Desfazer' : 'Guardar', 'vd-forte'),
        );
      const vazio = () =>
        grupo('Comece por aqui', `<p>Use o exemplo para organizar “${r.evento}” em “${r.primeira}”.</p>`);
      const pagina = () => {
        if (p === 'hoje')
          return (
            topo('Hoje', irPara('ajustes', 'Personalizar →')) +
            resumo +
            `<div class="vd-grade">
          ${m.criado ? grupo(r.itens, primeiro() + linha(ico('tarefas', 28), m.feito ? 'Preparação concluída' : 'Preparar materiais', r.descricao, botao('tarefa', m.feito ? 'Desfazer' : 'Concluir', 'vd-forte'))) : grupo('Seu menu', preview(r, m.agenda, ico) + irPara('ajustes', 'Ajustar nomes e ferramentas →'))}
          ${grupo(
            m.criado && m.agenda ? 'Agenda e arquivos' : m.guardado ? 'Arquivos' : 'Entrada',
            m.criado
              ? (m.agenda ? agendar() : '') + documento()
              : linha(ico('pdf', 30), r.arquivo, '1 arquivo de exemplo', irPara('entrada', 'Revisar')) +
                  `<small>Crie ${s.rotina === 0 ? 'uma' : 'um'} ${r.grupo} para ligar o arquivo ao ${r.item.toLowerCase()}.</small>`,
          )}
        </div>`
          );
        if (p === 'ajustes') {
          const draft = nomear(s.rascunho, s.nomes);
          return (
            topo('Seu espaço', inicio) +
            `<div class="vd-grade">
            ${grupo(
              'Escolha uma rotina',
              `<div class="vd-coluna">${rotinas.map((v, i) => menu('rotina-' + i, v.nome, s.rascunho === i)).join('')}</div>
            ${escolherNomes(s, 'grupos', 'Primeiro nível')}
            ${escolherNomes(s, 'itens', 'Dentro de ' + draft.grupos.toLowerCase())}
            <button class="vd-altera" data-acao="agenda" role="switch" aria-checked="${s.usarAgenda}">Calendário <span>${s.usarAgenda ? 'Ativo' : 'Desativado'}</span></button>`,
            )}
            <div class="vd-bloco"><h3>Assim fica seu menu</h3><div aria-live="polite">${preview(draft, s.usarAgenda, ico)}
              <p>${draft.grupos} → ${draft.itens}</p><p>${draft.primeira} → ${draft.evento}</p></div>
              <small>Na amostra, escolha os nomes sugeridos. No aplicativo, você pode escrever os seus.</small>
              ${botao('salvar', 'Usar esta rotina', 'vd-forte')}${botao('cancelar', 'Cancelar')}</div></div>`
          );
        }
        if (p === 'entrada')
          return (
            topo('Entrada', inicio) +
            grupo(
              m.guardado ? 'Tudo guardado' : '1 arquivo recebido',
              documento() +
                (!m.criado
                  ? `<p>Você pode criar ${s.rotina === 0 ? 'a primeira ' : 'o primeiro '}${r.grupo} ao guardar.</p>`
                  : ''),
            )
          );
        if (!m.criado)
          return topo({ grupos: r.grupos, itens: r.itens, agenda: 'Calendário' }[p], inicio) + resumo + vazio();
        if (p === 'grupos')
          return (
            topo(r.grupos, inicio) +
            resumo +
            grupo(
              'Dentro de ' + r.primeira,
              primeiro() + (m.guardado ? documento() : irPara('entrada', 'Revisar a Entrada →')),
            )
          );
        if (p === 'agenda')
          return topo('Calendário', inicio) + grupo('Próximo compromisso', agendar() + primeiro());
        return (
          topo(r.itens, inicio) +
          grupo(
            r.primeira,
            primeiro() +
              linha(
                ico('tarefas', 28),
                r.descricao,
                m.feito ? 'Concluída' : 'Tarefa pendente',
                botao('tarefa', m.feito ? 'Desfazer' : 'Concluir', 'vd-forte'),
              ),
          ) +
          grupo('Arquivos', documento())
        );
      };
      return `<div class="vd">${pagina()}</div>`;
    },
    agir(id, { s, ir, refazer, avisar, abrir, fechar, ico }) {
      const m = modelo(s),
        r = padrao(s);
      if (/^rotina-[012]$/.test(id) && Number(id.slice(-1)) !== s.rascunho) {
        s.rascunho = Number(id.slice(-1));
        s.usarAgenda = s.modelos[s.rascunho].agenda;
        s.nomes = { ...s.modelos[s.rascunho].nomes };
      }
      if (/^(grupos|itens)-[01]$/.test(id)) s.nomes[id.split('-')[0]] = Number(id.at(-1));
      if (id === 'agenda') s.usarAgenda = !s.usarAgenda;
      if (id === 'cancelar') return ir('hoje');
      if (id === 'salvar') {
        s.rotina = s.rascunho;
        modelo(s).agenda = s.usarAgenda;
        modelo(s).nomes = { ...s.nomes };
        ir('hoje');
        avisar('Menu atualizado para ' + padrao(s).nome + '.');
        return;
      }
      if (id === 'adicionar' || (id === 'arquivar' && !m.criado))
        return abrir(
          r.novo,
          `<div class="vd-dialog">
        ${linha(ico('clientes', 36), r.primeira, r.grupos)}
        ${linha(ico('projetos', 36), r.evento, r.itens)}
        ${m.agenda ? linha(ico('calendario', 36), r.dia + ' · ' + m.hora, 'Calendário') : ''}
        ${id === 'arquivar' ? linha(ico('pdf', 32), r.arquivo, 'Também será guardado') : ''}
        ${botao(id === 'arquivar' ? 'criar-guardar' : 'criar', id === 'arquivar' ? 'Criar e guardar' : 'Criar exemplo', 'vd-forte') + botao('fechar', 'Cancelar')}</div>`,
        );
      if (id === 'criar' || id === 'criar-guardar') {
        m.criado = true;
        if (id === 'criar-guardar') m.guardado = true;
        fechar();
        avisar(r.primeira + ' · ' + r.evento + ' criado.');
      }
      if (id === 'evento')
        return abrir(
          r.evento,
          `<div class="vd-dialog"><span class="vd-tag">${r.primeira}</span><p>${r.descricao}</p>${m.guardado ? linha(ico('pdf', 28), r.arquivo, 'Guardado') : irPara('entrada', 'Ver arquivo na Entrada →')}${m.agenda ? irPara('agenda', 'Ver calendário →') : ''}</div>`,
        );
      if (id === 'hora')
        return abrir(
          'Reagendar',
          `<div class="vd-dialog"><p>${r.evento} · ${r.dia}</p><div class="vd-barra">${horarios.map((h) => menu('hora-' + h, h, h === m.hora)).join('')}</div></div>`,
        );
      if (id.startsWith('hora-')) {
        // Apenas opções locais podem se tornar conteúdo da agenda.
        const hora = horarios.find((h) => id === 'hora-' + h);
        if (!hora) return;
        m.hora = hora;
        fechar();
        avisar(r.dia + ' · ' + m.hora);
      }
      if (id === 'tarefa') {
        m.feito = !m.feito;
        avisar(m.feito ? 'Tarefa concluída.' : 'Tarefa reaberta.');
      }
      if (id === 'arquivar' || id === 'voltar-entrada') {
        m.guardado = id === 'arquivar';
        avisar(m.guardado ? 'Guardado em ' + r.evento + '.' : 'Arquivo de volta à Entrada.');
      }
      refazer();
    },
  });
})();
