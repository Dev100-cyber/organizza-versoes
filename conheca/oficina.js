'use strict';
(() => {
  const { Nimbo } = window;
  // Cada figura tem definições próprias para poder aparecer na ficha e na ampliação ao mesmo tempo.
  let serie = 0;
  const repetir = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const madeira = () => {
    const p = 'ofMadeira' + ++serie;
    const cor = (n) => `url(#${p}${n})`;
    const grad = (n, a, b) =>
      `<linearGradient id="${p}${n}" x2="1" y2=".24"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    return `<svg class="of-arte" viewBox="0 0 420 232" role="img" aria-label="Bancada de freijó com cuba à direita, 2,40 m de frente por 62 cm de profundidade">
    <defs>
      ${grad('t', '#fffef8', '#d5d2c7')}${grad('f', '#dfab73', '#b07744')}${grad('l', '#6e4024', '#ad743f')}
      ${grad('p', '#e2b887', '#ad7748')}${grad('b', '#2f302d', '#121617')}${grad('v', '#365d44', '#96bd81')}
      <pattern id="${p}r" width="5" height="98" patternUnits="userSpaceOnUse"><rect width="5" height="98" fill="#815336"/><rect width="3.5" height="98" fill="${cor('f')}"/><path d="M1 0v98" stroke="#fdd6ab" opacity=".48"/></pattern>
      <filter id="${p}s" x="-25%" y="-100%" width="150%" height="300%"><feGaussianBlur stdDeviation="7"/></filter>
    </defs>
    <path filter="url(#${p}s)" d="M45 155l241 42 83-38-225-38z" fill="#20121e" opacity=".29"/>
    <g stroke-linejoin="round">
      <path d="M59 137l225 42 62-36v19l-61 35-226-42z" fill="#3a2b22"/>
      <path d="M52 71l239 43 60-38v73l-60 37-239-43z" fill="${cor('l')}"/>
      <g transform="matrix(1 .18 0 1 52 72)">
        <rect width="239" height="71" fill="#402b1d"/>
        ${repetir(3, (i) => `<g transform="translate(0 ${i * 22.4 + 4})"><rect width="71" height="20.8" rx=".8" fill="${cor('p')}"/><path d="M1 .6h69" stroke="#f1c092"/><path d="M22 4h26v1H22z" fill="#4a392c"/></g>`)}
        <rect x="73" width="166" y="4" height="65.6" fill="${cor('r')}"/>
        <path d="M73 5h165M72 70h166" stroke="#deb17e" stroke-width=".7"/>
        <path d="M72 0v71m54-67v66m57-66v66" stroke="#623e20" stroke-width="1.2"/>
        <rect y="-.5" width="239" height="6" fill="#140f10" opacity=".18"/>
      </g>
      <path d="M48 63l242 43 64-37v10l-64 38-242-44z" fill="#c2bbac"/>
      <path d="M48 63l242 43v11L48 73z" fill="#efebe1"/>
      <path d="M48 63l64-37 242 43-64 37z" stroke="#e9e3d6" fill="${cor('t')}"/>
      <path d="M49 64l241 43 64-37" fill="none" stroke="white"/>
      <path d="M141 44c7-4 18-1 33-6l12 2m-66 35 16-8 16-2 6-9 26-6m103 52 6-8 25-9 12-10" fill="none" stroke="#afa796" opacity=".43"/>
      <path d="M221 78l38-22 63 11-37 23z" fill="#9a9b91" stroke="#fff"/>
      <path d="M225 77l35-19 58 10-34 19z" fill="#363b38"/>
      <path d="M229 78l32-12 43 8-20 13z" fill="#555f5b"/>
      <path d="M281 60V40c0-15 15-13 15-4v7" fill="none" stroke="#363c3c" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M280 60V40c0-15 15-13 15-4v7" fill="none" stroke="#b3bdc2" stroke-width=".8" />
      <ellipse cx="281" cy="60" rx="4" ry="1.4" fill="#424848"/>
      <g transform="translate(126 46)"><ellipse cy="2" rx="23" ry="6" opacity=".12"/>
        <path d="M0-7q-21-15-13-33M0-5q23-22 17-37M0-9l-4-29M-2-11l-24-17" fill="none" stroke="#436742" stroke-width="1.5"/>
        ${[
          [-20, -19, -60],
          [-8, -33, -25],
          [9, -22, 39],
          [16, -32, 58],
          [-14, -27, -90],
          [2, -17, 18],
          [-1, -29, 25],
        ]
          .map(
            ([x, y, r]) =>
              `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 4q-11-9 0-19Q9-6 0 4" fill="${cor('v')}"/>`,
          )
          .join('')}
        <path d="M-12-15Q-12 1-7 1Q0 4 7 1Q12 0 12-15Z" fill="${cor('b')}"/><ellipse cy="-15" rx="12" ry="2.5" fill="#68635c"/>
      </g>
      <g transform="translate(161 58)"><ellipse rx="17" ry="6" fill="#bd996d"/><path d="M-17-3q17-5 34 0-4 13-17 10T-17-3" fill="#a67849"/><ellipse cy="-3" rx="17" ry="5" fill="#83522c"/><circle cx="-9" cy="-4" r="5" fill="#dba039"/><circle cx="3" cy="-7" r="6" fill="#acbd50"/><circle cx="9" cy="-3" r="4" fill="#e9aa33"/><circle cx="-1" cy="-2" r="5" fill="#edc050"/></g>
    </g>
    <g stroke="currentColor" fill="none" stroke-width="1" opacity=".68"><path d="M49 153v22m237 24v22M42 168l250 45M46 163l6 10m231 35l6 10M46 61l-16-9m78-28-14-9M29 59l76-44M30 51l9 7m55-44 9 7"/></g>
    <g fill="currentColor" text-anchor="middle" font-size="15" font-weight="600"><text transform="translate(163 208) rotate(10)">2,40 m</text><text transform="translate(61 29) rotate(-30)">62 cm</text></g></svg>`;
  };
  const planta = (v = 4) => {
    const p = 'ofPlanta' + ++serie,
      largura = v === 3 ? 78 : 120,
      x = 179 - largura / 2;
    return `<svg class="of-arte" viewBox="0 0 420 232" role="img" aria-label="Planta térrea da Casa do lago, versão ${v}, abertura da sala para o deck de ${v === 3 ? '2,40' : '3,60'} m">
    <defs><pattern id="${p}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 2h6" stroke="currentColor" opacity=".35"/></pattern></defs>
    <g stroke="currentColor" stroke-width="1" fill="none" stroke-linejoin="round">
      <path d="M40 32v161m334-161v161M44 26h322m-322 176h322M39 29l8-8m314 8 8-8M39 206l8-8m314 8 8-8" opacity=".6"/>
      <rect x="54" y="38" width="306" height="151" rx="1" fill="var(--papel)"/>
      <path d="M94 173h166v37H94z" fill="url(#${p})"/>
      <rect x="78" y="49" width="163" height="107" rx="2" fill="var(--suave)" stroke="none" opacity=".55"/>
      <g stroke-width="5" stroke-linecap="square">
        <path d="M${x} 173H54V38h306v135H${x + largura}M265 38v59m0 25v51m0-94h53m24 0h18M127 38v40m0 22v15H54"/>
      </g>
      <path d="M127 78h-22a22 22 0 0 0 22 22m138 22h25a25 25 0 0 0-25-25m53-18V55a24 24 0 0 1 24 24" opacity=".75"/>
      <path d="M64 47h48v12H76v40H64zM67 65v18h6V65z"/><circle cx="94" cy="53" r="4"/><circle cx="105" cy="53" r="4"/>
      <path d="M167 49v21h67V49zM168 65h65M191 49v16m20-16v16"/><rect x="182" y="83" width="36" height="17" rx="6"/>
      <circle cx="107" cy="141" r="17"/><circle cx="107" cy="119" r="5"/><circle cx="107" cy="163" r="5"/><circle cx="85" cy="141" r="5"/><circle cx="129" cy="141" r="5"/>
      <path d="M297 104h52v45h-52zM338 104v45m1-42h8v18h-8zm0 22h8v18h-8zM286 42v33m-15-28h11v23h-11zm58 43h15v10h-15zm0 63h15v10h-15z"/>
      <ellipse cx="308" cy="53" rx="8" ry="10"/>
      <path d="M53 119v36m90-117h24m31 0h38m94 135h-42" stroke="var(--papel)" stroke-width="6"/>
      <path d="M53 119v36m90-117h24m31 0h38m94 135h-42" stroke-width="2"/>
      <g stroke="var(--acao)" stroke-width="2"><path d="M${x} 170h${largura / 2}v3m0 3h${largura / 2}M${x} 182v9m${largura} 0v-9M${x} 187h${largura}"/></g>
      <g fill="currentColor" font-size="12" stroke="none" font-weight="550"><text x="195" y="18" text-anchor="middle">9,20 m</text><text transform="translate(25 120) rotate(-90)" text-anchor="middle">4,05 m</text>
      <text x="202" y="139" text-anchor="middle">Sala</text><text x="312" y="97" text-anchor="middle">Suíte</text><text x="179" y="226" font-size="15" fill="var(--acao)" text-anchor="middle">${v === 3 ? '2,40' : '3,60'} m</text></g>
      <path d="M382 58l6-18 6 18-6-5z" fill="currentColor"/><text x="388" y="33" font-size="11" stroke="none" fill="currentColor" text-anchor="middle">N</text>
      <g opacity=".54">${[
        [381, 90, 11],
        [392, 138, 15],
        [381, 155, 12],
        [64, 196, 9],
        [76, 201, 11],
      ]
        .map(
          ([a, b, r]) =>
            `<circle cx="${a}" cy="${b}" r="${r}"/><circle cx="${a}" cy="${b}" r="${r - 3}"/><path d="M${a - 3} ${b}h6m-3-3v6"/>`,
        )
        .join('')}</g>
    </g></svg>`;
  };
  const paginas = [
    ['hoje', 'Hoje', 'sol'],
    ['entrada', 'Entrada', 'entrada'],
    ['projetos', 'Projetos', 'projetos'],
    ['clientes', 'Clientes', 'clientes'],
    ['calendario', 'Calendário', 'calendario'],
    ['arquivos', 'Arquivos', 'arquivos'],
  ];
  const perfis = {
    marcenaria: {
      cliente: 'Família Duarte',
      projeto: 'Varanda gourmet',
      foto: 'bancada',
      imagem: 'Referência da bancada',
      etapa: 'Produção',
      agenda: 'Montagem',
      dias: ['Sexta', 'Sábado'],
      horas: ['8h', '9h30'],
      entrada: 'Detalhe da cuba',
      pasta: 'Medidas',
      tarefa: 'Conferir medidas',
      detalhe: 'Bancada em freijó',
      concluida: 'Medidas conferidas',
      rodape: 'Bancada de 2,40 m × 62 cm',
      proximo: 'Acompanhe a montagem pelo Calendário.',
      arte: madeira,
      revisar: 'Concluir conferência',
      desfazer: 'Reabrir conferência',
      origem: 'Indicação',
      etapas: ['Aprovação', 'Contrato e sinal', 'Produção', 'Montagem', 'Entregue'],
    },
    arquitetura: {
      cliente: 'Estúdio Prado',
      projeto: 'Casa do lago',
      foto: 'casa',
      imagem: 'Referência da fachada',
      etapa: 'Anteprojeto',
      agenda: 'Apresentação',
      dias: ['Quinta', 'Sexta'],
      horas: ['14h', '15h30'],
      entrada: 'Notas da visita',
      pasta: 'Levantamento',
      tarefa: 'Comparar versões',
      detalhe: 'Planta do térreo',
      concluida: 'Envio da v4 registrado',
      rodape: 'Acesso da sala ao deck',
      proximo: 'Apresente a planta na reunião com o estúdio.',
      arte: planta,
      revisar: 'Marcar v4 como enviada',
      desfazer: 'Desfazer envio da v4',
      origem: 'Site',
      etapas: ['Briefing', 'Estudo preliminar', 'Anteprojeto', 'Executivo', 'Aprovação legal'],
    },
  };
  const btn = (id, texto, classe = '') =>
    `<button type="button" data-acao="of-${id}" class="of-btn ${classe}">${texto}</button>`;
  const ir = (pag, texto, classe = '') =>
    `<button type="button" data-ir="${pag}" class="of-btn ${classe}">${texto}</button>`;
  const selos = (texto, ok = false) =>
    `<span class="of-selo${ok ? ' of-sim' : ''}">${ok ? '✓ ' : ''}${texto}</span>`;
  const linha = (ico, icone, titulo, sub, ação, id, sinal = '›') =>
    `<button type="button" class="of-linha" data-${ação}="${id}">${ico(icone, 28)}<span><b>${titulo}</b><small>${sub}</small></span><span class="of-fim" aria-hidden="true">${sinal}</span></button>`;
  for (const [chave, m] of Object.entries(perfis)) {
    const arq = chave === 'arquitetura';
    const data = (s) => m.dias[+s.adiado] + ', ' + m.horas[+s.adiado];
    const anotado = (s) => (s.feito ? m.concluida : arq ? 'v4 em revisão' : 'Conferência pendente');
    const status = arq
      ? 'v3 enviada · Confira o novo acesso ao deck.'
      : 'Confira o recorte da cuba antes da montagem.';
    const imagem = () => `<img class="of-foto" src="amostra-${m.foto}.webp" alt="${m.imagem}">`;
    const atuar = (s) =>
      s.feito ? ir('calendario', 'Ver compromisso', 'of-forte') : btn('rever', m.tarefa, 'of-forte');
    const menuCTA = (s, emProjetos) => {
      // A mesma ficha aparece no Hoje e em Projetos. O próximo destino depende de onde a pessoa está.
      const secundario = s.feito
        ? btn('rever', arq ? 'Rever versões' : 'Rever medidas')
        : emProjetos
          ? ir('clientes', 'Ver cliente')
          : ir('projetos', 'Abrir projeto');
      return `<div class="of-botoes">${atuar(s)}${secundario}</div>`;
    };
    const cartao = (s, ico) => `<div class="of-caixa of-faixa">
      ${linha(ico, 'calendario', m.agenda, data(s), 'ir', 'calendario')}
      ${linha(ico, 'entrada', s.guardado ? 'Entrada resolvida' : '1 arquivo na Entrada', m.entrada, 'ir', 'entrada')}
    </div>`;
    const arquivos = (s, ico) => `<div class="of-caixa">
      ${
        arq
          ? linha(
              ico,
              'pdf',
              'Planta baixa · v4',
              s.feito ? 'Envio registrado · Mais recente' : 'Em revisão · Mais recente',
              'acao',
              'of-v4',
            ) + linha(ico, 'pdf', 'Planta baixa · v3', 'Enviada anteriormente', 'acao', 'of-v3')
          : linha(ico, 'diagramas', 'Bancada · Vista 3D', m.rodape, 'acao', 'of-rever')
      }
      ${linha(ico, 'galeria', m.imagem, 'Fotos · Referência', 'acao', 'of-foto')}
      ${s.guardado ? linha(ico, 'notas', m.entrada, m.pasta + ' · Vindo da Entrada', 'acao', 'of-anexo') : ''}
    </div>`;
    const destaque = (s, emProjetos = false) => `<article class="of-caixa of-destaque">
      <button class="of-capa" type="button" data-acao="of-foto">
        <img class="of-foto" src="amostra-${m.foto}.webp" alt=""><span><small>${m.cliente}</small> <strong>${m.projeto}</strong></span>
        <i class="sr-f">Ampliar foto</i>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5"/></svg>
      </button>
      <div class="of-texto"><div class="of-duo"><h3>${m.etapa}</h3>${selos(anotado(s), s.feito)}</div>
      <p>${s.feito ? m.proximo : status}</p>${menuCTA(s, emProjetos)}</div></article>`;
    const resumo = () => `<button type="button" data-acao="of-rever" class="of-caixa of-ilustracao">
      <span class="of-duo"><b>${m.detalhe}</b><small>${arq ? 'v4' : 'Vista 3D'} ↗</small></span>
      <span class="of-grafico">${m.arte()}</span><span class="of-base">${m.rodape}</span></button>`;
    const origem = (s, ico) => `<div class="of-caixa of-texto">
      <div class="of-duo"><div class="of-perfil">${ico(s.guardado ? 'arquivos' : 'entrada', 35)}<div><h3>${m.entrada}</h3><p>${s.guardado ? 'Guardado em ' + m.pasta : 'Recebido hoje'}</p></div></div></div>
      <p>${arq ? 'Preservar a árvore junto ao deck e abrir a vista para o lago.' : 'Instalar a cuba à direita. Conferir o recorte de 56 × 40 cm.'}</p>
      <div class="of-destino"><small>${s.guardado ? 'Destino' : 'Destino sugerido'}</small><b>${m.cliente} / ${m.projeto}</b><span>${m.pasta}</span></div>
      <div class="of-botoes">${s.guardado ? ir('arquivos', 'Ver nos arquivos', 'of-forte') + btn('retirar', 'Desfazer') : btn('guardar', 'Guardar no projeto', 'of-forte') + ir('clientes', 'Ver cliente')}</div>
    </div>`;
    Nimbo.registrar(chave, {
      paginas,
      iniciar: () => ({ feito: false, guardado: false, adiado: false }),
      render({ s, p, ico }) {
        const titulo = paginas.find((e) => e[0] === p)[1];
        const ficha = `<div class="of-caixa of-texto"><div class="of-perfil"><span class="of-monograma">${arq ? 'EP' : 'FD'}</span><div><h3>${m.cliente}</h3><p>1 projeto ativo · ${m.origem}</p></div></div>
          ${linha(ico, 'projetos', m.projeto, m.etapa, 'ir', 'projetos')}
          ${linha(ico, 'calendario', m.agenda, data(s), 'ir', 'calendario')}</div>`;
        let miolo = '';
        if (p === 'hoje') miolo = `<div class="of-par">${destaque(s)}${resumo()}</div>${cartao(s, ico)}`;
        if (p === 'entrada') miolo = `<div class="of-par">${origem(s, ico)}${ficha}</div>`;
        if (p === 'projetos')
          miolo = `<div class="of-par">${destaque(s, true)}
          <div class="of-caixa of-texto"><h3>Etapas do projeto</h3><ol class="of-trajeto">${m.etapas.map((e, i) => `<li class="${i === 2 ? 'of-atual' : ''}"><i aria-hidden="true">${i < 2 ? '✓' : '·'}</i>${e}${i === 2 ? ' <small>Em andamento</small>' : ''}</li>`).join('')}</ol>
          ${ir('arquivos', 'Ver arquivos →')}</div></div>${cartao(s, ico)}`;
        if (p === 'clientes')
          miolo = `<div class="of-par">${ficha}<div><div class="of-duo of-sub"><h3>Arquivos do projeto</h3>${ir('arquivos', 'Ver todos →')}</div>${arquivos(s, ico)}</div></div>`;
        if (p === 'arquivos')
          miolo = `<div class="of-par"><div class="of-pilha">${arquivos(s, ico)}
          <div class="of-botoes">${btn('rever', m.tarefa, 'of-forte')}${ir('entrada', s.guardado ? 'Ver Entrada' : 'Revisar Entrada')}</div></div>${resumo()}</div>`;
        if (p === 'calendario')
          miolo = `<div class="of-par"><article class="of-caixa of-texto">
          <div class="of-hora"><strong>${m.horas[+s.adiado]}</strong><div><h3>${m.agenda}</h3><p>${m.dias[+s.adiado]}${m.dias[+s.adiado] === 'Sábado' ? '' : '-feira'}</p></div></div>
          <p>${m.cliente} · ${m.projeto}</p>${selos(anotado(s), s.feito)}
          <div class="of-botoes">${btn(s.adiado ? 'voltar' : 'adiar', s.adiado ? 'Desfazer reagendamento' : 'Reagendar', 'of-forte')}${ir('hoje', 'Ver no Hoje')}</div>
          </article>${resumo()}</div>`;
        return `<div class="of367 ${arq ? 'of-arq' : 'of-mar'}"><div class="of-cabeca"><h2>${titulo}</h2><span>${p === 'hoje' ? m.agenda + ' · ' + data(s) : p === 'entrada' ? (s.guardado ? 'Tudo em ordem' : '1 para revisar') : m.cliente + ' · ' + m.projeto}</span></div>${miolo}</div>`;
      },
      agir(id, { s, avisar, refazer, abrir, fechar }) {
        const modal = (titulo, corpo) =>
          abrir(titulo, `<div class="of367 of-modal ${arq ? 'of-arq' : 'of-mar'}">${corpo}</div>`);
        const muda = (campo, valor, msg) => {
          s[campo] = valor;
          fechar();
          refazer();
          avisar(msg);
        };
        if (id === 'of-foto')
          return modal(
            m.imagem,
            imagem() + `<p>${m.cliente} · ${m.projeto}</p>${btn('rever', m.tarefa, 'of-forte')}`,
          );
        if (id === 'of-rever') {
          const detalhe = arq
            ? `<div class="of-compara">${[3, 4].map((v) => `<button class="of-caixa of-planta" type="button" data-acao="of-v${v}"><b>v${v} · ${v === 3 || s.feito ? 'Enviada' : 'Em revisão'} ↗</b>${planta(v)}</button>`).join('')}</div>
            <p>A abertura para o deck passou de 2,40 m para 3,60 m. A v3 continua no histórico de envios.</p>
            <p>${s.feito ? 'O envio da v4 está registrado.' : 'Já enviou a v4? Registre aqui. A amostra não envia arquivos.'}</p>`
            : `<div class="of-grafico">${madeira()}</div><div class="of-valores"><span>Frente<b>2,40 m</b></span><span>Fundo<b>62 cm</b></span><span>Recorte<b>56 × 40 cm</b></span></div><p>Cuba à direita da bancada. Confirme o recorte antes da montagem.</p>`;
          return modal(
            m.detalhe,
            detalhe +
              `<div class="of-fonte">${m.entrada} · ${s.guardado ? m.pasta : 'Entrada'}
                ${s.guardado ? btn('anexo', 'Ler anotação') : ir('entrada', 'Ver na Entrada')}</div>` +
              `<div class="of-botoes">${btn(s.feito ? 'desfazer' : 'concluir', s.feito ? m.desfazer : m.revisar, 'of-forte')}${btn('fechar', 'Fechar')}</div>`,
          );
        }
        if (id === 'of-v3' || id === 'of-v4') {
          const v = Number(id.at(-1));
          return modal(
            'Planta baixa · v' + v,
            `<div class="of-grafico">${planta(v)}</div>${selos(v === 3 || s.feito ? 'Envio registrado' : 'Em revisão', v === 3 || s.feito)}${btn('rever', m.tarefa, 'of-forte')}`,
          );
        }
        if (id === 'of-concluir') return muda('feito', true, m.concluida);
        if (id === 'of-desfazer')
          return muda('feito', false, arq ? 'A v4 voltou para revisão.' : 'Conferência reaberta.');
        if (id === 'of-guardar') {
          s.guardado = true;
          refazer();
          avisar('Arquivo guardado em ' + m.pasta + '.');
          return;
        }
        if (id === 'of-anexo')
          return modal(
            m.entrada,
            `<p>${arq ? 'Preservar a árvore junto ao deck e abrir a vista para o lago.' : 'Instalar a cuba à direita. Conferir o recorte de 56 × 40 cm.'}</p>
             <div class="of-botoes">${btn('rever', m.tarefa, 'of-forte')}${btn('retirar', 'Devolver à Entrada')}</div>`,
          );
        if (id === 'of-retirar') return muda('guardado', false, 'Arquivo devolvido à Entrada.');
        if (id === 'of-adiar')
          return modal(
            'Reagendar ' + m.agenda.toLowerCase(),
            `<p>${m.cliente} · ${m.projeto}</p><p>De ${data(s).toLowerCase()} para <b>${data({ adiado: true }).toLowerCase()}</b>.</p><div class="of-botoes">${btn('agendar', 'Confirmar novo horário', 'of-forte')}${btn('fechar', 'Cancelar')}</div>`,
          );
        if (id === 'of-agendar') return muda('adiado', true, 'Novo horário no Hoje e no Calendário.');
        if (id === 'of-voltar') return muda('adiado', false, 'Horário anterior restaurado.');
      },
    });
  }
})();
