// 0372. A amostra só conhece seus exemplos. O aplicativo mantém uma sessão separada.
'use strict';
window.Nimbo = (() => {
  const $ = (s) => document.querySelector(s),
    todos = (s) => [...document.querySelectorAll(s)];
  const temas = ['duo-claro', 'duo-escuro', 'neon-claro', 'neon-escuro'];
  const modelos = {
    trabalho: ['Trabalho', 'Reencontre o orçamento enviado à Studio Vera e confira o saldo da Loja nova.'],
    marcenaria: ['Marcenaria', 'Confira as medidas da bancada e prepare a montagem da varanda.'],
    pessoal: ['Pessoal', 'Marque os itens do mercado, confira as contas e reveja suas fotos.'],
    concursos: ['Concursos', 'Resolva uma questão de Português e acompanhe o plano de 40 minutos.'],
    fotografia: ['Fotografia', 'Separe as imagens do ensaio que devem seguir para edição.'],
    arquitetura: ['Arquitetura', 'Compare a planta enviada com a revisão da Casa do lago.'],
    estudos: ['Estudos', 'Retome uma resenha e confira a entrega na disciplina.'],
    psicologia: ['Psicologia', 'Consulte os horários livres e organize a agenda de atendimentos.'],
    outro: ['Outro', 'Adapte nomes e ferramentas para uma oficina de cerâmica, viagem ou clube de leitura.'],
  };
  const chaves = Object.keys(modelos);
  const configs = {},
    estados = {},
    paginas = {},
    pilha = [];
  const qs = new URLSearchParams(location.search);
  let ligado = false;
  let atual = chaves.includes(qs.get('espaco')) ? qs.get('espaco') : 'trabalho',
    timer;
  const esc = (t) =>
    String(t).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const ico = (n, t = 24) => '<img src="ic/' + esc(n) + '.svg" alt="" width="' + t + '" height="' + t + '">';
  function arte(k, t) {
    const cor =
      document.documentElement.dataset.modo === 'escuro' &&
      ['marcenaria', 'psicologia', 'pessoal', 'concursos'].includes(k)
        ? '-escuro'
        : '';
    return '<img src="espacos/' + k + cor + '.svg" alt="" width="' + t + '" height="' + t + '">';
  }
  const tela = $('#tela'),
    janela = $('#dialogo'),
    caixa = $('#caixa'),
    palco = $('#demonstracao');
  function fechar() {
    if (janela.open) janela.close();
    caixa.replaceChildren();
  }
  function abrir(titulo, html) {
    $('#nome-caixa').textContent = titulo;
    caixa.innerHTML = html;
    if (!janela.open) janela.showModal();
    janela.scrollTop = 0;
    $('#fechar').focus({ preventScroll: true });
  }
  janela.addEventListener('cancel', (e) => {
    e.preventDefault();
    fechar();
  });
  janela.addEventListener('click', (e) => {
    if (e.target === janela) {
      const r = janela.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) fechar();
    }
  });
  function avisar(t) {
    clearTimeout(timer);
    $('#retorno').textContent = t;
    timer = setTimeout(() => ($('#retorno').textContent = ''), 3000);
  }
  function lista(k = atual) {
    const cfg = configs[k];
    return cfg.paginasAtuais?.(estados[k]) ?? cfg.paginas;
  }
  function acertos() {
    const l = lista();
    if (!l.some(([id]) => id === paginas[atual])) paginas[atual] = l[0][0];
    return l;
  }
  function ctx(alvo) {
    return { s: estados[atual], p: paginas[atual], alvo, ico, esc, avisar, abrir, fechar, ir, refazer };
  }
  function mosaico(hints = false) {
    return (
      '<div class="grade-f">' +
      chaves
        .map(
          (k) =>
            '<button data-espaco="' +
            k +
            '" ' +
            (k === atual ? 'aria-current="true"' : '') +
            '>' +
            arte(k, 40) +
            '<span><b>' +
            modelos[k][0] +
            '</b>' +
            (hints ? '<small>' + modelos[k][1] + '</small>' : '') +
            '</span></button>',
        )
        .join('') +
      '</div>'
    );
  }
  // Um destino aberto pelo seletor não toma o lugar de um atalho conhecido.
  function topo() {
    const n = innerWidth < 695 ? 3 : innerWidth < 1080 ? 4 : 5;
    const atalhos = n === 3 ? ['trabalho', 'pessoal', 'concursos'] : chaves.slice(0, n);
    const outros = $('#todos');
    const extra = !atalhos.includes(atual);
    $('.aviso-f b').textContent = extra ? 'Amostra · ' + modelos[atual][0] : 'Amostra interativa';
    if (extra) {
      outros.dataset.espacoAtual = atual;
      outros.setAttribute('aria-current', 'true');
      outros.setAttribute('aria-label', '9 espaços · ' + modelos[atual][0] + ' em uso');
    } else {
      delete outros.dataset.espacoAtual;
      outros.removeAttribute('aria-current');
      outros.removeAttribute('aria-label');
    }
    $('#favoritos').innerHTML = atalhos
      .map(
        (k) =>
          '<button data-espaco="' +
          k +
          '" ' +
          (k === atual ? 'aria-current="true"' : '') +
          '>' +
          arte(k, 32) +
          modelos[k][0] +
          '</button>',
      )
      .join('');
    $('#cartas').innerHTML = mosaico(true);
  }
  function menu() {
    const l = acertos(),
      cur = l.find(([id]) => id === paginas[atual]),
      compacto = innerWidth <= 799;
    const max = innerWidth < 365 ? 4 : 5;
    const conjunto = compacto && l.length > max ? l.slice(0, max - 1) : l;
    const extra = conjunto.includes(cur)
      ? ''
      : ' aria-current="page" data-secao-atual="' +
        esc(cur[0]) +
        '" aria-label="Mais · ' +
        esc(cur[1]) +
        ' em uso"';
    const btn = ([id, nome, icone]) =>
      '<button data-ir="' +
      esc(id) +
      '" ' +
      (id === cur[0] ? 'aria-current="page"' : '') +
      '>' +
      ico(icone, 28) +
      '<span>' +
      esc(compacto && id === 'ajustes' ? 'Ajustes' : nome) +
      '</span></button>';
    $('#lateral').innerHTML =
      conjunto.map(btn).join('') +
      (l.length > conjunto.length
        ? '<button data-f="mais" aria-haspopup="dialog"' +
          extra +
          '>' +
          ico('mais', 28) +
          '<span>Mais</span></button>'
        : '');
    $('#contexto').textContent = modelos[atual][0] + '   /   ' + cur[1];
    tela.setAttribute('aria-label', modelos[atual][0] + ' · ' + cur[1]);
    $('#voltar').hidden = !pilha.length;
  }
  function refazer(seletor) {
    const foco = document.activeElement,
      antes = tela.contains(foco) ? [foco.dataset.acao, foco.dataset.ir, foco.id] : null;
    menu();
    tela.innerHTML = configs[atual].render(ctx());
    // A página pública recebe só o contexto mínimo, nunca os dados dos exemplos.
    document.dispatchEvent(
      new CustomEvent('nimbo:amostra', {
        detail: {
          espaco: atual,
          pagina: paginas[atual],
          pago: !!estados.trabalho.pago,
          guardado: !!estados.trabalho.guardado,
        },
      }),
    );
    if (janela.open) return;
    const resultado = seletor && tela.querySelector(seletor);
    if (resultado) {
      // Se a ação virou uma explicação, o leitor deve encontrá-la antes de seguir.
      if (resultado.tabIndex < 0) resultado.tabIndex = -1;
      resultado.focus({ preventScroll: true });
      resultado.scrollIntoView({ block: 'center', behavior: 'instant' });
    } else if (antes) {
      const retorno = [...tela.querySelectorAll('button,input,select,[tabindex]')].find(
        (b) =>
          (antes[0] && b.dataset.acao === antes[0]) ||
          (antes[1] && b.dataset.ir === antes[1]) ||
          (antes[2] && b.id === antes[2]),
      );
      (retorno ?? tela).focus({ preventScroll: true });
    }
  }
  function exibir(k, id, historico = true, passo) {
    if (!configs[k] || !lista(k).some((p) => p[0] === id)) return;
    fechar();
    avisar('');
    const anterior = paginas[atual];
    const config = configs[atual];
    const posicao = config.posicao?.(estados[atual], anterior);
    const mudou = k !== atual || anterior !== id;
    if (historico && (mudou || (passo !== undefined && passo !== posicao))) {
      pilha.push([atual, anterior, posicao]);
      if (pilha.length > 60) pilha.shift();
    }
    if (mudou) config.sair?.(estados[atual], k === atual ? id : null);
    atual = k;
    paginas[k] = id;
    configs[k].entrar?.(estados[k], id, passo);
    topo();
    refazer();
    $('.area-f').scrollTop = 0;
    $('.janela-f').scrollTop = 0;
    $('#leitura').textContent = tela.getAttribute('aria-label');
    if (
      !document.body.classList.contains('ampliada') &&
      (innerWidth < 800 ||
        palco.getBoundingClientRect().top < document.querySelector('.topo').offsetHeight ||
        palco.getBoundingClientRect().top > innerHeight * 0.55)
    )
      palco.scrollIntoView({ block: 'start', behavior: 'instant' });
    tela.focus({ preventScroll: true });
  }
  function ir(id, passo) {
    exibir(atual, id, true, passo);
  }
  function abrirFicha(destino) {
    if (!ligado || !['guardar', 'versao', 'saldo'].includes(destino)) return;
    exibir('trabalho', destino === 'guardar' ? 'entrada' : 'clientes');
    if (!document.body.classList.contains('ampliada'))
      palco.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  function todosEspacos() {
    abrir('Escolha um dos nove espaços', mosaico(true));
  }
  function ampliar(sim, inicial = false) {
    const b = $('#ampliar');
    document.body.classList.toggle('ampliada', sim);
    palco.setAttribute('role', sim ? 'dialog' : 'region');
    if (sim) palco.setAttribute('aria-modal', 'true');
    else palco.removeAttribute('aria-modal');
    b.title = sim ? 'Sair da amostra ampliada' : 'Ampliar amostra';
    b.querySelector('span').textContent = sim ? 'Sair' : 'Ampliar';
    b.setAttribute('aria-label', b.title);
    b.setAttribute('aria-pressed', sim);
    b.querySelector('path').setAttribute(
      'd',
      sim ? 'M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5' : 'M4 9V4h5m6 0h5v5m0 6v5h-5M4 15v5h5',
    );
    // A ampliação mantém o teclado na amostra e impede ações na página coberta.
    for (const e of todos('body > header,body > footer,body > .pular,main > :not(.abertura),.trilhas-f'))
      e.inert = sim;
    if (!sim) b.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    if (!inicial) b.focus({ preventScroll: true });
  }
  function aparencia() {
    if (!ligado) return;
    const t = document.documentElement.dataset.tema;
    $('#aparencia').value = t;
    for (const m of todos('.marca-f')) m.src = t.endsWith('claro') ? 'nimbo.svg' : 'nimbo-escuro.svg';
    topo();
  }
  function zerar() {
    fechar();
    configs[atual].sair?.(estados[atual], null);
    for (const k of chaves) {
      estados[k] = configs[k].iniciar();
      paginas[k] = configs[k].inicio ?? lista(k)[0][0];
    }
    pilha.length = 0;
    exibir('trabalho', paginas.trabalho, false);
    avisar('Amostra reiniciada.');
  }
  function comando(a) {
    switch (a) {
      case 'ampliar':
        ampliar(!document.body.classList.contains('ampliada'));
        break;
      case 'todos':
        todosEspacos();
        break;
      case 'mais':
        abrir(
          modelos[atual][0] + ' · Todas as páginas',
          '<div class="grade-f">' +
            lista()
              .map(
                ([id, nome, i]) =>
                  '<button data-ir="' +
                  esc(id) +
                  '"' +
                  (id === paginas[atual] ? ' aria-current="page"' : '') +
                  '>' +
                  ico(i, 28) +
                  esc(nome) +
                  '</button>',
              )
              .join('') +
            '</div>',
        );
        break;
      case 'voltar':
        while (pilha.length) {
          const [k, id, passo] = pilha.pop();
          if (lista(k).some((p) => p[0] === id)) {
            exibir(k, id, false, passo);
            break;
          }
        }
        break;
      case 'reiniciar':
        abrir(
          'Recomeçar a amostra?',
          '<p>Isso descarta suas escolhas nos nove exemplos e retorna à Loja nova. Só a demonstração será reiniciada.</p><div class="confirmar-f"><button data-acao="fechar">Continuar explorando</button><button class="principal-f" data-f="zerar">Recomeçar</button></div>',
        );
        break;
      case 'zerar':
        zerar();
        break;
      case 'ajuda':
        abrir(
          'Experimente uma rotina',
          '<p>Esta é uma amostra do Nimbo, com algumas funções e dados fictícios. Nenhum arquivo pessoal é necessário. Cada espaço guarda seu ponto de parada enquanto esta página estiver aberta.</p><p>Em Trabalho, confira o PDF enviado. Depois, em Concursos, resolva uma questão e veja o que mudou. No celular, use Mais para abrir as demais páginas.</p><p>Recarregar ou recomeçar apaga as alterações da amostra.</p><button class="principal-f" data-f="todos">Escolher espaço →</button>',
        );
        break;
    }
  }
  function ligar(aplicarTema) {
    // A última ação e o menu devem continuar livres quando surgir uma confirmação.
    $('.area-f').append($('#retorno'));
    for (const k of chaves) {
      if (!configs[k]) throw new Error('Falta o espaço ' + k);
      estados[k] = configs[k].iniciar();
      paginas[k] = configs[k].inicio ?? lista(k)[0][0];
    }
    const pagina = qs.get('pagina');
    if (lista().some((p) => p[0] === pagina)) paginas[atual] = pagina;
    ligado = true;
    if (temas.includes(qs.get('tema'))) aplicarTema(qs.get('tema'));
    else aparencia();
    refazer();
    if (qs.get('ampliar') === '1') ampliar(true, true);
    $('#aparencia').onchange = (e) => aplicarTema(e.target.value, true);
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-acao],[data-ir],[data-espaco],[data-f]');
      if (!a || a.disabled || !a.closest('.abertura,#dialogo')) return;
      const d = a.dataset;
      if (d.f) comando(d.f);
      else if (d.espaco) exibir(d.espaco, paginas[d.espaco]);
      else if (d.ir) ir(d.ir);
      else if (d.acao === 'fechar') fechar();
      else configs[atual].agir(d.acao, ctx(a));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !janela.open && document.body.classList.contains('ampliada')) ampliar(false);
    });
    // O teclado do celular e a barra do navegador mudam a altura sem mudar o menu.
    const faixas = [365, 695, 800, 1080].map((n) => matchMedia('(min-width: ' + n + 'px)'));
    for (const faixa of faixas)
      faixa.addEventListener('change', () => {
        topo();
        menu();
      });
    const onda = $('#ondas');
    for (let i = 0; i < 28; i++) {
      const curva = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      curva.setAttribute(
        'd',
        'M0 ' +
          (310 + i * 5) +
          ' C180 ' +
          (470 - i * 9) +
          ' 260 ' +
          (25 + i * 11) +
          ' 725 283 S1180 ' +
          (560 - i * 16) +
          ' 1550 ' +
          (35 + 8 * i),
      );
      curva.setAttribute('stroke', 'url(#onda)');
      curva.setAttribute('opacity', '.36');
      onda.append(curva);
    }
  }
  return { aparencia, registrar: (k, cfg) => (configs[k] = cfg), ligar, abrirFicha };
})();
