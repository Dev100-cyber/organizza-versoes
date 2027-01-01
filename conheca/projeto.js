'use strict';
(() => {
  const { Nimbo } = window;
  const boto = (id, t, c = '') => '<button class="pj-acao ' + c + '" data-acao="' + id + '">' + t + '</button>';
  const ir = (id, t, c = '') => '<button class="pj-acao ' + c + '" data-ir="' + id + '">' + t + '</button>';
  const topo = (a, b, c = '') =>
    '<div class="pj-topo"><div><small>' + a + '</small><h2>' + b + '</h2></div>' + c + '</div>';

  const arquivos = [
    ['loja', 'Foto do ambiente', 'Foto · Loja nova', '<img src="loja.webp" alt="">'],
    [
      'pdf',
      'Orçamento v2',
      'PDF · 26 de set.',
      '<div class="pj-papel pj-enviado"><b>Orçamento</b><span>Studio Vera</span><i></i><i></i><strong>R$ 18.400</strong></div>',
    ],
    [
      'revisao',
      'Orçamento v3',
      'PDF · 28 de set.',
      '<div class="pj-papel"><b>Studio Vera</b><span>Loja nova</span><i></i><i></i><i></i><strong>R$ 18.400</strong></div>',
    ],
    [
      'video',
      'Projeto em vídeo',
      'Vídeo · 8 s',
      '<img src="amostra-vitrine.webp" alt=""><span class="pj-toca" aria-hidden="true">▶</span>',
    ],
    ['detalhe', 'Vitrine interna', 'Foto · Loja nova', '<img src="amostra-vitrine.webp" alt="">'],
    ['recibo', 'Comprovante', 'Saldo · R$ 9.200', '<img src="ic/extrato.svg" alt="">'],
  ];
  // Contexto e Lista mostram os mesmos documentos e as mesmas marcas de envio.
  function ficha(s, p, ico) {
    const detalhado = p === 'arquivos';
    const abas = `<div class="pj-abas">
    <button data-acao="contexto" aria-pressed="${!s.lista}">Contexto</button>
    <button data-acao="lista" aria-pressed="${s.lista}">Lista</button>
  </div>`;
    const versoes = {
      pdf: '<span class="pj-ok">✓ Enviada</span>',
      revisao: '<span class="pj-lilas">Mais recente</span>',
    };
    const visiveis = arquivos.filter(([id]) => id !== 'recibo' || s.guardado);
    const cartoes = Object.fromEntries(
      visiveis.map(([id, nome, tipo, arte]) => [
        id,
        `<button class="pj-arq" data-acao="${id}">
      <span class="pj-thumb" aria-hidden="true">${arte}</span><b>${nome}</b>
      ${versoes[id] || '<small>' + tipo + '</small>'}
    </button>`,
      ]),
    );
    const grupo = (titulo, ...ids) =>
      `<div class="pj-grupo"><span>${titulo}</span><div>${ids.map((id) => cartoes[id]).join('')}</div></div>`;
    const ordem = s.lista
      ? Object.values(cartoes).join('')
      : grupo('Fotos', 'loja', 'detalhe') + grupo('Orçamentos', 'pdf', 'revisao') + grupo('Vídeo', 'video');
    const capa = `<div class="pj-capa pj-loja">
    <span>Studio Vera</span><h2>Loja nova</h2><b>Em andamento</b>
    <div class="pj-saldo-capa"><small>${s.pago ? 'Saldo quitado' : 'Em aberto'}</small><strong>R$ ${s.pago ? '0' : '9.200'}</strong></div>
  </div>`;
    const historico = `<section class="pj-card pj-info">
    ${ico('historico', 32)}
    <h3>Histórico do orçamento</h3><p>A v3 é a mais recente. A v2 foi marcada como enviada.</p>
    ${boto('historico', 'Comparar revisões →', 'pj-link')}
  </section>`;
    return `${detalhado ? topo('Studio Vera  /  Loja nova', 'Arquivos', ir('clientes', 'Ver cliente')) : ''}
    <div class="pj-dupla">
      <div class="pj-card">
        ${detalhado ? '' : capa}
        <div class="pj-pasta">
          <div class="pj-cab"><h3>${detalhado ? 'Loja nova' : s.conferido ? 'Arquivos do cliente' : 'Qual versão foi enviada?'}</h3>${abas}</div>
          <div class="pj-midia ${s.lista ? 'pj-lista' : ''}">${ordem}</div>
          ${!s.lista && s.guardado ? boto('recibo', 'Comprovante do saldo · R$ 9.200 →', 'pj-link') : ''}
        </div>
      </div>
      <div class="pj-pilha">${detalhado ? historico : resumo(s)}${pendencia(s, ico)}</div>
    </div>`;
  }

  function resumo(s, naConta = false) {
    return `<section class="pj-card pj-info">
    <span>${s.pago ? 'Saldo quitado' : 'Saldo em aberto'}</span><h3 class="pj-total">R$ ${s.pago ? '0' : '9.200'}</h3>
    <div class="pj-medida"><span style="width:${s.pago ? 100 : 50}%"></span></div>
    <div class="pj-par">Recebido <b class="pj-verde">R$ ${s.pago ? '18.400' : '9.200'}</b></div>
    <div class="pj-par">Orçamento <b>R$ 18.400</b></div>
    ${naConta ? ir('arquivos', 'Ver arquivos →', 'pj-link') : ir('contas', 'Ver pagamentos →', 'pj-link')}
  </section>`;
  }

  // Guardar o comprovante e confirmar o pagamento são ações independentes.
  function pendencia(s, ico) {
    const acabou = s.guardado && s.pago;
    const titulo = acabou
      ? 'Pagamento conferido'
      : !s.guardado
        ? 'Guardar comprovante do saldo'
        : 'Conferir recebimento';
    const destino = !s.guardado
      ? ir('entrada', 'Ver na Entrada →', 'pj-link')
      : ir('contas', acabou ? 'Consultar registro →' : 'Conferir saldo →', 'pj-link');
    return `<section class="pj-card pj-info">
    <div class="pj-rotulo">${ico(acabou ? 'tarefas' : 'entrada', 27)}${acabou ? 'Resolvido' : 'Próximo passo'}</div>
    <h3>${titulo}</h3>${destino}
  </section>`;
  }
  const acaoConta = (s) =>
    s.pago ? boto('estornar', 'Desfazer recebimento') : boto('receber', 'Registrar recebimento', 'pj-prim');
  function render({ s, p, ico }) {
    let h = '';
    if (p === 'clientes' || p === 'arquivos') h = ficha(s, p, ico);
    if (p === 'contas')
      h =
        topo('Studio Vera   /   Loja nova', 'Pagamentos', ir('clientes', 'Voltar à ficha')) +
        '<div class="pj-dupla"><section class="pj-card pj-info"><h3>Parcelas do projeto</h3><div class="pj-linha">' +
        ico('contas', 33) +
        '<div><b>Sinal · 1 de 2</b><small>Recebido</small></div><strong class="pj-verde">R$ 9.200</strong></div><div class="pj-linha">' +
        ico('extrato', 33) +
        '<div><b>Saldo · 2 de 2</b><small>' +
        (s.pago ? 'Recebido agora' : 'A confirmar') +
        '</small></div><strong>R$ 9.200</strong></div><p>' +
        (!s.guardado ? 'O comprovante ainda está na Entrada.' : 'Comprovante na pasta do projeto.') +
        '</p><div class="pj-botoes">' +
        acaoConta(s) +
        (s.guardado ? boto('recibo', 'Ver comprovante') : ir('entrada', 'Ver Entrada')) +
        '</div></section><div>' +
        resumo(s, true) +
        '</div></div>';
    if (p === 'entrada')
      h =
        topo('Trabalho', 'Entrada') +
        '<div class="pj-dupla"><section class="pj-card pj-info"><div class="pj-rotulo">' +
        ico(s.guardado ? 'tarefas' : 'entrada', 36) +
        (s.guardado ? 'Entrada em dia' : '1 arquivo para conferir') +
        '</div><div class="pj-linha">' +
        ico('pdf', 41) +
        '<div><b>Comprovante do saldo.pdf</b><small>R$ 9.200 · ' +
        (s.guardado ? 'Guardado em Loja nova' : 'Recebido hoje') +
        '</small></div>' +
        boto('recibo', 'Abrir') +
        '</div><p>' +
        (s.guardado ? 'Guardado em' : 'Destino sugerido') +
        ' · Studio Vera / Loja nova / Pagamentos</p><div class="pj-botoes">' +
        (s.guardado
          ? ir('arquivos', 'Ver nos arquivos', 'pj-prim') + boto('voltar-entrada', 'Desfazer')
          : boto('guardar', 'Guardar no projeto', 'pj-prim')) +
        '</div></section><div class="pj-pilha"><div class="pj-card pj-info"><h3>Conferência do saldo</h3><p>Guardar o PDF mantém o recebimento separado. Confira o valor antes de registrar em Contas.</p>' +
        ir('contas', 'Conferir parcelas →', 'pj-link') +
        '</div></div></div>';
    if (p === 'projetos' || p === 'hoje') {
      const hoje = p === 'hoje';
      h =
        topo(
          'Trabalho',
          hoje ? 'Hoje' : 'Projetos',
          ir('entrada', s.guardado ? 'Entrada em dia' : 'Entrada · 1 novo'),
        ) +
        '<div class="pj-dupla"><div class="pj-card"><div class="pj-capa"><span>Studio Vera</span><h2>Loja nova</h2><b>Em andamento</b></div><div class="pj-info">' +
        (hoje
          ? '<h3>' +
            (s.pago && s.guardado
              ? 'Tudo conferido'
              : !s.guardado
                ? 'O comprovante chegou'
                : 'O saldo foi recebido?') +
            '</h3><p>' +
            (s.guardado
              ? 'Comprovante guardado em Pagamentos.'
              : 'Há um documento esperando sua conferência na Entrada.') +
            '</p>'
          : '<div class="pj-par">Valor do projeto <b>R$ 18.400</b></div><div class="pj-par">Orçamento enviado <b>Versão 2</b></div><div class="pj-par">Revisão atual <b>Versão 3</b></div>') +
        '<div class="pj-botoes">' +
        ir('clientes', 'Abrir ficha', 'pj-prim') +
        ir('arquivos', 'Arquivos') +
        '</div></div></div><div class="pj-pilha">' +
        pendencia(s, ico) +
        resumo(s) +
        '</div></div>';
    }
    return '<div class="pj-base">' + h + '</div>';
  }
  function agir(id, { s, fechar, refazer, abrir, avisar }) {
    const modal = (t, html) => abrir(t, '<div class="pj-base pj-modal">' + html + '</div>');
    if (id === 'contexto' || id === 'lista') {
      s.lista = id === 'lista';
      refazer();
      return;
    }
    if (id === 'loja' || id === 'detalhe')
      return modal(
        id === 'loja' ? 'Foto do ambiente' : 'Vitrine interna',
        '<img class="pj-foto" alt="Projeto de interiores da loja com expositores de madeira" src="' +
          (id === 'loja' ? 'loja' : 'amostra-vitrine') +
          '.webp"><p>Studio Vera · Loja nova / Fotos</p>' +
          boto(id === 'loja' ? 'detalhe' : 'loja', 'Ver outra foto →', 'pj-link'),
      );
    if (id === 'video') {
      modal(
        'Loja nova · Apresentação',
        '<video controls playsinline preload="metadata" aria-label="Ilustrações do projeto, sem áudio" src="loja.mp4"></video><p>Vídeo ilustrado sem áudio · Fachada, balcão e expositores.</p>',
      );
      document
        .querySelector('#caixa video')
        .play()
        .catch(() => {});
      return;
    }
    if (id === 'pdf') {
      if (!s.conferido) {
        s.conferido = true;
        refazer();
      }
      return modal(
        'Orçamento v2 · Enviada',
        '<img class="pj-doc" src="orcamento.png" alt="Orçamento de R$ 18.400 com duas parcelas de R$ 9.200"><p>A marca indica envio, sem confirmação de leitura. Valores na data da proposta.</p><div class="pj-botoes"><a class="pj-acao" href="orcamento.pdf" target="_blank" rel="noopener">Abrir PDF ↗</a>' +
          boto('historico', 'Comparar revisões') +
          ir('contas', 'Conferir saldo', 'pj-prim') +
          '</div>',
      );
    }
    if (id === 'historico' || id === 'revisao')
      return modal(
        'Histórico do orçamento',
        '<p>Studio Vera · Loja nova</p><div class="pj-linha"><div><b>Versão 3 · 28 de setembro</b><small>Medidas do balcão revistas · Mesmo valor</small></div><span class="pj-lilas">Mais recente</span></div><div class="pj-linha"><div><b>Versão 2 · 26 de setembro</b><small>Frente ripada · R$ 18.400</small></div><span class="pj-ok">✓ Enviada</span></div><div class="pj-linha"><div><b>Versão 1 · 24 de setembro</b><small>Rascunho</small></div></div><p>A revisão das medidas não substitui o PDF enviado ao cliente.</p>' +
          boto('pdf', 'Abrir o PDF enviado', 'pj-prim'),
      );
    if (id === 'recibo')
      return modal(
        'Comprovante de exemplo',
        '<div class="pj-recibo"><b>Studio Vera · Loja nova</b><h3 class="pj-total">R$ 9.200</h3><p>Parcela 2 de 2 · Simulação sem transação bancária</p></div>' +
          (s.guardado
            ? ir('contas', 'Ver pagamentos', 'pj-prim')
            : boto('guardar', 'Guardar no projeto', 'pj-prim')),
      );
    if (id === 'receber')
      return modal(
        'Registrar R$ 9.200 recebidos?',
        '<p>A segunda parcela da Loja nova será marcada como recebida e o saldo do projeto ficará zerado. Isso só afeta a amostra.</p><div class="pj-botoes">' +
          boto('confirmar', 'Confirmar', 'pj-prim') +
          boto('fechar', 'Cancelar') +
          '</div>',
      );
    if (id === 'guardar' || id === 'voltar-entrada') {
      s.guardado = id === 'guardar';
      fechar();
      refazer();
      avisar(
        s.guardado
          ? s.pago
            ? 'Comprovante guardado. Saldo quitado.'
            : 'PDF guardado. Confira o saldo em Contas.'
          : 'PDF de volta à Entrada.',
      );
      return;
    }
    if (id === 'estornar' || id === 'confirmar') {
      s.pago = id === 'confirmar';
      fechar();
      refazer();
      avisar(s.pago ? 'Saldo quitado na amostra.' : 'Recebimento desfeito.');
    }
  }
  Nimbo.registrar('trabalho', {
    paginas: [
      ['hoje', 'Hoje', 'sol'],
      ['entrada', 'Entrada', 'entrada'],
      ['projetos', 'Projetos', 'projetos'],
      ['clientes', 'Clientes', 'clientes'],
      ['contas', 'Contas', 'contas'],
      ['arquivos', 'Arquivos', 'arquivos'],
    ],
    inicio: 'clientes',
    iniciar: () => ({ pago: false, lista: false, guardado: false, conferido: false }),
    render,
    agir,
  });
  const nomes = ['Cosmos ao sol', 'Primeira luz', 'Caminho do jardim', 'Flores no ateliê', 'Magnólia', 'Peônia'];
  // A ampliação deve seguir a mesma sequência disponível na tela de origem.
  const sequencia = (s, p) => {
    const fotos = nomes.map((_, i) => i);
    if (p === 'entrada') return fotos.slice(0, 3);
    return p === 'ensaios' || s.filtro ? s.sel : fotos;
  };
  function fotoTela({ s, p, ico }) {
    const ids = sequencia(s, p),
      v = s.sel.length;
    const grade = (itens) =>
      '<div class="pj-galeria">' +
      itens
        .map(
          (i) =>
            '<div><button data-acao="abrir-' +
            i +
            '" class="pj-ver"><img alt="' +
            nomes[i] +
            '" src="amostra-ensaio' +
            (i + 1) +
            '.webp"></button><button class="pj-escolher" aria-label="' +
            String(i + 1).padStart(2, '0') +
            (s.sel.includes(i) ? '✓ Retirar ' : '+ Selecionar ') +
            nomes[i] +
            '" aria-pressed="' +
            s.sel.includes(i) +
            '" data-acao="sel-' +
            i +
            '"><span>' +
            String(i + 1).padStart(2, '0') +
            '</span><b>' +
            (s.sel.includes(i) ? '✓' : '+') +
            '</b></button></div>',
        )
        .join('') +
      '</div>';
    const subt =
      '<div class="pj-botoes">' + ir('galeria', 'Ver galeria', 'pj-prim') + ir('ensaios', 'Ver ensaio') + '</div>';
    let tela;
    if (p === 'galeria') {
      tela =
        topo(
          'Ateliê Nina  /  Coleção primavera',
          'Galeria do ensaio',
          '<div class="pj-abas"><button data-acao="todas" aria-pressed="' +
            !s.filtro +
            '">Todas · 6</button><button data-acao="selecao" aria-pressed="' +
            s.filtro +
            '">Seleção · ' +
            v +
            '</button></div>',
        ) +
        (s.filtro && !v
          ? '<div class="pj-card pj-info"><p>Nenhuma foto selecionada. Use o + em cada foto para separar as favoritas.</p>' +
            boto('todas', 'Ver todas →', 'pj-link') +
            '</div>'
          : grade(ids)) +
        '<div class="pj-botoes">' +
        ir('ensaios', 'Rever seleção · ' + v, 'pj-prim') +
        '<span class="pj-legenda">Toque na foto para ampliar ou use + para selecionar.</span></div>';
    } else if (p === 'ensaios') {
      tela =
        topo('Ateliê Nina', 'Coleção primavera', boto('editar-selecao', 'Editar seleção')) +
        '<div class="pj-dupla"><div class="pj-card pj-info"><h3>Seleção · ' +
        v +
        ' de 6 fotos</h3>' +
        (v ? grade(ids) : '<p>Escolha pelo menos uma foto para continuar.</p>') +
        '</div><section class="pj-card pj-info"><span>Etapa do ensaio</span><h3>' +
        (s.edicao ? 'Edição' : 'Seleção') +
        '</h3><p>' +
        (s.edicao ? 'A seleção está pronta para editar.' : 'Reveja as fotos antes de mudar a etapa.') +
        '</p>' +
        (v
          ? boto('etapa', s.edicao ? 'Voltar à seleção' : 'Avançar para Edição', 'pj-prim')
          : boto('editar-selecao', 'Escolher fotos', 'pj-prim')) +
        '</section></div>';
    } else if (p === 'entrada') {
      tela =
        topo('Fotografia', 'Entrada') +
        '<div class="pj-card pj-info"><div class="pj-linha">' +
        ico('album', 40) +
        '<div><b>Ensaio de primavera</b><small>6 fotos · Ateliê Nina · Guardadas no bloco Externa</small></div></div>' +
        grade(ids) +
        subt +
        '</div>';
    } else {
      tela =
        topo('Fotografia', p === 'clientes' ? 'Ateliê Nina' : 'Hoje') +
        '<div class="pj-dupla"><div class="pj-card"><div class="pj-capa pj-flores"><span>Ateliê Nina</span><h2>Coleção primavera</h2><b>' +
        (s.edicao ? 'Edição' : 'Seleção') +
        '</b></div><div class="pj-info"><h3>Seleção do ensaio</h3><p>' +
        v +
        ' de 6 fotos separadas no bloco Externa.</p>' +
        subt +
        '</div></div><section class="pj-card pj-info">' +
        ico('galeria', 38) +
        '<h3>' +
        (s.edicao ? 'Edição em andamento' : 'Fotos para editar') +
        '</h3><p>' +
        (v ? s.sel.map((i) => nomes[i]).join(' · ') : 'Abra a galeria para começar.') +
        '</p>' +
        ir('galeria', 'Conferir fotos →', 'pj-link') +
        '</section></div>';
    }
    return '<div class="pj-base">' + tela + '</div>';
  }
  function fotoAgir(id, { s, p, ir, abrir, fechar, refazer, avisar }) {
    if (id === 'editar-selecao') {
      // Uma seleção vazia não permite repor fotos se o filtro continuar ativo.
      s.filtro = false;
      return ir('galeria');
    }
    const [op, numero] = id.split('-'),
      i = Number(numero);
    if ((op === 'abrir' || op === 'sel') && !nomes[i]) return;
    if (op === 'abrir') {
      const fotos = sequencia(s, p);
      const posicao = fotos.indexOf(i);
      if (posicao < 0) return;
      const mover = (delta, nome) =>
        fotos.length <= 1 ? '' : boto('abrir-' + fotos[(posicao + delta + fotos.length) % fotos.length], nome);
      return abrir(
        nomes[i],
        `<div class="pj-base pj-modal">
     <img class="pj-foto" alt="${nomes[i]}" src="amostra-ensaio${i + 1}.webp">
     <div class="pj-botoes">
       ${mover(-1, '← Anterior')}
       ${boto('sel-' + i, s.sel.includes(i) ? 'Retirar da seleção' : 'Selecionar', 'pj-prim')}
       ${mover(1, 'Próxima →')}
     </div>
   </div>`,
      );
    }
    if (op === 'sel') {
      const existia = s.sel.includes(i);
      s.sel = existia ? s.sel.filter((n) => n !== i) : [...s.sel, i].sort((a, b) => a - b);
      fechar();
      const estava = s.edicao;
      s.edicao = false;
      avisar(
        estava
          ? 'Seleção alterada. Confira a nova seleção antes de editar.'
          : existia
            ? 'Foto retirada da seleção.'
            : 'Foto adicionada à seleção.',
      );
    }
    if (id === 'todas' || id === 'selecao') s.filtro = id === 'selecao';
    if (id === 'etapa' && s.sel.length) {
      s.edicao = !s.edicao;
      avisar(s.edicao ? 'Ensaio em edição.' : 'Ensaio de volta à seleção.');
    }
    refazer();
  }
  Nimbo.registrar('fotografia', {
    paginas: [
      ['hoje', 'Hoje', 'sol'],
      ['entrada', 'Entrada', 'entrada'],
      ['ensaios', 'Ensaios', 'projetos'],
      ['clientes', 'Clientes', 'clientes'],
      ['galeria', 'Galeria', 'galeria'],
    ],
    inicio: 'galeria',
    iniciar: () => ({ sel: [1, 3], filtro: false, edicao: false }),
    render: fotoTela,
    agir: fotoAgir,
  });
})();
