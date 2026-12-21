/*
 * O service worker do site (spec 0154, C4). Escrito à mão, sem dependência.
 *
 * Faz duas coisas:
 *
 * 1. Recebe o que chega pelo "Compartilhar" do Android (Web Share Target):
 *    o WhatsApp, a galeria ou qualquer app manda os arquivos num POST para
 *    /compartilhar. Eles ficam no banco do navegador (IndexedDB) e a página
 *    abre; o app os pega de lá e pergunta para onde vão. No iPhone, o Safari
 *    não oferece isso a um site, e o caminho é o botão do meio.
 *
 * 2. Deixa o app abrir sem internet: o que já foi baixado uma vez (os
 *    arquivos com hash no nome não mudam nunca) vem da cópia guardada. A
 *    página em si vem sempre da rede, quando há rede, para a versão nova
 *    chegar no mesmo dia.
 *
 * O nome da cópia leva a versão: o 0.2.172-13b7d68490a4 é trocado na montagem do site,
 * e a versão nova apaga as cópias da anterior.
 */
const COPIA = 'organizza-0.2.172-13b7d68490a4';
const REVISAO = '13b7d68490a4';
const MARCA_LOCAL = '/.nimbo-ativacao';
const BANCO = 'organizza-compartilhados';
const LOJA = 'lote';

/**
 * As páginas que não são o app: a ajuda, a landing e a privacidade. A cópia
 * delas não pode ocupar o lugar da do app (S17), e elas não abrem sem rede.
 */
const foraDoApp = (url) => /^\/(ajuda|conheca|privacidade)(\/|$)/.test(url.pathname);

/** Só se guarda a resposta inteira, do próprio site, sem desvio. */
const guardavel = (resposta) => resposta.ok && resposta.type === 'basic' && !resposta.redirected;

