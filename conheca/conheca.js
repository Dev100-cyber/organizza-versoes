/* Demonstrações locais, navegação e convite do Nimbo (spec 0299). */
(() => {
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- o topo ----------

  const topo = document.querySelector('[data-topo]');
  const marcaTopo = () => topo?.toggleAttribute('data-rolou', scrollY > 4);
  addEventListener('scroll', marcaTopo, { passive: true });
  marcaTopo();

  // ---------- o tema (Duo e Neon) ----------

  const botaoTema = document.querySelector('[data-alternar-tema]');
  const metaTema = document.querySelector('meta[name="theme-color"]');
  const imgsTema = [...document.querySelectorAll('[data-tema-img]')];
  const aplicaTema = (tema, salvar = false, aparencia) => {
    const escuro = tema === 'escuro';
    document.documentElement.dataset.modo = escuro ? 'escuro' : 'claro';
    document.documentElement.dataset.tema = aparencia || (escuro ? 'neon-escuro' : 'duo-claro');
    window.Nimbo?.aparencia();
    metaTema?.setAttribute('content', escuro ? '#0B0D1D' : '#F6F7FC');
    for (const img of imgsTema) {
      const novoSrc = escuro ? img.dataset.srcEscuro : img.dataset.srcClaro;
      if (novoSrc) img.setAttribute('src', novoSrc);
    }
    if (botaoTema) {
      const rotulo = escuro ? 'Usar modo claro' : 'Usar modo escuro';
      botaoTema.setAttribute('aria-label', rotulo);
      botaoTema.setAttribute('title', rotulo);
      botaoTema.setAttribute('aria-pressed', String(escuro));
    }
    if (salvar) {
      try { localStorage.setItem('nimbo.site.tema', document.documentElement.dataset.tema); } catch { /* segue sem salvar */ }
    }
  };
  const temaInicial = document.documentElement.dataset.modo
    || (matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro');
  aplicaTema(temaInicial, false, document.documentElement.dataset.tema);
  botaoTema?.addEventListener('click', () => {
    const modo = document.documentElement.dataset.modo === 'escuro' ? 'claro' : 'escuro';
    const familia = document.documentElement.dataset.tema.split('-')[0];
    aplicaTema(modo, true, familia + '-' + modo);
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    try { if (localStorage.getItem('nimbo.site.tema')) return; } catch { /* segue o sistema */ }
    aplicaTema(e.matches ? 'escuro' : 'claro', false);
  });

  // ---------- menu mobile ----------

  const menuBtn = document.querySelector('[data-menu-btn]');
  const menuDrawer = document.querySelector('[data-menu-drawer]');
  if (menuBtn && menuDrawer) {
    const fechaMenu = (devolverFoco = false) => {
      menuDrawer.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Abrir menu');
      if (devolverFoco) menuBtn.focus();
    };
    const abreMenu = () => {
      menuDrawer.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.setAttribute('aria-label', 'Fechar menu');
    };
    // Recolher o painel ao voltar para o menu de computador ou sair pelo teclado.
    matchMedia('(min-width: 1024px)').addEventListener('change', e => {
      if (e.matches) fechaMenu(false);
    });
    topo.addEventListener('focusout', e => {
      if (e.relatedTarget && !topo.contains(e.relatedTarget)) fechaMenu(false);
    });
    menuBtn.addEventListener('click', () => (menuDrawer.hidden ? abreMenu() : fechaMenu(false)));
    for (const link of menuDrawer.querySelectorAll('a')) {
      link.addEventListener('click', () => fechaMenu(false));
    }
    document.addEventListener('click', (e) => {
      if (!menuDrawer.hidden && !topo?.contains(e.target)) fechaMenu(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menuDrawer.hidden) fechaMenu(true);
    });
  }

  // O exemplo só avança por escolha do visitante, inclusive com movimento reduzido.
  const historia = document.querySelector('[data-historia]');
  if (historia) {
    const arte = historia.querySelector('.arte');
    const arcos = arte.querySelector('.arcos');
    for (let n = 0; n < 24; n++) {
      const traco = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      traco.setAttribute('d', `M0 ${342+n*1.7} C235 ${325-n*5} 284 ${29+n*18} 466 ${170+n*3.4} S695 ${11+n*14} 790 ${55+n*8}`);
      traco.setAttribute('opacity', String(.08 + n * .012));
      arcos.append(traco);
    }

    const cenas = ['entrada', 'guardado', 'enviado'];
    const trechos = historia.querySelectorAll('[data-cena]');
    let etapa = 0;
    const avancar = historia.querySelector('[data-avancar]');
    const refazer = historia.querySelector('[data-refazer]');
    const abrirLoja = historia.querySelector('[data-abrir-loja]');
    function mostrarEtapa(indice) {
      etapa = indice;
      arte.dataset.etapa = String(etapa);
      for (const trecho of trechos) trecho.hidden = trecho.dataset.cena !== cenas[etapa];
      refazer.hidden = etapa === 0;
      // No momento do registro só a versão 2 está disponível. A revisão 3 vem depois.
      arte.querySelector('[data-recente]').hidden = etapa === 1;
      arte.querySelector('[data-marca-envio]').hidden = etapa === 1;
      abrirLoja.hidden = etapa === 1;
    }
    avancar.addEventListener('click', () => {
      if (etapa === cenas.length - 1) abrirLoja.click();
      else mostrarEtapa(etapa + 1);
    });
    refazer.addEventListener('click', () => {
      mostrarEtapa(0);
      avancar.focus({ preventScroll: true });
    });
  }


  // Os dois grupos de abas usam as mesmas teclas, inclusive com foco circular.
  function instalarAbas(botoes, ativar) {
    botoes.forEach((botao, indice) => {
      botao.addEventListener('click', () => ativar(botao, false));
      botao.addEventListener('keydown', evento => {
        const destino = {
          ArrowRight: indice + 1, ArrowLeft: indice - 1, Home: 0, End: botoes.length - 1,
        }[evento.key];
        if (destino === undefined) return;
        evento.preventDefault();
        ativar(botoes[(destino + botoes.length) % botoes.length], true);
      });
    });
  }

  // Cada exemplo preserva a resposta enquanto o visitante compara os espaços.
  const espacos = document.getElementById('exemplos');
  if (espacos) {
    const opcoes = [...espacos.querySelectorAll('[data-escolher-espaco]')];
    const paineis = espacos.querySelectorAll('[data-painel-espaco]');
    instalarAbas(opcoes, (ativa, focar) => {
      for (const opcao of opcoes) {
        opcao.setAttribute('aria-selected', String(opcao === ativa));
        opcao.tabIndex = opcao === ativa ? 0 : -1;
      }
      for (const painel of paineis) {
        painel.hidden = painel.dataset.painelEspaco !== ativa.dataset.escolherEspaco;
      }
      if (focar) ativa.focus();
    });

    const outro = opcoes.find(b => b.dataset.escolherEspaco === 'outro');
    espacos.querySelector('[data-personalizar]').addEventListener('click', () => {
      outro.click();
      outro.focus({ preventScroll: true });
      outro.scrollIntoView({ block: 'start', behavior: reduzir.matches ? 'instant' : 'smooth' });
    });

    // A prévia de Outro só altera o texto visível. Nada é enviado ao espaço de quem visita.
    const livre = espacos.querySelector('[data-painel-espaco="outro"]');
    const rotinas = {
      ceramica: ['Oficina de cerâmica', 'Turma de sábado', 'Encontro', 'Esmaltação', 'Queima', 'Sábado, 10h', 'Referências', '3 notas'],
      viagem: ['Férias', 'Destino · Paraty', 'Passeio', 'Centro histórico', 'Saída', 'Sexta, 8h', 'Roteiro', '2 notas'],
      leitura: ['Clube de leitura', 'Livro · A moreninha', 'Encontro', 'Capítulos 1 a 3', 'Discussão', 'Terça, 19h', 'Perguntas', '5 notas'],
    };
    const campos = livre.querySelectorAll('.modelo-titulo small, .modelo-titulo strong, .modelo-linha span, .modelo-linha b');
    const botoes = livre.querySelectorAll('[data-rotina]');
    for (const botao of botoes) {
      botao.addEventListener('click', () => {
        for (const item of botoes) item.setAttribute('aria-pressed', String(item === botao));
        campos.forEach((campo, i) => { campo.textContent = rotinas[botao.dataset.rotina][i]; });
      });
    }

    for (const botao of espacos.querySelectorAll('[data-experimentar]')) {
      const resposta = document.getElementById(botao.getAttribute('aria-controls'));
      const enunciado = resposta.previousElementSibling;
      const acao = botao.textContent;
      botao.addEventListener('click', () => {
        const abrir = resposta.hidden;
        resposta.hidden = !abrir;
        enunciado.hidden = abrir;
        botao.setAttribute('aria-expanded', String(abrir));
        botao.textContent = abrir ? 'Voltar ao exemplo' : acao;
      });
    }
  }

  const situacoes = document.querySelectorAll('[data-situacao]');
  const casos = document.querySelectorAll('[data-caso]');
  for (const botao of situacoes) {
    botao.addEventListener('click', () => {
      for (const outro of situacoes) outro.setAttribute('aria-pressed', String(outro === botao));
      for (const caso of casos) caso.hidden = caso.dataset.caso !== botao.dataset.situacao;
    });
  }

  // ---------- 2. a adoção: os pares ----------

  // Passar por um item da pasta de hoje acende para onde ele foi, e o contrário.
  const pares = document.querySelector('[data-pares]');
  if (pares) {
    const itens = [...pares.querySelectorAll('li[data-par]')];
    const acende = (par) => {
      pares.toggleAttribute('data-par-ativo', !!par);
      for (const li of itens) li.toggleAttribute('data-aceso', !!par && li.dataset.par === par);
    };
    for (const li of itens) {
      li.addEventListener('pointerenter', () => acende(li.dataset.par));
      li.addEventListener('pointerleave', () => acende(null));
    }
  }

  // O roteiro detalhado só ocupa espaço quando pedido. Links salvos e a
  // atalhos internos continuam abrindo a seção e o grupo de arquivos corretos.
  const guia = document.getElementById('guia');
  const revelarGuia = () => {
    const alvo = document.getElementById(location.hash.slice(1));
    if (alvo && guia.contains(alvo) && alvo !== guia) guia.open = true;
  };
  revelarGuia();
  addEventListener('hashchange', revelarGuia);

  // ---------- 3. o app por dentro ----------

  const app = document.querySelector('[data-app]');
  const moldura = document.querySelector('[data-moldura]');
  const abas = [...document.querySelectorAll('[data-aba]')];
  const legendas = [...document.querySelectorAll('[data-legenda]')];
  if (app && moldura) {
    const telas = app.querySelectorAll('[data-tela]');
    const contexto = document.getElementById('cliente-contexto');
    const lista = document.getElementById('cliente-lista');
    const descricao = document.getElementById('descricao-vista');
    const vistas = app.querySelectorAll('[data-vista-cliente]');
    const dicaContexto = descricao.textContent;

    // A lista resume os mesmos cartões, inclusive a versão que foi enviada.
    for (const cartao of contexto.querySelectorAll('[data-arquivo-cliente]')) {
      const grupo = cartao.closest('details');
      const linha = document.createElement('li');
      linha.className = 'cli-grupo';
      if (cartao.hasAttribute('data-recibo-saldo')) {
        linha.dataset.reciboSaldo = '';
        linha.hidden = true;
      }
      linha.style.setProperty('--tipo', grupo.style.getPropertyValue('--tipo'));
      const info = document.createElement('span');
      info.className = 'cli-grupo__info';
      const arquivo = document.createElement('b');
      arquivo.textContent = cartao.querySelector('code').textContent;
      const pasta = document.createElement('i');
      pasta.textContent = cartao.parentElement.dataset.pasta;
      info.append(arquivo, pasta);
      const estado = document.createElement('span');
      estado.className = 'selo';
      estado.textContent = cartao.querySelector('.cli-detalhe').textContent;
      linha.append(grupo.querySelector('.cli-grupo__pasta').cloneNode(true), info, estado);
      lista.append(linha);
    }
    const previas = document.querySelectorAll('[data-previa]');
    const nomes = [...document.querySelectorAll('[data-nome-pdf]')].map(elemento => ({
      elemento, titulo: elemento.textContent,
    }));
    for (const botao of previas) botao.addEventListener('click', () => apresentarVista(botao.dataset.previa));

    function apresentarVista(modo) {
      for (const botao of previas) botao.setAttribute('aria-pressed', String(botao.dataset.previa === modo));
      for (const { elemento, titulo } of nomes) {
        elemento.textContent = modo === 'lista' ? elemento.dataset.nomePdf : titulo;
      }
      const emLista = modo === 'lista';
      lista.hidden = !emLista;
      contexto.hidden = emLista;
      descricao.textContent = emLista ? 'Nome do arquivo, pasta e detalhes.' : dicaContexto;
      for (const vista of vistas) {
        vista.setAttribute('aria-pressed', String(vista.dataset.vistaCliente === modo));
      }
    }
    for (const vista of vistas) {
      vista.addEventListener('click', () => apresentarVista(vista.dataset.vistaCliente));
    }
    let ultimaLargura = -1;
    let ultimaAltura = -1;
    let quadroResize = 0;
    const aplicaLargura = () => {
      quadroResize = 0;
      const l = moldura.clientWidth;
      if (!l) return;
      // No celular a própria tela ativa define a altura. Reduzir toda a
      // janela para caber nessa largura tornaria os nomes ilegíveis.
      const estreito = l < 1040;
      app.toggleAttribute('data-estreito', estreito);
      // A ficha pode crescer com vários grupos abertos. A escala só altera a pintura.
      const altura = !estreito && app.dataset.telaAtiva === 'cliente' ? app.offsetHeight : 780;
      if (l === ultimaLargura && altura === ultimaAltura) return;
      ultimaLargura = l;
      ultimaAltura = altura;
      moldura.style.aspectRatio = estreito ? 'auto' : '1280 / ' + altura;
      moldura.style.setProperty('--k', String(estreito ? 1 : l / 1280));
    };
    const agendaAjuste = () => {
      if (quadroResize) return;
      quadroResize = requestAnimationFrame(aplicaLargura);
    };
    const tamanhoDaJanela = new ResizeObserver(agendaAjuste);
    tamanhoDaJanela.observe(moldura);
    tamanhoDaJanela.observe(app);
    aplicaLargura();

    const escolhe = (nome, foca = false) => {
      if (!abas.some(aba => aba.dataset.aba === nome)) return;
      for (const aba of abas) {
        const sim = aba.dataset.aba === nome;
        aba.setAttribute('aria-selected', String(sim));
        aba.tabIndex = sim ? 0 : -1;
        if (sim && foca) aba.focus({ preventScroll: true });
      }
      app.dataset.telaAtiva = nome;
      for (const tela of telas) tela.hidden = tela.dataset.tela !== nome;
      app.dataset.espacoAtivo = nome === 'concursos' ? 'concursos' : 'trabalho';
      for (const l of legendas) l.hidden = l.dataset.legenda !== nome;
      agendaAjuste();
    };
    escolhe(app.dataset.telaAtiva);
    instalarAbas(abas, (aba, focar) => escolhe(aba.dataset.aba, focar));
    const grupos = [...contexto.querySelectorAll('[data-grupo-cliente]')];
    function mostrarGrupo(nome) {
      for (const grupo of grupos) grupo.open = grupo.dataset.grupoCliente === nome;
      agendaAjuste();
    }
    function abrirContexto() {
      if (location.hash !== '#cliente-contexto') return;
      escolhe('cliente');
      apresentarVista('contexto');
      mostrarGrupo('orcamento');
      // Um link direto pode chegar antes da fonte e da medição da janela no celular.
      document.fonts.ready.then(() => requestAnimationFrame(() => {
        if (location.hash !== '#cliente-contexto' || app.dataset.telaAtiva !== 'cliente') return;
        const alvo = app.hasAttribute('data-estreito') ? app.querySelector('.cli-arquivos') : moldura;
        alvo.scrollIntoView({ block: 'start' });
      }));
    }
    if (document.readyState === 'complete') abrirContexto();
    else addEventListener('load', abrirContexto, { once: true });
    addEventListener('hashchange', abrirContexto);
    for (const btn of document.querySelectorAll('[data-ir-vitrine]')) {
      btn.addEventListener('click', () => {
        guia.open = true;
        aplicaLargura();
        escolhe(btn.dataset.irVitrine, true);
        const grupo = btn.dataset.destinoGrupo;
        if (grupo) {
          // A cobrança leva ao comprovante. Na abertura, manter a vista escolhida pela pessoa.
          if (!btn.closest('[data-historia]')) apresentarVista('contexto');
          mostrarGrupo(grupo);
        }
        const alvo = grupo && !contexto.hidden ? grupos.find(g => g.open)?.querySelector('summary') : null;
        const destino = grupo && app.hasAttribute('data-estreito') ? alvo || lista : document.getElementById('dentro');
        if (destino !== document.getElementById('dentro')) {
          if (!alvo) destino.tabIndex = -1;
          destino.focus({ preventScroll: true });
        }
        destino.scrollIntoView({ behavior: reduzir.matches ? 'instant' : 'smooth', block: 'start' });
      });
    }
  }

  // A comparação e o guia são leituras da mesma ficha. O sinal no PDF é histórico.
  const mostrar = (seletor, texto) => {
    for (const item of document.querySelectorAll(seletor)) {
      if (item.textContent !== texto) item.textContent = texto;
    }
  };
  document.addEventListener('nimbo:amostra', ({ detail: { espaco, pago, guardado } }) => {
    const escolha = document.querySelector('#cartas [aria-current] b');
    if (escolha) {
      for (const link of document.querySelectorAll('[data-comecar]')) {
        link.href = '/#modelo=' + encodeURIComponent(espaco);
      }
      mostrar('.continuar-demo', espaco === 'outro' ? 'Criar meu espaço' : 'Começar em ' + escolha.textContent);
    }
    const saldo = pago ? 'R$ 0' : 'R$ 9.200';
    const recebido = pago ? 'R$ 18.400' : 'R$ 9.200';
    const passo = !guardado ? 'Guardar comprovante' : pago ? 'Pagamento conferido' : 'Conferir recebimento';
    const comprovante = guardado ? 'Comprovante na pasta do projeto.' : 'Comprovante na Entrada.';
    mostrar('[data-situacao=saldo]', pago ? 'Saldo quitado' : 'Conferir saldo');
    mostrar('[data-caso=saldo] strong', recebido + ' recebidos · ' + saldo + ' de saldo');
    mostrar('[data-caso=saldo] span', comprovante + (pago ? ' Recebimento confirmado.' : ' Recebimento a confirmar.'));
    const resolvido = pago && guardado;
    mostrar('[data-foco-loja]', resolvido ? '✓' : '1');
    mostrar('[data-foco-resumo]', resolvido ? '1 projeto pede você hoje' : '2 projetos pedem você hoje');
    mostrar('[data-foco-contagem]', resolvido ? '1 em foco, de 5' : '2 em foco, de 5');
    mostrar('[data-status-loja]', pago ? 'Saldo quitado' : 'Sinal recebido');
    mostrar('[data-rotulo-saldo]', pago ? 'Saldo quitado' : 'Saldo em aberto');
    mostrar('[data-legenda-saldo]', pago ? 'Quitado' : 'Em aberto');
    mostrar('[data-saldo]', saldo);
    mostrar('[data-recebido]', recebido);
    mostrar('[data-passo-saldo]', passo);
    mostrar('[data-situacao-saldo]', !guardado ? 'Na Entrada' : pago ? 'Concluído' : 'Em aberto');
    mostrar('#resultado-clientes', (pago ? 'Saldo quitado. ' : saldo + ' em aberto. ') + comprovante);
    mostrar('.cli-ok', saldo + (pago ? ' de saldo · Quitado' : ' em aberto'));
    for (const item of document.querySelectorAll('[data-recibo-saldo]')) item.hidden = !guardado;
    const contar = seletor => String(document.querySelectorAll(seletor + ' [data-arquivo-cliente]:not([hidden])').length);
    mostrar('[data-total-arquivos]', contar('#cliente-contexto'));
    mostrar('[data-grupo-cliente=pagamento] summary small', contar('[data-grupo-cliente=pagamento]'));
  });
  for (const botao of document.querySelectorAll('[data-abrir-ficha]')) {
    botao.addEventListener('click', () => window.Nimbo.abrirFicha(botao.dataset.abrirFicha));
  }

  document.querySelector('[data-oficina]')?.addEventListener('click', () => {
    document.querySelector('#cartas [data-espaco=marcenaria]')?.click();
  });
  window.Nimbo?.ligar((tema, escolha) => aplicaTema(tema.split('-')[1], escolha, tema));

  // ---------- 4. o convite em modal (specs 0147 e 0299) ----------
  const modal = document.querySelector('[data-convite-modal]');
  if (modal && typeof modal.showModal === 'function') {
    const ENVIO = 'https://docs.google.com/forms/d/e/1FAIpQLSepyDrJO37RKZ0zxdpPHEn-aTGBo5G7R-Lo_7ZwaOTp64ZHNw/formResponse';
    const form = modal.querySelector('[data-convite-form]');
    const feito = modal.querySelector('[data-convite-feito]');
    const outro = form.querySelector('[name=outro]');
    const email = form.querySelector('[name=email]');
    const opcoes = form.querySelector('fieldset');
    const enviar = form.querySelector('[type=submit]');
    const falha = form.querySelector('[data-convite-erro]');
    const validar = (campo, recado) => {
      campo.setAttribute('aria-invalid', String(Boolean(recado)));
      document.getElementById(campo.getAttribute('aria-describedby')).textContent = recado;
    };
    const mostrarResultado = (pronto) => {
      form.hidden = pronto;
      feito.hidden = !pronto;
      const titulo = (pronto ? feito : form).querySelector('h2');
      modal.setAttribute('aria-labelledby', titulo.id);
      if (modal.open) (pronto ? titulo : email).focus();
    };
    for (const a of document.querySelectorAll('[data-convite]')) {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        modal.showModal();
        mostrarResultado(!feito.hidden);
      });
    }
    for (const b of modal.querySelectorAll('[data-convite-fechar]')) b.addEventListener('click', () => modal.close());
    modal.querySelector('[data-convite-rever]').addEventListener('click', () => mostrarResultado(false));
    modal.addEventListener('click', (e) => {
      if (e.target !== modal) return;
      const caixa = modal.getBoundingClientRect();
      if (e.clientX < caixa.left || e.clientX > caixa.right || e.clientY < caixa.top || e.clientY > caixa.bottom) modal.close();
    });
    opcoes.addEventListener('change', (e) => {
      outro.hidden = e.target.value !== 'outro';
      validar(opcoes, '');
      validar(outro, '');
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (enviar.disabled) return;
      const dados = new FormData(form);
      const endereco = email.value.trim();
      const escolha = dados.get('oque');
      const interesse = escolha === 'outro' ? outro.value.trim() : escolha;
      const valido = email.validity.valid && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(endereco);
      falha.textContent = '';
      form.querySelector('[data-formulario-externo]').hidden = true;
      validar(email, valido ? '' : 'Escreva um e-mail válido para receber o convite.');
      validar(opcoes, !escolha ? 'Escolha o que você quer organizar.' : '');
      if (escolha === 'outro') validar(outro, interesse ? '' : 'Descreva o que você quer organizar.');
      if (!valido) return email.focus();
      if (!escolha) return opcoes.querySelector('input').focus();
      if (!interesse) return outro.focus();

      // O formulário externo lista profissões. As áreas da página cabem na opção aberta já existente.
      const corpo = new URLSearchParams({
        emailAddress: endereco,
        'entry.285340433': dados.get('nome').trim(),
        'entry.584284710': '__other_option__',
        'entry.584284710.other_option_response': interesse,
      });
      for (const campo of form.querySelectorAll('input, button')) campo.disabled = true;
      enviar.textContent = 'Enviando…';
      const envio = new AbortController();
      const limite = setTimeout(() => envio.abort(), 12000);
      try {
        // Com no-cors o navegador não permite confirmar se o Google gravou o pedido.
        await fetch(ENVIO, { method: 'POST', mode: 'no-cors', body: corpo, signal: envio.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
        mostrarResultado(true);
      } catch {
        falha.textContent = 'Não conseguimos confirmar o envio. Suas respostas continuam aqui. Confira seu e-mail antes de tentar novamente.';
        form.querySelector('[data-formulario-externo]').hidden = false;
      } finally {
        clearTimeout(limite);
        for (const campo of form.querySelectorAll('input, button')) campo.disabled = false;
        enviar.textContent = 'Pedir meu convite';
      }
    });
  }
})();
