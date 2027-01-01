/* As respostas e os horários pertencem apenas à amostra desta página. */
(() => {
  'use strict';
  const { Nimbo } = window;
  const liberar = '<span aria-hidden="true">›</span>';
  const acao = (id, texto, classe = '') =>
    '<button type="button" class="ap7-b ' + classe + '" data-acao="' + id + '">' + texto + '</button>';
  const irPara = (id, texto, classe = '') =>
    '<button type="button" class="ap7-b ' + classe + '" data-ir="' + id + '">' + texto + '</button>';
  const mais = (id, texto) => irPara(id, texto + liberar, 'ap7-link');
  const titulo = (t, fim = '') => '<header class="ap7-t"><h2>' + t + '</h2>' + fim + '</header>';
  const bloco = (t, corpo, fim = '') =>
    '<section class="ap7-box"><header><h3>' + t + '</h3>' + fim + '</header>' + corpo + '</section>';
  const colunas = (a, b) => '<div class="ap7-cols">' + a + b + '</div>';
  const item = (marca, t, detalhe, fim, feito = false) =>
    '<div class="ap7-linha' +
    (feito ? ' ap7-feita' : '') +
    '">' +
    marca +
    '<div><b>' +
    t +
    '</b><small>' +
    detalhe +
    '</small></div>' +
    fim +
    '</div>';
  const etiqueta = (texto, feito = false) =>
    '<span class="ap7-tag' + (feito ? ' ap7-ok' : '') + '">' + texto + '</span>';
  const dialogo = (c, t, rodape) =>
    '<div class="ap7 ap7-modal"><p>' +
    c +
    '</p>' +
    (t ? '<p>' + t + '</p>' : '') +
    '<div class="ap7-controles">' +
    rodape +
    '</div></div>';
  const cobrir = (classe, cena, destaque, t, descricao, cta) =>
    '<section class="ap7-capa ap7-' +
    classe +
    '"><div><small>' +
    destaque +
    '</small><h3>' +
    t +
    '</h3><p>' +
    descricao +
    '</p>' +
    cta +
    '</div><svg viewBox="0 0 330 174" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">' +
    cena +
    '</svg></section>';
  const desenho = {
    prova: `<defs><linearGradient id="a7-cordilheira" x2="1" y2="1"><stop stop-color="#9587ee"/><stop offset="1" stop-color="#504aa5"/></linearGradient><linearGradient id="a7-rocha" x2="1" y2=".3"><stop stop-color="#66edd3"/><stop offset="1" stop-color="#08787d"/></linearGradient></defs>
    <circle cx="232" cy="79" r="55" fill="#ffe4b3"/><circle cx="232" cy="79" r="65" stroke="#ffebbb" stroke-width=".6" fill="none"/>
    <g fill="#fff" opacity=".83"><path d="M63 55h78a10 10 0 0 0-12-9q-13-29-34-3Q67 41 63 55M240 89h76a8 8 0 0 0-10-9q-13-24-28-4Q247 74 240 89"/></g>
    <path fill="#9993ee" opacity=".5" d="M0 147 149 81l37 13L298 53l32 22v99H0Z"/>
    <path fill="url(#a7-cordilheira)" d="M0 166 80 143l87-51 20 4 31-29 112 72v35H0Z"/>
    <path fill="#dacff7" d="m148 103 19-11 19 4 32-29-8 22-16 14-22-5-11 8Z"/>
    <path fill="url(#a7-rocha)" d="m0 174 66-27 31 7 68-26 61-21 67-48 37 8v107Z"/>
    <path fill="#245985" d="M160 174q100-21 170-86v86Z"/>
    <g fill="none" stroke="#ffefc4" stroke-width="3" stroke-linecap="round"><path stroke-dasharray="4 7" d="M74 170q40-41 94-23t78-18q2-13 32-24t15-41"/></g>
    <path d="M293 63V17" stroke="#3f396b" stroke-width="3" stroke-linecap="round"/>
    <path d="M292 19q-10 5-19 2t-22 4l8 8-5 10q9-6 19-3t19-3Z" fill="#e16851"/>
    <g fill="none" stroke="#6957b5" stroke-width="1.6" stroke-linecap="round"><path d="M142 33q6-1 9 4 2-6 9-6M169 43q5-1 7 3 2-5 8-5"/></g>`,
    livro: `<defs><linearGradient id="a7-folha" x2=".1" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="#e9deff"/></linearGradient><linearGradient id="a7-capa" x2=".2" y2="1"><stop stop-color="#bfaaff"/><stop offset="1" stop-color="#5f4eb6"/></linearGradient></defs>
    <circle cx="217" cy="93" r="70" fill="#d2acf6" opacity=".43"/><circle cx="217" cy="93" r="82" fill="none" stroke="#c69def" stroke-width=".8"/>
    <ellipse cx="212" cy="160" rx="107" ry="8" fill="#674e95" opacity=".15"/>
    <g transform="translate(8 -1) rotate(-8 210 100)"><rect x="112" y="92" width="167" height="32" rx="6" fill="#4e52a5"/><path d="M115 104h170v14H115Z" fill="#efebff"/>
    <rect x="109" y="118" width="184" height="34" rx="7" fill="#328f9b"/><path fill="#beefe9" d="M114 124h171v22H114Z"/>
    <path fill="#24818c" d="M136 118h55v34h-55Z"/><path fill="#95f3dd" d="M148 128h30v4h-30Zm0 7h21v4h-21Z"/>
    <path fill="#524492" d="M108 40q49-4 93 19 40-19 92-12v72q-52-9-92 8-42-23-93-15Z"/>
    <path fill="url(#a7-folha)" d="M114 31q49-3 87 23 39-23 86-18v76q-51-10-86 8-48-23-87-15Z"/>
    <path fill="#ccbfeb" d="M201 54q5-2 10-5v66l-10 5Z"/>
    <path fill="none" stroke="#9881d8" stroke-width="3" stroke-linecap="round" d="M129 48q26-1 58 13m-58-1q26-1 58 13m-58 0q26-1 43 7m54-19 44-7m-44 18 44-7m-44 18 30-6"/>
    <path fill="#e06c72" d="M239 39 252 37v38l-7-4-6 6Z"/>
    <g transform="rotate(32 181 115)"><rect x="103" y="108" width="116" height="12" rx="2" fill="#f3ab5d"/><path d="M105 108h111v4H105Z" fill="#ffe0a0"/><path d="m219 108 22 6-22 6Z" fill="#f6cc9b"/><path d="m232 111 9 3-9 3Z" fill="#59407a"/><path d="M109 108h11v12h-11Z" fill="#d75969"/></g></g>`,
    agenda: `<defs><linearGradient id="a7-vaso" x2="1" y2=".5"><stop stop-color="#f7ac85"/><stop offset="1" stop-color="#bb5962"/></linearGradient><linearGradient id="a7-arco" x2="1" y2="1"><stop stop-color="#b0eee1"/><stop offset="1" stop-color="#5b9caa"/></linearGradient></defs>
    <path fill="url(#a7-arco)" d="M125 158V98a86 86 0 1 1 172 0v60Z"/><path d="M115 159V98a96 96 0 0 1 192 0v61" stroke="#6ebcae" fill="none"/>
    <circle cx="212" cy="54" r="29" fill="#ffe6b9"/><path fill="#4b8794" d="M125 118q44-25 88-17t84-37v94H125Z"/><path fill="#326c77" d="M125 94q53 14 84 34t88-18v48H125Z"/>
    <ellipse cx="207" cy="157" rx="117" ry="9" fill="#277f7f" opacity=".26"/>
    <path d="M252 114q-9-42-20-53m23 55q-4-24 21-40m-17 40q20-27 37-23" stroke="#246057" stroke-width="3" fill="none"/>
    <path fill="#1b715f" d="M245 84q-34-2-31-27 27-3 31 27m10 14q-6-37 26-39 1 24-26 39m12 8q24-29 40-17-11 21-40 17Z"/>
    <path fill="#91e2b7" d="M249 102q-18-19-34-15 4 16 34 15m7-12q-12-23 1-31 13 14-1 31Z"/>
    <path fill="url(#a7-vaso)" d="M234 110h41l-4 34q-1 12-16 12t-17-12Z"/><ellipse cx="254" cy="111" rx="21" ry="4" fill="#f7b18b"/>
    <g transform="rotate(-6 166 115)"><rect x="110" y="78" width="105" height="77" rx="9" fill="#6f5dba"/><rect x="112" y="74" width="100" height="76" rx="8" fill="#faf9ff"/><path d="M112 97V82q0-8 8-8h84q8 0 8 8v15Z" fill="#9075e2"/>
    <path d="M133 68v13m57-13v13" stroke="#4e466f" stroke-width="6" stroke-linecap="round"/>
    <path d="M126 108h73m-73 13h73m-73 13h73" stroke="#d1c7f4" stroke-dasharray="8 8" stroke-width="7"/>
    <circle cx="162" cy="121" r="10" fill="#178c7c"/><path d="m157 121 4 4 6-8" stroke="white" stroke-width="2.5" fill="none"/></g>`,
  };
  const questoes = [
    {
      materia: 'Português',
      assunto: 'Concordância verbal',
      tema: 'O verbo e o sujeito',
      aula: 'Em “Faltam dois dias”, o sujeito é “dois dias”. Mesmo depois do verbo, ele exige o plural. Já “haver” no sentido de existir e “fazer” indicando tempo ficam no singular.',
      texto: 'Assinale a frase que segue a norma-padrão de concordância verbal.',
      opcoes: [
        ['Houveram dúvidas na reunião.', 'Com sentido de existir, o verbo é impessoal. Escreva “Houve dúvidas”.'],
        [
          'Faltam dois dias para a prova.',
          '“Dois dias” é o sujeito. A ordem direta ajuda a confirmar a concordância no plural.',
        ],
        ['Fazem dois meses que estudo.', 'Para indicar tempo decorrido, use “Faz dois meses”.'],
        ['Existe duas vagas no curso.', '“Existir” concorda com “duas vagas”. O correto é “Existem duas vagas”.'],
      ],
      certa: 1,
    },
    {
      materia: 'Matemática',
      assunto: 'Porcentagem',
      tema: 'Do tempo total à parte',
      aula: 'Para obter uma porcentagem, divida a parte pelo total e multiplique por 100. Em um plano de 40 minutos, 10 minutos representam 10 ÷ 40 × 100 = 25%.',
      texto:
        'Uma candidata usa 15 dos 40 minutos disponíveis para estudar Matemática. Que percentual do tempo isso representa?',
      opcoes: [
        ['15%', '15 é o número de minutos. 15% de 40 seriam apenas 6 minutos.'],
        ['25%', 'Um quarto de 40 é 10, a duração do bloco de revisão.'],
        ['37,5%', 'Divida a parte pelo total. 15 ÷ 40 = 0,375, ou 37,5%.'],
        ['62,5%', 'Este é o tempo restante, 25 dos 40 minutos.'],
      ],
      certa: 2,
    },
  ];
  // As durações são exemplos predefinidos. Um único roteiro alimenta o Hoje e o Plano.
  const tempos = { 20: [7, 7, 6], 40: [15, 15, 10], 60: [22, 22, 16] };
  const nomeRevisao = (s) => {
    const { feitos, acertos } = dados(s);
    if (feitos < questoes.length) return 'Rever respostas';
    return acertos === feitos ? 'Revisar acertos' : acertos === 1 ? 'Rever o erro' : 'Rever erros';
  };
  function dados(s) {
    const feitos = s.respostas.filter((n) => n !== null).length;
    const acertos = s.respostas.filter((n, i) => n === questoes[i].certa).length;
    const passo = Math.min(2, s.respostas[0] === null ? 0 : s.respostas[1] === null ? 1 : 2);
    return { feitos, acertos, passo };
  }
  function plano(s, ico) {
    return [questoes[0].materia, questoes[1].materia, nomeRevisao(s)]
      .map((nome, i) => {
        const feito = i === 2 ? s.revisado : s.respostas[i] !== null;
        const tempo = tempos[s.minutos][i] + ' min';
        return item(
          ico(['aula', 'simular', 'historico'][i], 30),
          nome,
          tempo + ' · ' + (feito ? 'Concluído' : i === 2 ? 'Revisão' : questoes[i].assunto),
          acao('passo-' + i, feito ? 'Rever' : i === 2 ? 'Revisar' : 'Treinar', 'ap7-link'),
          feito,
        );
      })
      .join('');
  }
  function prova({ s, p, ico }) {
    const { feitos, acertos, passo } = dados(s);
    const lista = plano(s, ico);
    const etapa = feitos + Number(s.revisado);
    const estatisticas = bloco(
      'Seu desempenho',
      '<div class="ap7-numeros"><div><strong>' +
        feitos +
        '/2</strong>Respondidas</div><div><strong>' +
        acertos +
        '</strong>' +
        (acertos === 1 ? 'Acerto' : 'Acertos') +
        '</div></div><p>O treino usa duas questões autorais, sem vínculo com uma banca.</p>' +
        mais('edital', 'Ver por assunto'),
    );
    let corpo = '';
    if (p === 'hoje') {
      const chamada = s.revisado
        ? 'Roteiro concluído'
        : feitos === 2
          ? 'Hora de revisar'
          : questoes[passo].materia;
      corpo =
        titulo('Hoje', etiqueta('Plano de hoje · ' + s.minutos + ' min')) +
        cobrir(
          'prova',
          desenho.prova,
          'Prova de exemplo · ' + etapa + ' de 3 passos',
          chamada,
          s.revisado
            ? 'Confira os dois comentários do treino.'
            : feitos === 2
              ? 'Compare suas respostas com o gabarito.'
              : questoes[passo].assunto + ' · ' + tempos[s.minutos][passo] + ' min',
          acao(
            'passo-' + passo,
            s.revisado ? 'Rever treino' : feitos === 2 ? 'Rever respostas' : 'Resolver questão',
            'ap7-cheio',
          ),
        ) +
        colunas(bloco('Roteiro de hoje', lista, mais('plano', 'Ver plano')), estatisticas);
    }
    if (p === 'plano') {
      const duracoes = tempos[s.minutos];
      const botoes = Object.keys(tempos)
        .map(
          (minutos) =>
            `<button type="button" class="ap7-b" data-acao="tempo-${minutos}" aria-pressed="${s.minutos === Number(minutos)}">${minutos} min</button>`,
        )
        .join('');
      corpo =
        titulo('Plano', mais('hoje', 'Hoje')) +
        colunas(
          bloco(
            s.minutos + ' minutos disponíveis',
            `<div aria-hidden="true" class="ap7-barra" style="grid-template-columns:${duracoes.map((d) => d + 'fr').join(' ')}"><i></i><i></i><i></i></div>` +
              lista,
          ),
          bloco(
            'Quanto tempo você tem hoje?',
            '<div class="ap7-tempo" role="group" aria-label="Tempo disponível">' +
              botoes +
              '</div>' +
              '<p>Dois treinos de ' +
              duracoes[0] +
              ' min e uma revisão de ' +
              duracoes[2] +
              ' min. Na amostra, uma questão representa cada treino.</p>' +
              mais('material', 'Consultar os resumos'),
          ),
        );
    }
    if (p === 'material')
      corpo =
        titulo('Material', mais('plano', 'Ver plano')) +
        colunas(
          ...questoes.map((q, i) =>
            bloco(
              q.materia,
              '<h4>' +
                q.tema +
                '</h4><p>' +
                q.aula +
                '</p>' +
                acao('passo-' + i, s.respostas[i] === null ? 'Praticar' : 'Conferir resposta', 'ap7-cheio'),
            ),
          ),
        );
    if (p === 'edital')
      corpo =
        titulo('Edital', etiqueta('Prova de exemplo')) +
        bloco(
          'Evolução por assunto',
          questoes
            .map((q, i) =>
              item(
                ico('edital', 28),
                q.assunto,
                q.materia +
                  ' · ' +
                  (s.respostas[i] === null
                    ? 'Sem resposta'
                    : s.respostas[i] === q.certa
                      ? '1 de 1 acerto'
                      : '0 de 1 acerto'),
                acao('passo-' + i, 'Ver questão', 'ap7-link'),
                s.respostas[i] === q.certa,
              ),
            )
            .join('') +
            '<p>Uma questão ajuda a encontrar o próximo assunto para revisar. É preciso mais treino para avaliar o domínio.</p>',
        );
    if (p === 'questoes') {
      const n = s.atual,
        q = questoes[n];
      corpo = titulo('Questões', mais('plano', 'Ver plano'));
      if (q) {
        const r = s.respostas[n],
          corrigida = r !== null;
        const opc = q.opcoes
          .map(([t, com], i) => {
            const sinal = String.fromCharCode(65 + i);
            const classe = i === q.certa ? 'ap7-certa' : i === r ? 'ap7-erro' : '';
            const msg =
              i === r
                ? i === q.certa
                  ? 'Sua resposta · Correta'
                  : 'Sua resposta · Incorreta'
                : i === q.certa
                  ? 'Correta'
                  : '';
            const opcao =
              '<b>' +
              sinal +
              '</b><div>' +
              t +
              (corrigida ? '<strong>' + msg + '</strong><small>' + com + '</small>' : '') +
              '</div>';
            return corrigida
              ? '<div class="ap7-op ' + classe + '">' + opcao + '</div>'
              : '<button type="button" class="ap7-op" data-acao="resposta-' + i + '">' + opcao + '</button>';
          })
          .join('');
        corpo += bloco(
          q.materia + ' · ' + q.assunto,
          '<h4>' +
            q.texto +
            '</h4>' +
            (corrigida
              ? '<p class="ap7-feedback" role="status">' +
                (q.certa === r
                  ? 'Você acertou.'
                  : 'A resposta correta é ' + String.fromCharCode(65 + q.certa) + '.') +
                '</p>'
              : '') +
            opc +
            '<div class="ap7-controles">' +
            mais('material', 'Ver aula') +
            (corrigida
              ? acao('passo-' + passo, feitos === 2 ? 'Rever treino' : questoes[passo].materia + ' →', 'ap7-cheio')
              : '') +
            '</div>',
          etiqueta(n + 1 + ' de 2'),
        );
      } else {
        corpo += bloco(
          nomeRevisao(s),
          questoes
            .map((q, i) =>
              item(
                ico('questoes', 28),
                q.assunto,
                s.respostas[i] === null
                  ? 'Questão pendente'
                  : s.respostas[i] === q.certa
                    ? 'Acertou'
                    : 'Rever explicação',
                acao('passo-' + i, s.respostas[i] === null ? 'Responder' : 'Comentário', 'ap7-link'),
                s.respostas[i] === q.certa,
              ),
            )
            .join('') +
            (feitos === 2 && acertos === 2
              ? '<p>Você acertou as duas. Reveja as explicações e confira seu raciocínio.</p>'
              : '') +
            '<div class="ap7-controles">' +
            (feitos === 2
              ? (s.revisado
                  ? etiqueta('Revisão concluída', true)
                  : acao('concluir', 'Concluir revisão', 'ap7-cheio')) +
                ' ' +
                acao('repetir', 'Reiniciar treino', 'ap7-link')
              : '<p>Responda às duas questões para concluir a revisão.</p>') +
            '</div>',
        );
      }
    }
    return '<div class="ap7">' + corpo + '</div>';
  }
  const inicioProva = () => ({ atual: 0, respostas: [null, null], revisado: false, minutos: 40 });
  Nimbo.registrar('concursos', {
    paginas: [
      ['hoje', 'Hoje', 'sol'],
      ['plano', 'Plano', 'cronograma'],
      ['material', 'Material', 'estudo'],
      ['questoes', 'Questões', 'questoes'],
      ['edital', 'Edital', 'edital'],
    ],
    iniciar: inicioProva,
    posicao: (s, pagina) => (pagina === 'questoes' ? s.atual : undefined),
    entrar(s, pagina, passo) {
      if (pagina === 'questoes' && [0, 1, 2].includes(passo)) s.atual = passo;
    },
    render: prova,
    agir(id, { s, ir, refazer, abrir, avisar }) {
      if (/^tempo-(20|40|60)$/.test(id)) {
        s.minutos = Number(id.slice(6));
        refazer();
        avisar('Plano atualizado para ' + s.minutos + ' minutos.');
      } else if (/^passo-[012]$/.test(id)) {
        ir('questoes', Number(id.slice(-1)));
      } else if (/^resposta-[0-3]$/.test(id) && s.respostas[s.atual] === null) {
        s.respostas[s.atual] = Number(id.slice(-1));
        refazer('.ap7-feedback');
      } else if (id === 'concluir' && dados(s).feitos === 2) {
        s.revisado = true;
        ir('hoje');
        avisar('Revisão concluída.');
      } else if (id === 'repetir') {
        abrir(
          'Reiniciar o treino?',
          dialogo(
            'Isso apaga as duas respostas da amostra de Concursos.',
            '',
            acao('fechar', 'Cancelar') + acao('reiniciar', 'Reiniciar', 'ap7-cheio'),
          ),
        );
      } else if (id === 'reiniciar') {
        Object.assign(s, inicioProva(), { minutos: s.minutos });
        ir('hoje');
      }
    },
  });
  const leituras = [
    [
      'Capítulo 3',
      'Texto-base · pp. 41–57',
      'O capítulo apresenta diferentes maneiras de reunir informações. Antes de escolher uma técnica, é preciso saber qual pergunta o estudo pretende responder.',
    ],
    [
      'Resumo da aula',
      'Aula 4 · Leitura crítica',
      'Identifique o argumento da autora, a evidência apresentada e os limites da conclusão.',
    ],
    [
      'Guia da resenha',
      'Orientações · 2 páginas',
      'Apresente o capítulo, sintetize a ideia central e acrescente sua avaliação com um exemplo.',
    ],
  ];
  function estudar({ s, p, ico }) {
    const feito = s.entregue;
    const status = feito ? 'Entregue' : 'Revisão';
    const lista = leituras
      .map(([t, d], i) => item(ico(i === 1 ? 'aula' : 'pdf', 28), t, d, acao('ler-' + i, 'Ler', 'ap7-link')))
      .join('');
    const nota = bloco(
      'Fichamento',
      '<h4>Ideia central</h4><p>O método deve acompanhar a pergunta da pesquisa. Que evidência o capítulo oferece?</p>' +
        acao('fixar', s.fixada ? 'Desafixar nota' : 'Fixar nota', 'ap7-link') +
        (s.trechos.size
          ? [...s.trechos]
              .map((i) => {
                const [nome, detalhe, trecho] = leituras[i];
                return `<blockquote class="ap7-trecho"><b>${nome}</b><small>${detalhe}</small>
                <p>${trecho}</p><div class="ap7-controles">${acao('ler-' + i, 'Ler na fonte', 'ap7-link')}
                ${acao('retirar-' + i, 'Retirar trecho', 'ap7-link')}</div></blockquote>`;
              })
              .join('')
          : mais('disciplinas', 'Escolher trecho para citar')),
    );
    const arquivo = bloco(
      'Versão final',
      s.guardado
        ? item(ico('pdf', 31), 'Resenha final.pdf', 'Entrega final', acao('ler-final', 'Abrir', 'ap7-link')) +
            (feito
              ? acao('desfazer', 'Desfazer entrega', 'ap7-link')
              : acao('entregar', 'Marcar como entregue', 'ap7-cheio'))
        : '<p>A versão final aguarda organização na Entrada.</p>' + mais('entrada', 'Ir para Entrada'),
    );
    const prazo = item(
      ico('calendario', 29),
      'Resenha do capítulo 3',
      'Sexta-feira · Metodologia',
      mais('trabalhos', status),
      feito,
    );
    let corpo = '';
    if (p === 'hoje') {
      corpo =
        titulo('Hoje', etiqueta('Estudos · Metodologia')) +
        cobrir(
          'livro',
          desenho.livro,
          'Sexta-feira · ' + status,
          'Resenha do capítulo 3',
          feito
            ? 'Entrega registrada.'
            : s.guardado
              ? 'O arquivo final está no trabalho.'
              : 'A versão final chegou à Entrada.',
          irPara(
            s.guardado ? 'trabalhos' : 'entrada',
            s.guardado ? 'Ver trabalho' : 'Organizar arquivo',
            'ap7-cheio',
          ),
        ) +
        colunas(
          bloco('Referências', lista),
          bloco(
            s.fixada ? 'Nota fixada' : 'Minha tarefa',
            s.fixada
              ? '<p>O método deve acompanhar a pergunta da pesquisa.</p>' + mais('notas', 'Ler fichamento')
              : '<p>' +
                  (feito ? 'Resenha entregue.' : 'Conferir o PDF antes de entregar.') +
                  '</p>' +
                  mais('trabalhos', 'Ver versão final'),
          ),
        );
    }
    if (p === 'entrada')
      corpo =
        titulo('Entrada', etiqueta(s.guardado ? '0 arquivos' : '1 arquivo')) +
        (s.guardado
          ? bloco(
              'Tudo em ordem',
              '<p>Resenha final.pdf está em Metodologia, no trabalho Resenha do capítulo 3.</p><div class="ap7-controles">' +
                irPara('trabalhos', 'Ver trabalho', 'ap7-cheio') +
                (feito ? '' : acao('devolver', 'Desfazer', 'ap7-link')) +
                '</div>',
            )
          : bloco(
              'Arquivo para organizar',
              item(
                ico('pdf', 34),
                'Resenha final.pdf',
                'PDF · 2 páginas',
                acao('ler-final', 'Abrir', 'ap7-link'),
              ) +
                '<h4>Destino sugerido</h4><p>Metodologia › Resenha do capítulo 3 › Entrega final</p>' +
                acao('guardar', 'Guardar no trabalho', 'ap7-cheio'),
            ));
    if (p === 'trabalhos')
      corpo =
        titulo('Trabalhos', etiqueta(status, feito)) +
        colunas(
          bloco(
            'Resenha do capítulo 3',
            '<p>Metodologia · Entrega na sexta-feira</p><h4>Referências</h4>' + lista,
          ),
          arquivo,
        );
    if (p === 'disciplinas')
      corpo =
        titulo('Disciplinas', mais('notas', 'Ver notas')) +
        colunas(bloco('Metodologia', prazo), bloco('Material da disciplina', lista));
    if (p === 'notas')
      corpo =
        titulo('Notas', etiqueta(s.fixada ? 'Fixada' : 'Metodologia')) +
        colunas(nota, bloco('No mesmo trabalho', prazo));
    if (p === 'agenda')
      corpo =
        titulo('Calendário', mais('hoje', 'Hoje')) +
        bloco(
          'Sexta-feira',
          prazo + '<p>' + (feito ? 'Entrega concluída.' : 'O prazo da resenha acompanha o trabalho.') + '</p>',
        );
    return '<div class="ap7">' + corpo + '</div>';
  }
  Nimbo.registrar('estudos', {
    paginas: [
      ['hoje', 'Hoje', 'sol'],
      ['entrada', 'Entrada', 'entrada'],
      ['trabalhos', 'Trabalhos', 'projetos'],
      ['disciplinas', 'Disciplinas', 'clientes'],
      ['notas', 'Notas', 'notas'],
      ['agenda', 'Calendário', 'calendario'],
    ],
    iniciar: () => ({ entregue: false, guardado: false, fixada: true, trechos: new Set() }),
    render: estudar,
    agir(id, { s, ir, refazer, abrir, avisar }) {
      if (id === 'guardar') {
        s.guardado = true;
        ir('trabalhos');
        avisar('Versão final guardada.');
      } else if (id === 'devolver' && !s.entregue) {
        s.guardado = false;
        refazer();
        avisar('Arquivo de volta à Entrada.');
      } else if (id === 'entregar' && s.guardado) {
        s.entregue = true;
        ir('agenda');
        avisar('Entrega registrada na amostra.');
      } else if (id === 'desfazer') {
        s.entregue = false;
        refazer();
        avisar('O trabalho voltou para Revisão.');
      } else if (id === 'fixar') {
        s.fixada = !s.fixada;
        refazer();
        avisar(s.fixada ? 'Nota fixada no Hoje.' : 'Nota desafixada.');
      } else if (id === 'ler-final') {
        abrir(
          'Resenha do capítulo 3',
          dialogo(
            'Metodologia · Trecho da versão final',
            'O capítulo mostra que a escolha do método depende da pergunta. Sua contribuição mais clara está em comparar duas abordagens do mesmo problema. Faltou, porém, discutir os limites de cada uma.',
            acao('fechar', 'Voltar'),
          ),
        );
      } else if (/^ler-[012]$/.test(id)) {
        const i = Number(id.slice(-1));
        const [t, d, c] = leituras[i];
        const atalho = s.trechos.has(i)
          ? irPara('notas', 'Ver fichamento', 'ap7-cheio')
          : acao('citar-' + i, 'Citar no fichamento', 'ap7-cheio');
        abrir(t, dialogo('Trecho · ' + d, c, acao('fechar', 'Voltar') + atalho));
      } else if (/^citar-[012]$/.test(id)) {
        s.trechos.add(Number(id.slice(-1)));
        ir('notas');
        avisar('Trecho e fonte incluídos no fichamento.');
      } else if (/^retirar-[012]$/.test(id)) {
        s.trechos.delete(Number(id.slice(-1)));
        refazer(s.trechos.size ? '.ap7-trecho' : '[data-ir=disciplinas]');
        avisar('Trecho retirado. A leitura continua na disciplina.');
      }
    },
  });
  // A hora de atendimento só aparece no Hoje por uma escolha explícita e temporária.
  function ocultarHoras(s) {
    s.visivel = false;
    clearTimeout(s.tempo);
    if (!s.ocultar) return;
    window.removeEventListener('blur', s.ocultar);
    document.removeEventListener('visibilitychange', s.ocultar);
    s.ocultar = null;
  }
  function psicologia({ s, p, ico }) {
    const estado = s.aberto ? 'Cofre aberto' : 'Cofre trancado';
    const botao = acao(
      s.aberto ? 'trancar' : 'simular',
      s.aberto ? 'Trancar' : 'Abrir agenda fictícia',
      s.aberto ? 'ap7-link' : 'ap7-cheio',
    );
    const agenda = bloco(
      'Quinta-feira',
      s.aberto
        ? [14, 15, 16]
            .map((h) =>
              item(
                '<time>' + h + 'h</time>',
                h === 16 ? 'Supervisão' : s.hora === h ? 'Atendimento' : 'Intervalo',
                h === 16 ? 'Reunião de equipe' : s.hora === h ? 'Horário reservado' : 'Sem compromisso',
                s.hora === h ? acao('mover', 'Remarcar', 'ap7-link') : '',
              ),
            )
            .join('')
        : '<p>Os horários de atendimento ficam no cofre. Abra a agenda de exemplo sem informar dados pessoais.</p>' +
            botao,
      s.aberto ? botao : '',
    );
    const publico = bloco(
      'Calendário do espaço',
      item(ico('agenda', 30), 'Supervisão', 'Quinta-feira · 16h', acao('supervisao', 'Ver pauta', 'ap7-link')) +
        '<p>Os horários do cofre ficam separados.</p>',
    );
    const ler = bloco(
      'Biblioteca de estudos',
      item(
        ico('estudo', 32),
        'Rede de apoio',
        s.leu ? 'Leitura concluída' : 'Leitura · 3 min',
        acao('ler', 'Ler', 'ap7-link'),
        s.leu,
      ) + mais('consulta', 'Abrir consulta'),
    );
    const tituloAgenda = s.visivel ? 'Agenda de quinta' : 'Agenda reservada';
    let corpo = '';
    if (p === 'hoje') {
      corpo =
        titulo('Hoje', etiqueta(estado, s.aberto)) +
        cobrir(
          'agenda',
          desenho.agenda,
          'Quinta-feira · Psicologia',
          tituloAgenda,
          s.visivel
            ? 'Atendimento às ' + s.hora + 'h · Visível por até 30 s'
            : 'Seus horários de atendimento estão ocultos.',
          s.aberto
            ? '<div class="ap7-acesso">' +
                acao(
                  s.visivel ? 'ocultar' : 'mostrar',
                  s.visivel ? 'Ocultar horários' : 'Mostrar por 30 s',
                  'ap7-cheio',
                ) +
                mais('atendimentos', 'Atendimentos') +
                '</div>'
            : botao,
        ) +
        colunas(publico, ler);
    }
    if (p === 'atendimentos')
      corpo =
        titulo('Atendimentos', etiqueta(estado, s.aberto)) +
        colunas(
          agenda,
          bloco(
            'Privacidade',
            '<p>Esta agenda contém apenas horários inventados. O desbloqueio é uma simulação. No app, o cofre tem acesso próprio.</p>' +
              mais('agenda', 'Ver calendário do espaço'),
          ),
        );
    if (p === 'consulta')
      corpo =
        titulo('Consulta', mais('estudo', 'Ver estudo')) +
        bloco(
          'Roteiros da unidade',
          item(
            ico('consulta', 31),
            'Organizar uma reunião de rede',
            'Preparação e pauta',
            acao('roteiro', 'Abrir', 'ap7-link'),
          ) + item(ico('rede', 31), 'Consultar horários da unidade', 'Diretório local', mais('rede', 'Ver rede')),
        );
    if (p === 'rede')
      corpo =
        titulo('Rede', mais('consulta', 'Ver roteiros')) +
        bloco(
          'Diretório local',
          item(
            ico('rede', 34),
            'Unidade Jardim das Flores',
            'Unidade fictícia · 8h às 17h',
            acao('unidade', 'Detalhes', 'ap7-link'),
          ) +
            item(
              ico('consulta', 34),
              'Centro Comunitário do Lago',
              'Unidade fictícia · 9h às 16h',
              acao('centro', 'Detalhes', 'ap7-link'),
            ),
        );
    if (p === 'estudo')
      corpo =
        titulo('Estudo', etiqueta(s.leu ? '1 de 1 leitura' : '0 de 1 leitura', s.leu)) +
        colunas(
          ler,
          bloco(
            'Para a próxima reunião',
            '<p>Prepare os pontos de discussão e verifique os horários da rede.</p>' +
              mais('rede', 'Consultar rede'),
          ),
        );
    if (p === 'agenda')
      corpo =
        titulo('Calendário', mais('hoje', 'Hoje')) +
        colunas(
          publico,
          bloco(
            'Atendimentos',
            '<p>' +
              estado +
              '. Os registros de atendimento não aparecem no calendário comum.</p>' +
              mais('atendimentos', 'Ver cofre'),
          ),
        );
    return '<div class="ap7">' + corpo + '</div>';
  }
  Nimbo.registrar('psicologia', {
    paginas: [
      ['hoje', 'Hoje', 'sol'],
      ['atendimentos', 'Atendimentos', 'atendimentos'],
      ['consulta', 'Consulta', 'consulta'],
      ['rede', 'Rede', 'rede'],
      ['estudo', 'Estudo', 'estudo'],
      ['agenda', 'Calendário', 'calendario'],
    ],
    iniciar: () => ({ aberto: false, visivel: false, hora: 14, leu: false }),
    sair(s, destino) {
      ocultarHoras(s);
      if (destino === null) s.aberto = false;
    },
    render: psicologia,
    agir(id, { s, p, ir, refazer, avisar, abrir, fechar }) {
      const outro = s.hora === 14 ? 15 : 14;
      switch (id) {
        case 'mostrar':
          if (!s.aberto || p !== 'hoje') break;
          ocultarHoras(s);
          s.visivel = true;
          s.ocultar = () => {
            ocultarHoras(s);
            refazer();
          };
          s.tempo = setTimeout(s.ocultar, 30_000);
          window.addEventListener('blur', s.ocultar);
          document.addEventListener('visibilitychange', s.ocultar);
          refazer('[data-acao=ocultar]');
          break;
        case 'ocultar':
          ocultarHoras(s);
          refazer('[data-acao=mostrar]');
          break;
        case 'simular':
          abrir(
            'Abrir a agenda de exemplo?',
            dialogo(
              'O desbloqueio é simulado. Não há senha, nomes ou prontuários nesta amostra.',
              'No Nimbo, o cofre de atendimentos tem acesso separado.',
              acao('fechar', 'Cancelar') + acao('destrancar', 'Simular abertura', 'ap7-cheio'),
            ),
          );
          break;
        case 'destrancar':
          s.aberto = true;
          fechar();
          ir('atendimentos');
          break;
        case 'trancar':
          ocultarHoras(s);
          s.aberto = false;
          refazer('[data-acao=simular]');
          avisar('Agenda trancada.');
          break;
        case 'mover':
          if (s.aberto)
            abrir(
              'Remarcar atendimento',
              dialogo(
                'Na quinta-feira, o horário das ' +
                  outro +
                  'h está livre. Deseja trocar o atendimento das ' +
                  s.hora +
                  'h?',
                '',
                acao('fechar', 'Cancelar') + acao('confirmar', 'Mover para ' + outro + 'h', 'ap7-cheio'),
              ),
            );
          break;
        case 'confirmar':
          if (s.aberto) {
            s.hora = outro;
            fechar();
            refazer();
            avisar('Atendimento remarcado para ' + outro + 'h.');
          }
          break;
        case 'supervisao':
          abrir(
            'Supervisão · Quinta, 16h',
            dialogo(
              'Pauta da equipe',
              'Revisar a agenda da próxima semana e atualizar o diretório de serviços.',
              mais('rede', 'Ver rede'),
            ),
          );
          break;
        case 'ler':
          abrir(
            'Rede de apoio',
            dialogo(
              'Organização do diretório',
              'Para preparar uma reunião, reúna os horários da equipe e confirme quais unidades estarão presentes. Separe um tempo para definir a próxima data.',
              acao('leitura', s.leu ? 'Marcar como pendente' : 'Concluir leitura', 'ap7-cheio'),
            ),
          );
          break;
        case 'leitura':
          s.leu = !s.leu;
          fechar();
          refazer();
          avisar(s.leu ? 'Leitura concluída.' : 'Leitura pendente.');
          break;
        case 'roteiro':
          abrir(
            'Reunião de rede',
            dialogo(
              'Antes da reunião, defina a pauta e confira a disponibilidade de cada unidade.',
              'No encerramento, registre os próximos passos da equipe.',
              mais('rede', 'Buscar unidade'),
            ),
          );
          break;
        case 'unidade':
        case 'centro':
          abrir(
            id === 'centro' ? 'Centro Comunitário do Lago' : 'Unidade Jardim das Flores',
            dialogo(
              'Unidade fictícia · Segunda a sexta',
              id === 'centro'
                ? 'Horário de funcionamento das 9h às 16h. Sala de reuniões com oito lugares.'
                : 'Horário de funcionamento das 8h às 17h. Sala de reuniões com doze lugares.',
              acao('fechar', 'Voltar'),
            ),
          );
          break;
      }
    },
  });
})();