// A primeira navegação ocorre antes de existir um controlador. Se a rede
// cair a seguir, o último programa íntegro continua disponível.
const recursos = ["/","/assets/index-C8RjRBlM.js","/manifest.webmanifest","/icone-256.png","/icone-512.png","/assets/icone-CGmlg-wa.png","/assets/index-DG7IEYp5.css","/assets/ASemana-CMzZXqG3.js","/assets/AcessoMatematica-BGFWM0az.js","/assets/AcessoMatematica-BfUFlPLl.css","/assets/AcoesEmLote-BzHjmhRB.js","/assets/Administracao-Cv5531rP.js","/assets/AdotarAcervo-Dd-2Xow5.js","/assets/Agenda-Duzl-yMt.js","/assets/AlvosDeSlot-CvHog27s.js","/assets/AmbienteDeArmarios-xyuP5TWl.js","/assets/ApareceuNaPasta-BJNhcWnY.js","/assets/Atendimentos-CAfwoA4f.js","/assets/AvisoDeSigiloDoEspaco-BE32iy_S.js","/assets/AvisosDeIntegridade-DWVVm2Cn.js","/assets/BalancoDaProva-6Dqyfzgh.css","/assets/BalancoDaProva-BOZkUcfv.js","/assets/Busca-BWFp1Izx.js","/assets/BuscaPagina-I4DyY0Nj.js","/assets/CabecaDeSecao-Bv4AOvDT.js","/assets/CapaDoCartao-CdhFsOxB.js","/assets/Central-C-NjVYl-.js","/assets/Central-Ha1BgyDW.css","/assets/Cliente-_IcHWQia.js","/assets/Cobranca-CXnDFrxz.js","/assets/ComecarODia-EhT7d-Dy.js","/assets/Comeco-gZe4v5D3.js","/assets/Comparador-BjYbwi79.js","/assets/Concursos-D6fqwAzE.js","/assets/Concursos-DoEELYAX.css","/assets/Configuracoes-CZkzDykL.js","/assets/Consulta-DNWHeIy5.js","/assets/ConsultaDeOutroEdital-CVYwO995.js","/assets/Contas-0JY6HD-t.js","/assets/Contato-C6rWrWxz.js","/assets/CorrecaoComentada-DLDDoPk6.js","/assets/CorrecaoComentada-E8Q1DJ-S.css","/assets/CriarEspaco-DB_pzU4K.js","/assets/CursoDeMatematica-CeXePH1A.js","/assets/CursoDeMatematica-Dv1GOAAx.css","/assets/CursoDePortugues-B4uBMP1X.css","/assets/CursoDePortugues-CjRDakrm.js","/assets/Diagramas-CrD2P6Pt.js","/assets/DiscoNosAjustes-Ce6DfSt_.js","/assets/Edital-D_nvyd2J.js","/assets/Editar-BT6IFORM.js","/assets/EditorDeDocumento-BTbxWLcQ.js","/assets/EditorVisual-8TVppTnM.js","/assets/EditorVisual-_KI4cwy6.css","/assets/Entrada-BZfHJQNb.js","/assets/EntradaNoCelular-COce7Rot.js","/assets/EntrarNoPcNovo-DeQ1sjez.js","/assets/EntrarNoSite-DxbGmnQG.js","/assets/Escolha-DsnyUVvv.js","/assets/EscolherCliente-DKt-3mSy.js","/assets/EscolherRaiz-ZMic8Spm.js","/assets/EsperandoQuem-Ceouv5Uh.js","/assets/Estudo-Bru4tn6E.js","/assets/EvolucaoDoEdital-Drlc1BJn.js","/assets/EvolucaoDoEdital-aS950dqn.css","/assets/Filtrar-TF6E1YoM.js","/assets/FluxoDoDia-BTgWzm2Z.js","/assets/FolhaDeAtalhos-CpKkdUG1.js","/assets/FolhaDeGuardar-CGoPMXwl.js","/assets/GavetaDoProjeto-DVgDGOtZ.js","/assets/Hoje-40unqxDn.css","/assets/Hoje-C0ga2ePC.js","/assets/HojeDoEspaco-y4gMEeB7.js","/assets/IconeDoTipo-DxWRXAty.js","/assets/InspetorDeArquivo-ioSmKRfM.js","/assets/LeituraEPratica-_DvpRJR_.css","/assets/LevarOAcervo-BHJlv2pY.js","/assets/LigarPasta-QBk41ph2.js","/assets/ListaClientes-CnJp5Q-W.js","/assets/ListaDeTarefas-Ch5C5gzU.js","/assets/MateriaisEmComum-CJ9RtHKD.js","/assets/MateriaisEmComum-DOA8KjRg.css","/assets/Material-C8ggjnBq.js","/assets/Material-QzL8pIj0.css","/assets/MenuDoArquivo-3RRxQBcg.js","/assets/MenuDosConcursos-s8h4knSL.js","/assets/Mesa-JxTSI_DN.js","/assets/Modelos-CQg6eKFX.js","/assets/MoverParaProjeto-CYWNH6sz.js","/assets/NavegadorDeArquivos-ukryhO2j.js","/assets/NomeDoNivel-CM6lLKm2.js","/assets/Notas-Ca3k1hbp.js","/assets/Novidades-Dnm9_7AX.js","/assets/NovoCliente-Dgb6kLIx.js","/assets/NuvemNosAjustes-DQ4V-wDI.js","/assets/OQueChegou-BrttTz7r.js","/assets/OficinaDaAula-BrlAqgKE.css","/assets/OficinaDaAula-CZac5PrR.js","/assets/OrganizarBagunca-CWM9p2Hs.js","/assets/Padroes-BBOL1DTM.js","/assets/PaginaArquivos-DIaqZxoZ.js","/assets/PaginaBusca-DNr1S0ye.js","/assets/PaginaCalendario-Bfv-Z--X.js","/assets/PaginaDiagramas-C6UsNe_I.js","/assets/PaginaDoProjeto-9Ot6RGHK.js","/assets/PaginaNotas-5dqaxoMi.js","/assets/PaginaTarefas-CX017xxw.js","/assets/PaginasDoPessoal-B7PrRtC5.js","/assets/Painel-BBY2XRW1.js","/assets/Painel-DE7kgcf5.css","/assets/PainelDaSelecao-FUh_YFne.js","/assets/ParaAvancar-B9IDteJ1.js","/assets/PastaSumida-9ZfQ6S-F.js","/assets/PastasDoProjeto-CnJGng5w.js","/assets/PedirAjuda-DoD9Hkc9.js","/assets/Pessoal-nTwr0a-l.js","/assets/PlanejarASemana-DLm2H23m.js","/assets/Plano-DUff3_NY.css","/assets/Plano-_FEzEduU.js","/assets/PrimeiroUso-CEHTQy7G.js","/assets/PrimeirosPassos-FsMJQurd.js","/assets/Projetos-D8Xx0B9p.js","/assets/Psicologia-GghWSLo6.css","/assets/Questoes-B1QlrWxV.js","/assets/Questoes-Bu2_jQgy.css","/assets/RecuperacaoDoTutor-B4wPX3iW.js","/assets/Rede-sznNzRAi.js","/assets/Relogio-CqreG6RA.css","/assets/Relogio-OiV_zfWT.js","/assets/RevisaoDeAnexos-CagVStUT.js","/assets/SeloDeEtapa-RvCRZ7Ll.js","/assets/Simulados-BgMuJyHl.js","/assets/Simulados-DoQzdWVY.css","/assets/Tela-BoIt1-60.js","/assets/Tutor-CUu2Ok7N.css","/assets/Tutor-CcJN88is.js","/assets/TutorDaLateral-B56iU2y7.js","/assets/Vespera-DxWrOhEh.js","/assets/VisaoGeral-DrsOpJCw.js","/assets/Visualizador-BQOC1LHR.js","/assets/app-C6lBw-P9.js","/assets/archive-arrow-up-C971wGhM.js","/assets/areasDasContas-LekRWbvz.js","/assets/arrow-down-left-BWuiHxlJ.js","/assets/arrow-down-up-Dq4nVemL.js","/assets/arrow-right-C8iMOwTo.js","/assets/arrow-up-IkEGgrlP.js","/assets/bagunca-JkrVt97f.js","/assets/briefcase-NYSy8JEg.js","/assets/calculator-DucaDc6N.js","/assets/calendario-DE3xZ9sD.js","/assets/casos-nEqABZpd.js","/assets/catalogo-BjxuW5Rx.js","/assets/chevron-left-ChAFtMsZ.js","/assets/chevron-up-CAx0mnGy.js","/assets/circle-exclamation-point-DP25XgqI.js","/assets/clipboard-list-C8G3ZRcM.js","/assets/cliqueUnico-DZcu64yx.js","/assets/clock-3-c8mHoHOh.js","/assets/cofre-CAjKmzZo.js","/assets/columns-2-phzmtP5P.js","/assets/comum-85zVRH-p.js","/assets/comum-C90xwVDE.js","/assets/comum-Dbj8WtKc.js","/assets/consulta-BN3Hk0G5.js","/assets/conversaExportada-DPXoScDD.js","/assets/coresDeTipo-DkVTLovF.js","/assets/destino-CS7puaUQ.js","/assets/dezipa-B-KxI50N.js","/assets/diario-B2ALmXcd.js","/assets/documentos-CdpzPRyF.js","/assets/edicaoDePadroes-CvN8VCTR.js","/assets/ellipsis-vertical-CqJaG2FB.js","/assets/entregaDeSimulado-cNEt8Iv8.js","/assets/estudo-B9M1aSC6.js","/assets/external-link-CCUsvKn_.js","/assets/eye-DeLdoeOA.js","/assets/eye-off-BTt0Hi2o.js","/assets/file-up-Ezg-OHfy.js","/assets/flag-DqrPr1cE.js","/assets/fluxo-NdEk09QL.js","/assets/folder-JxjHRrvq.js","/assets/folder-input-COx0JcHA.js","/assets/folder-open-CxBkdoxC.js","/assets/folder-search-CE4se2we.js","/assets/folder-tree-BastTHai.js","/assets/gestos-MTRimrzj.js","/assets/gravaModelo-DtQTDJqn.js","/assets/gravaPadroes-BfeEIWW0.js","/assets/grip-vertical-BgskJjsb.js","/assets/hard-drive-download-Cztu1X2j.js","/assets/iconeDaJanela-B7ezf6jo.js","/assets/ilustracoes-H0fxLduK.js","/assets/image-off-CYbv6GDl.js","/assets/image-plus-BQ2fCZq2.js","/assets/imagensDeNotaNaNuvem-DFEvWPJv.js","/assets/index-BeKkx270.js","/assets/index-D7tblGYw.js","/assets/index-Ddh5gDOb.js","/assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","/assets/inter-latin-wght-normal-Dx4kXJAl.woff2","/assets/irParaConcurso-ChIJJvKq.js","/assets/layers-CVXPYSOL.js","/assets/layout-grid-DzxGTq3o.js","/assets/life-buoy-bhITXBMg.js","/assets/ligacaoNaPassada-DP0X2Rff.js","/assets/lightbulb-8SG18cY_.js","/assets/linhasDasFotos-C3Nibhqq.js","/assets/link-2-_As9YByT.js","/assets/list-Tfy4L5Ym.js","/assets/loader-circle-KvrSeXrc.js","/assets/lock-DyIHUSQ1.js","/assets/materialColado-ZhirgKjV.js","/assets/maximize-2-BGeoT9A9.js","/assets/medida-DZKdNajy.js","/assets/menu-CK6hiX0d.js","/assets/mic-B_ugPt-J.js","/assets/minimize-2-CFDa_kSM.js","/assets/minus-CIhqqQEa.js","/assets/modelosDeNota-928uToqh.js","/assets/monitor-DdlofphC.js","/assets/notebook-pen-CJKiczFT.js","/assets/novaPasta-lUPonnUF.js","/assets/novidades-D0T_N6X1.js","/assets/nuvem-DAEUdk4x.js","/assets/organizarNaNuvem-USducfj-.js","/assets/paperclip-DvBjeKM_.js","/assets/path-Bdtaqq6k.js","/assets/pause-wfUgj3Yz.js","/assets/pcNovo-FOpfJcjk.js","/assets/pdf-DwFNQ7fH.js","/assets/pdf.worker.min-CznDVcar.js","/assets/pdfMinimo-CkV3QliC.js","/assets/pencil-CVTFdKVT.js","/assets/pin-off-BQmc-ISr.js","/assets/praticaComentada-XQbs6IF4.js","/assets/printer-BbOGi9ol.js","/assets/promessa-BIeo42lc.js","/assets/propostaDaEntrada-DH9mgvtv.js","/assets/questoesColadas-DkBYcAqR.js","/assets/rascunhoDeSimulado-boKw1qzS.js","/assets/recebeDoCelular-C0xCe0-t.js","/assets/rede-BafiqVNr.js","/assets/renomear-k-w4zh3R.js","/assets/replace-BpmQ4Z34.js","/assets/repoSqlite-Ytg4AhcX.js","/assets/resumosDoEstudo-Cu7_t0sx.js","/assets/revisao-DPiuxBtu.js","/assets/roboto-serif-latin-ext-opsz-normal-BZ3zpMiW.woff2","/assets/roboto-serif-latin-opsz-normal-Bz8Ox1bI.woff2","/assets/rodada-BJkMXf3_.js","/assets/rotate-ccw-clock-Bu9pzcNH.js","/assets/rows-3-CgqzhQxm.js","/assets/saidaDoCliente-D0wVsIQB.js","/assets/scan-text-xCiQCKtL.js","/assets/search-x-CaWNxCZw.js","/assets/semana-BX5wqNNe.js","/assets/semente-Bdt-Lyt6.js","/assets/send-C4nmfc9Q.js","/assets/serifaDoSite-BZTul2Ff.css","/assets/settings-2-CpUoQm_O.js","/assets/shapes-YheIRwam.js","/assets/shield-check-Ba5kRMI_.js","/assets/simulado-akJygKBW.js","/assets/square-CsGuIA6G.js","/assets/stamp-BEacuOGq.js","/assets/stethoscope-M36nDllB.js","/assets/subidaDoNavegador-BdNR5ZRR.js","/assets/table-2-CwwzJOU_.js","/assets/tag-vgj2QxHc.js","/assets/tarefas-B3apuHru.js","/assets/target-CfijrqFm.js","/assets/tempo-Brp_gG9b.js","/assets/textoDoOffice-DB0tWPr3.js","/assets/trash-Dvydf8aS.js","/assets/trilhas-CxP1nhgP.js","/assets/tutor-BgZdELuk.js","/assets/vez-CH7ZgaFE.js","/assets/visoes-BNBPSejP.js","/assets/with-selector-DtANFnf3.js","/assets/zip-C-5E-D-8.js"];
const entrada = "/assets/index-C8RjRBlM.js";
async function paginaDaRevisao(resposta) {
  if (!entrada) return true;
  const html = await resposta.clone().text();
  return html.includes(entrada) && html.includes(`<meta name="nimbo-revisao" content="${REVISAO}"`);
}
self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const copia = await caches.open(COPIA);
    const fila = recursos.slice();
    async function prepara() {
      for (let caminho = fila.shift(); caminho; caminho = fila.shift()) {
        const pedido = new Request(new URL(caminho, self.location.origin), { cache: 'reload' });
        const resposta = await fetch(pedido);
        if (!guardavel(resposta) || (caminho === '/' && !await paginaDaRevisao(resposta))) {
          throw new Error('Edição incompleta. O Nimbo mantém a cópia anterior.');
        }
        await copia.put(pedido, resposta);
      }
    }
    await Promise.all(Array.from({ length: Math.min(6, recursos.length) }, prepara));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    // O download pode ter terminado antes de a nova revisão assumir as abas.
    // Só a ativação registra o horário. Consultas não mudam essa data.
    const agora = new Date().toISOString();
    try {
      const copia = await caches.open(COPIA);
      await copia.put(MARCA_LOCAL, new Response(agora));
    } catch { /* Sem espaço para a data, a revisão continua utilizável. */ }
    for (const nome of await caches.keys()) if (nome.startsWith('organizza-') && nome !== COPIA) await caches.delete(nome);
    await self.clients.claim();
  })());
});

self.addEventListener('message', (ev) => {
  const porta = ev.ports?.[0];
  if (!porta || ev.data?.tipo !== 'nimbo-consultar-revisao') return;
  ev.waitUntil((async () => {
    let atualizadaEm = null;
    try {
      const copia = await caches.open(COPIA);
      const marca = await copia.match(MARCA_LOCAL);
      const valor = await marca?.text();
      if (valor && new Date(valor).toISOString() === valor) atualizadaEm = valor;
    } catch { /* Data ausente ou inválida não deve impedir a conferência. */ }
    porta.postMessage({ revisao: REVISAO, atualizadaEm });
  })());
});

function guardaCompartilhados(arquivos) {
  return new Promise((ok, erro) => {
    const pedido = indexedDB.open(BANCO, 1);
    pedido.onupgradeneeded = () => pedido.result.createObjectStore(LOJA, { autoIncrement: true });
    pedido.onerror = () => erro(pedido.error);
    pedido.onsuccess = () => {
      const banco = pedido.result;
      const tx = banco.transaction(LOJA, 'readwrite');
      tx.oncomplete = () => { banco.close(); ok(); };
      tx.onabort = () => { banco.close(); erro(tx.error); };
      // O lote é indivisível mesmo se o navegador recusar um arquivo de imediato.
      try {
        for (const arquivo of arquivos) tx.objectStore(LOJA).add(arquivo);
      } catch {
        tx.abort();
      }
    };
  });
}

self.addEventListener('fetch', (ev) => {
  const url = new URL(ev.request.url);
  // O estado da publicação só pode ser confirmado pela rede, nunca pela
  // cópia que está sendo conferida, mesmo com parâmetros de consulta.
  if (url.origin !== self.location.origin || url.pathname === '/revisao.json') return;

  if (ev.request.method === 'POST' && url.pathname === '/compartilhar') {
    ev.respondWith((async () => {
      try {
        const dados = await ev.request.formData();
        const arquivos = dados.getAll('arquivos').filter((a) => a instanceof File && a.size > 0);
        if (arquivos.length) await guardaCompartilhados(arquivos);
      } catch {
        return Response.redirect('/?compartilhado=erro', 303);
      }
      return Response.redirect('/?compartilhado=1', 303);
    })());
    return;
  }

  if (ev.request.method !== 'GET') return;

  // Os arquivos com hash no nome: da cópia, e da rede só na primeira vez.
  if (url.pathname.startsWith('/assets/') || (recursos.includes(url.pathname) && url.pathname !== '/')) {
    ev.respondWith((async () => {
      const copia = await caches.open(COPIA);
      const guardado = await copia.match(ev.request);
      if (guardado) return guardado;
      const resposta = await fetch(ev.request);
      if (guardavel(resposta)) await copia.put(ev.request, resposta.clone()).catch(() => undefined);
      return resposta;
    })());
    return;
  }

  // A página: da rede, guardando a última; sem rede, a última que abriu.
  if (ev.request.mode === 'navigate' && !foraDoApp(url)) {
    ev.respondWith((async () => {
      const copia = await caches.open(COPIA);
      try {
        const resposta = await fetch(ev.request);
        if (resposta.status >= 500) return (await copia.match('/')) ?? resposta;
        // Não trocar só o HTML se os arquivos da próxima edição ainda não chegaram.
        if (guardavel(resposta) && !url.search && await paginaDaRevisao(resposta)) {
          await copia.put('/', resposta.clone()).catch(() => undefined);
        }
        return resposta;
      } catch {
        return (await copia.match('/')) ?? Response.error();
      }
    })());
  }
});
