const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/dist-js-DqHibirN.js","assets/dependencias-BMPAybL2.js","assets/rolldown-runtime-DUjHZjTj.js","assets/index-CREg4-jZ.js","assets/dominio-Mwoo-qdJ.js","assets/index-CFvqpjKm.css","assets/resumoDaCentral-XZtmIvxL.js","assets/entregaDeSimulado-BOPDQbb_.js","assets/estudo-Cp6Et2mw.js","assets/medida-BYkUcK7x.js","assets/simulado-BCpAL675.js","assets/escala-BJT6khxb.js","assets/tempo-CMeXxWhD.js","assets/edicaoDePadroes-Dymmj8fj.js","assets/edicaoDaEstrutura-C8_fKkd6.js","assets/diario-CN6eF84u.js","assets/operacaoFinanceira-C5YCRkul.js","assets/importacaoBancaria-CseD6IA2.js","assets/alteracaoDeConta-frLlUOvg.js","assets/ajustesDaConta-D5yPrgWG.js","assets/contasDaCopia-D5nA5fb6.js"])))=>i.map(i=>d[i]);
import{El as e,Fs as t,Gd as n,Ih as r,Jh as i,Kh as a,Md as o,Ps as s,Tl as c,Uh as l,Vd as u,bo as d,ca as f,da as p,ds as k,fs as h,ga as g,ho as _,ia as v,ip as y,jl as b,la as x,lo as S,ma as C,ms as w,ps as T,sa as E,us as D,yo as O}from"./dominio-Mwoo-qdJ.js";import{m}from"./diagramas-BVauyKky.js";import{En as A,Fn as j,Pn as M,Sn as N,Tn as P,Xn as F,bn as I,er as L,xn as R}from"./index-CREg4-jZ.js";var z=[{versao:1,descricao:`estrutura inicial`,passos:[`CREATE TABLE IF NOT EXISTS app (
        chave TEXT PRIMARY KEY,
        valor TEXT NOT NULL
      )`,`CREATE TABLE IF NOT EXISTS workspaces (
        id TEXT PRIMARY KEY,
        nome TEXT NOT NULL,
        dono_id TEXT NOT NULL,
        pasta TEXT NOT NULL,
        modelo_id TEXT NOT NULL,
        sequencia INTEGER NOT NULL DEFAULT 1,
        criado_em TEXT NOT NULL
      )`,`CREATE TABLE IF NOT EXISTS modelos (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        nome TEXT NOT NULL,
        dados TEXT NOT NULL
      )`,`CREATE TABLE IF NOT EXISTS clientes (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        codigo TEXT NOT NULL,
        nome TEXT NOT NULL,
        telefone TEXT NOT NULL DEFAULT '',
        email TEXT NOT NULL DEFAULT '',
        origem TEXT NOT NULL DEFAULT '',
        pasta TEXT NOT NULL,
        criado_em TEXT NOT NULL,
        arquivado INTEGER NOT NULL DEFAULT 0
      )`,`CREATE TABLE IF NOT EXISTS obras (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        cliente_id TEXT NOT NULL,
        numero TEXT NOT NULL,
        titulo TEXT NOT NULL,
        valor REAL NOT NULL DEFAULT 0,
        etapa_id TEXT NOT NULL,
        etapa_desde TEXT NOT NULL,
        pasta TEXT NOT NULL,
        aparencia_id TEXT NOT NULL DEFAULT '',
        ambientes TEXT NOT NULL DEFAULT '[]',
        capa_arquivo_id TEXT,
        arquivada INTEGER NOT NULL DEFAULT 0,
        criado_em TEXT NOT NULL
      )`,`CREATE TABLE IF NOT EXISTS arquivos (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        obra_id TEXT NOT NULL,
        slot_id TEXT NOT NULL,
        nome TEXT NOT NULL,
        nome_original TEXT NOT NULL DEFAULT '',
        ambiente TEXT,
        vista TEXT,
        bytes INTEGER NOT NULL DEFAULT 0,
        hash TEXT NOT NULL DEFAULT '',
        versao_de TEXT,
        miniatura TEXT,
        criado_em TEXT NOT NULL,
        criado_por TEXT NOT NULL DEFAULT ''
      )`,`CREATE TABLE IF NOT EXISTS eventos (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        obra_id TEXT NOT NULL,
        tipo TEXT NOT NULL,
        texto TEXT NOT NULL,
        ator_id TEXT NOT NULL DEFAULT '',
        em TEXT NOT NULL
      )`,`CREATE TABLE IF NOT EXISTS parcelas (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        obra_id TEXT NOT NULL,
        numero INTEGER NOT NULL DEFAULT 1,
        valor REAL NOT NULL DEFAULT 0,
        vence_em TEXT NOT NULL,
        pago_em TEXT,
        arquivo_id TEXT,
        observacao TEXT NOT NULL DEFAULT ''
      )`,`CREATE TABLE IF NOT EXISTS medicoes (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        obra_id TEXT NOT NULL,
        ambiente TEXT NOT NULL DEFAULT '',
        pe_direito INTEGER NOT NULL DEFAULT 2700,
        croqui TEXT NOT NULL DEFAULT '{}',
        arquivo_id TEXT,
        criado_em TEXT NOT NULL,
        criado_por TEXT NOT NULL DEFAULT ''
      )`,`CREATE INDEX IF NOT EXISTS ix_clientes_ws ON clientes (workspace_id)`,`CREATE INDEX IF NOT EXISTS ix_obras_ws ON obras (workspace_id)`,`CREATE INDEX IF NOT EXISTS ix_obras_cliente ON obras (cliente_id)`,`CREATE INDEX IF NOT EXISTS ix_arquivos_ws ON arquivos (workspace_id)`,`CREATE INDEX IF NOT EXISTS ix_arquivos_obra ON arquivos (obra_id)`,`CREATE INDEX IF NOT EXISTS ix_eventos_ws ON eventos (workspace_id)`,`CREATE INDEX IF NOT EXISTS ix_eventos_obra ON eventos (obra_id)`,`CREATE INDEX IF NOT EXISTS ix_parcelas_obra ON parcelas (obra_id)`]},{versao:2,descricao:`compromissos com data e a próxima ação do trabalho`,passos:[`CREATE TABLE IF NOT EXISTS compromissos (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        obra_id TEXT NOT NULL,
        tipo_id TEXT NOT NULL DEFAULT '',
        titulo TEXT NOT NULL DEFAULT '',
        dia TEXT NOT NULL,
        hora TEXT,
        concluido_em TEXT,
        observacao TEXT NOT NULL DEFAULT '',
        criado_em TEXT NOT NULL,
        criado_por TEXT NOT NULL DEFAULT ''
      )`,`CREATE INDEX IF NOT EXISTS ix_compromissos_ws_dia ON compromissos (workspace_id, dia)`,`CREATE INDEX IF NOT EXISTS ix_compromissos_obra ON compromissos (obra_id)`,`ALTER TABLE obras ADD COLUMN proxima_acao TEXT NOT NULL DEFAULT ''`,`ALTER TABLE obras ADD COLUMN proxima_acao_em TEXT`,`CREATE INDEX IF NOT EXISTS ix_obras_proxima ON obras (workspace_id, proxima_acao_em)`]},{versao:3,descricao:`entidades da V1: tarefas, notas, comentários, contextos, lápides e sync`,passos:[`CREATE TABLE IF NOT EXISTS tarefas (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        cliente_id TEXT,
        obra_id TEXT,
        contexto_id TEXT,
        arquivo_id TEXT,
        nota_id TEXT,
        titulo TEXT NOT NULL,
        descricao TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'aberta',
        prioridade TEXT NOT NULL DEFAULT 'media',
        responsavel_id TEXT,
        prazo TEXT,
        concluida_em TEXT,
        checklist TEXT NOT NULL DEFAULT '[]',
        criado_em TEXT NOT NULL,
        atualizado_em TEXT NOT NULL,
        excluido_em TEXT
      )`,`CREATE TABLE IF NOT EXISTS notas (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        cliente_id TEXT,
        obra_id TEXT,
        contexto_id TEXT,
        arquivo_id TEXT,
        titulo TEXT NOT NULL DEFAULT '',
        conteudo TEXT NOT NULL DEFAULT '',
        tipo TEXT NOT NULL DEFAULT 'rapida',
        etiquetas TEXT NOT NULL DEFAULT '[]',
        fixada INTEGER NOT NULL DEFAULT 0,
        autor_id TEXT NOT NULL DEFAULT '',
        criado_em TEXT NOT NULL,
        atualizado_em TEXT NOT NULL,
        excluido_em TEXT
      )`,`CREATE TABLE IF NOT EXISTS comentarios (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        entidade TEXT NOT NULL,
        entidade_id TEXT NOT NULL,
        texto TEXT NOT NULL,
        autor_id TEXT NOT NULL DEFAULT '',
        criado_em TEXT NOT NULL,
        editado_em TEXT,
        excluido_em TEXT
      )`,`CREATE TABLE IF NOT EXISTS contextos (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        obra_id TEXT NOT NULL,
        nome TEXT NOT NULL,
        ordem INTEGER NOT NULL DEFAULT 0,
        criado_em TEXT NOT NULL,
        excluido_em TEXT
      )`,`CREATE UNIQUE INDEX IF NOT EXISTS ux_contextos_obra_nome ON contextos (obra_id, nome)`,`ALTER TABLE clientes ADD COLUMN excluido_em TEXT`,`ALTER TABLE obras ADD COLUMN excluido_em TEXT`,`ALTER TABLE arquivos ADD COLUMN excluido_em TEXT`,`ALTER TABLE compromissos ADD COLUMN excluido_em TEXT`,`ALTER TABLE arquivos ADD COLUMN contexto_id TEXT`,`ALTER TABLE arquivos ADD COLUMN provedor TEXT NOT NULL DEFAULT 'local'`,`ALTER TABLE arquivos ADD COLUMN revisao_remota TEXT`,`ALTER TABLE arquivos ADD COLUMN estado_sync TEXT NOT NULL DEFAULT 'sincronizado'`,`ALTER TABLE eventos ADD COLUMN entidade TEXT NOT NULL DEFAULT 'obra'`,`ALTER TABLE eventos ADD COLUMN entidade_id TEXT NOT NULL DEFAULT ''`,`ALTER TABLE eventos ADD COLUMN metadados TEXT NOT NULL DEFAULT '{}'`,`UPDATE eventos SET entidade_id = obra_id WHERE entidade_id = ''`,`INSERT OR IGNORE INTO tarefas (id, workspace_id, cliente_id, obra_id, titulo, prazo, criado_em, atualizado_em)
       SELECT 'pa-' || id, workspace_id, cliente_id, id, proxima_acao,
              proxima_acao_em, criado_em, criado_em
       FROM obras WHERE proxima_acao <> ''`,`UPDATE eventos SET tipo = 'tarefa-criada' WHERE tipo = 'proxima-acao'`,`UPDATE obras SET proxima_acao = '', proxima_acao_em = NULL`,`UPDATE eventos SET tipo = 'obra-arquivada' WHERE tipo = 'nota' AND texto = 'Obra arquivada'`,`UPDATE eventos SET tipo = 'obra-desarquivada'
       WHERE tipo = 'nota' AND texto = 'Obra trazida de volta ao quadro'`,`INSERT OR IGNORE INTO notas (id, workspace_id, obra_id, cliente_id, conteudo, autor_id, criado_em, atualizado_em)
       SELECT e.id, e.workspace_id, e.obra_id, o.cliente_id, e.texto, e.ator_id, e.em, e.em
       FROM eventos e LEFT JOIN obras o ON o.id = e.obra_id
       WHERE e.tipo = 'nota'`,`DELETE FROM eventos WHERE tipo = 'nota'`,`INSERT OR IGNORE INTO contextos (id, workspace_id, obra_id, nome, ordem, criado_em)
       SELECT lower(hex(randomblob(8))), o.workspace_id, o.id, j.value, CAST(j.key AS INTEGER), o.criado_em
       FROM obras o, json_each(o.ambientes) j
       WHERE trim(j.value) <> ''`,`INSERT OR IGNORE INTO contextos (id, workspace_id, obra_id, nome, ordem, criado_em)
       SELECT lower(hex(randomblob(8))), a.workspace_id, a.obra_id, a.ambiente, 999, min(a.criado_em)
       FROM arquivos a
       WHERE a.ambiente IS NOT NULL AND a.ambiente <> ''
         AND NOT EXISTS (SELECT 1 FROM contextos c WHERE c.obra_id = a.obra_id AND c.nome = a.ambiente)
       GROUP BY a.workspace_id, a.obra_id, a.ambiente`,`UPDATE arquivos SET contexto_id = (
         SELECT c.id FROM contextos c WHERE c.obra_id = arquivos.obra_id AND c.nome = arquivos.ambiente
       ) WHERE ambiente IS NOT NULL AND ambiente <> ''`,`CREATE INDEX IF NOT EXISTS ix_tarefas_ws_prazo ON tarefas (workspace_id, prazo)`,`CREATE INDEX IF NOT EXISTS ix_tarefas_obra ON tarefas (obra_id)`,`CREATE INDEX IF NOT EXISTS ix_notas_obra ON notas (obra_id)`,`CREATE INDEX IF NOT EXISTS ix_notas_cliente ON notas (cliente_id)`,`CREATE INDEX IF NOT EXISTS ix_comentarios_alvo ON comentarios (entidade, entidade_id)`,`CREATE INDEX IF NOT EXISTS ix_arquivos_contexto ON arquivos (contexto_id)`,`CREATE INDEX IF NOT EXISTS ix_eventos_entidade ON eventos (entidade, entidade_id)`]},{versao:4,descricao:`prioridade opcional no trabalho`,passos:[`ALTER TABLE obras ADD COLUMN prioridade TEXT`]},{versao:5,descricao:`o trabalho da marcenaria passa a se chamar projeto`,passos:[`UPDATE modelos
       SET dados = json_set(dados, '$.rotulos.obra',
         json('{"singular":"projeto","plural":"projetos","genero":"m"}'))
       WHERE json_extract(dados, '$.rotulos.obra.singular') = 'obra'`]},{versao:6,descricao:`entrada de arquivos e letra do código por espaço`,passos:[`ALTER TABLE arquivos ADD COLUMN pendente INTEGER NOT NULL DEFAULT 0`,`CREATE INDEX IF NOT EXISTS ix_arquivos_pendentes ON arquivos (workspace_id, pendente)`,`ALTER TABLE workspaces ADD COLUMN prefixo TEXT NOT NULL DEFAULT ''`]},{versao:7,descricao:`parcela apagada deixa lápide, para o desfazer alcançar`,passos:[`ALTER TABLE parcelas ADD COLUMN excluido_em TEXT`,`CREATE INDEX IF NOT EXISTS ix_parcelas_obra ON parcelas (workspace_id, obra_id)`]},{versao:8,descricao:`cadernos de notas`,passos:[`CREATE TABLE IF NOT EXISTS cadernos (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        nome TEXT NOT NULL,
        cor TEXT,
        ordem INTEGER NOT NULL DEFAULT 0,
        criado_em TEXT NOT NULL,
        excluido_em TEXT
      )`,`CREATE INDEX IF NOT EXISTS ix_cadernos_espaco ON cadernos (workspace_id)`,`ALTER TABLE notas ADD COLUMN caderno_id TEXT`]},{versao:9,descricao:`o texto que sai da nota passa a ter para onde ir`,passos:[`CREATE TABLE IF NOT EXISTS versoes_de_nota (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        nota_id TEXT NOT NULL,
        titulo TEXT NOT NULL DEFAULT '',
        conteudo TEXT NOT NULL DEFAULT '',
        criado_em TEXT NOT NULL
      )`,`CREATE INDEX IF NOT EXISTS ix_versoes_nota ON versoes_de_nota (nota_id, criado_em)`]},{versao:10,descricao:`a nota pode pedir para ser relida num dia`,passos:[`ALTER TABLE notas ADD COLUMN lembrete_em TEXT`]},{versao:11,descricao:`diagramas: o que se pensa desenhando`,passos:[`CREATE TABLE IF NOT EXISTS diagramas (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        cliente_id TEXT,
        obra_id TEXT,
        nome TEXT NOT NULL DEFAULT '',
        conteudo TEXT NOT NULL DEFAULT '{}',
        etiquetas TEXT NOT NULL DEFAULT '[]',
        criado_em TEXT NOT NULL,
        atualizado_em TEXT NOT NULL,
        excluido_em TEXT
      )`,`CREATE INDEX IF NOT EXISTS ix_diagramas_espaco ON diagramas (workspace_id)`]},{versao:12,descricao:`o dia em fluxo: foco, lugar na fila e pausa do trabalho`,passos:[`ALTER TABLE obras ADD COLUMN foco INTEGER NOT NULL DEFAULT 0`,`ALTER TABLE obras ADD COLUMN posicao_fila REAL`,`ALTER TABLE obras ADD COLUMN pausa TEXT`]},{versao:13,descricao:`a capa pode ser uma ilustração do banco de imagens`,passos:[`ALTER TABLE obras ADD COLUMN capa_ilustracao TEXT`]},{versao:14,descricao:`a cópia de cada nota em .md, na pasta do espaço`,passos:[`CREATE TABLE IF NOT EXISTS copias_de_nota (
        nota_id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        caminho TEXT NOT NULL,
        hash TEXT NOT NULL,
        parada_em TEXT
      )`,`CREATE INDEX IF NOT EXISTS ix_copias_espaco ON copias_de_nota (workspace_id)`]},{versao:15,descricao:`o arquivo na nuvem, por provedor`,passos:[`CREATE TABLE IF NOT EXISTS copias_na_nuvem (
        arquivo_id TEXT NOT NULL,
        workspace_id TEXT NOT NULL,
        provedor TEXT NOT NULL,
        conta TEXT NOT NULL,
        id_remoto TEXT NOT NULL,
        hash TEXT NOT NULL,
        enviado_em TEXT NOT NULL,
        PRIMARY KEY (arquivo_id, provedor)
      )`,`CREATE INDEX IF NOT EXISTS ix_nuvem_espaco ON copias_na_nuvem (workspace_id)`]},{versao:16,descricao:`o diário: quando e onde cada campo mudou`,passos:[`CREATE TABLE IF NOT EXISTS relogios_do_diario (
        chave TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        campos TEXT NOT NULL
      )`]},{versao:17,descricao:`o passo de etapa é uma tarefa marcada com a etapa`,passos:[`ALTER TABLE tarefas ADD COLUMN etapa_id TEXT`]},{versao:18,descricao:`a cópia na nuvem sabe se está na lixeira de lá`,passos:[`ALTER TABLE copias_na_nuvem ADD COLUMN na_lixeira_em TEXT`]},{versao:19,descricao:`a entrega prometida ao cliente, no projeto`,passos:[`ALTER TABLE obras ADD COLUMN entrega_em TEXT`]},{versao:20,descricao:`a hora em que a foto foi tirada, no arquivo`,passos:[`ALTER TABLE arquivos ADD COLUMN tirada_em TEXT`]},{versao:21,descricao:`a lápide do espaço`,passos:[`ALTER TABLE workspaces ADD COLUMN removido_em TEXT`]},{versao:22,descricao:`o arquiteto responsável pelo cliente`,passos:[`ALTER TABLE clientes ADD COLUMN arquiteto_responsavel TEXT`]},{versao:23,descricao:`a pasta da nuvem ligada a um espaço`,passos:[`CREATE TABLE IF NOT EXISTS vinculos (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        provedor TEXT NOT NULL,
        conta TEXT NOT NULL,
        raiz_id TEXT NOT NULL,
        raiz_nome TEXT NOT NULL,
        modo TEXT NOT NULL DEFAULT 'so-no-app',
        ligado_em TEXT NOT NULL,
        excluido_em TEXT
      )`,`CREATE TABLE IF NOT EXISTS pastas_ligadas (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        pasta_id TEXT NOT NULL,
        nome TEXT NOT NULL,
        pai_id TEXT NOT NULL,
        papel TEXT NOT NULL,
        alvo_id TEXT
      )`,`CREATE INDEX IF NOT EXISTS pastas_ligadas_espaco ON pastas_ligadas (workspace_id)`,`CREATE TABLE IF NOT EXISTS origens (
        arquivo_id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        provedor TEXT NOT NULL,
        id_remoto TEXT NOT NULL,
        pai_id TEXT NOT NULL,
        nome_la TEXT NOT NULL,
        revisao TEXT NOT NULL DEFAULT '',
        bytes INTEGER NOT NULL DEFAULT 0,
        modificado_la TEXT,
        hash_sincronizado TEXT,
        revisao_sincronizada TEXT
      )`,`CREATE INDEX IF NOT EXISTS origens_espaco ON origens (workspace_id)`,`CREATE TABLE IF NOT EXISTS reorganizacoes (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        em TEXT NOT NULL,
        passos TEXT NOT NULL,
        desfeita_em TEXT
      )`,`ALTER TABLE arquivos ADD COLUMN colocado_a_mao INTEGER NOT NULL DEFAULT 0`]},{versao:24,descricao:`de quem é o arquivo e quando vence`,passos:[`ALTER TABLE arquivos ADD COLUMN pessoa TEXT`,`ALTER TABLE arquivos ADD COLUMN vence_em TEXT`]},{versao:25,descricao:`o documento fixado no Início do Pessoal`,passos:[`ALTER TABLE arquivos ADD COLUMN fixado INTEGER NOT NULL DEFAULT 0`]},{versao:26,descricao:`a pasta livre dentro do tipo`,passos:[`ALTER TABLE arquivos ADD COLUMN subpasta TEXT`]},{versao:27,descricao:`o compromisso que se repete`,passos:[`ALTER TABLE compromissos ADD COLUMN repete TEXT`]},{versao:28,descricao:`o arquivo que subiu do celular`,passos:[`ALTER TABLE arquivos ADD COLUMN na_conta INTEGER NOT NULL DEFAULT 0`]},{versao:29,descricao:`as contas do mês: o que se paga e o que entra`,passos:[`CREATE TABLE IF NOT EXISTS series (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        lado TEXT NOT NULL DEFAULT 'sai',
        titulo TEXT NOT NULL DEFAULT '',
        valor REAL,
        dia TEXT NOT NULL,
        repete TEXT NOT NULL DEFAULT 'mes',
        vezes INTEGER,
        encerrada_em TEXT,
        obra_id TEXT,
        criado_em TEXT NOT NULL,
        excluido_em TEXT
      )`,`CREATE INDEX IF NOT EXISTS ix_series_espaco ON series (workspace_id)`,`CREATE TABLE IF NOT EXISTS lancamentos (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        serie_id TEXT,
        vez TEXT,
        lado TEXT NOT NULL DEFAULT 'sai',
        titulo TEXT NOT NULL DEFAULT '',
        valor REAL,
        dia TEXT NOT NULL,
        feito_em TEXT,
        obra_id TEXT,
        boleto_id TEXT,
        comprovante_id TEXT,
        pulada INTEGER NOT NULL DEFAULT 0,
        observacao TEXT NOT NULL DEFAULT '',
        criado_em TEXT NOT NULL,
        excluido_em TEXT
      )`,`CREATE INDEX IF NOT EXISTS ix_lancamentos_espaco ON lancamentos (workspace_id, dia)`,`CREATE INDEX IF NOT EXISTS ix_lancamentos_serie ON lancamentos (serie_id, vez)`]},{versao:30,descricao:`o dia em que se pretende fazer, e o ambiente, na tarefa`,passos:[`ALTER TABLE tarefas ADD COLUMN planejada_para TEXT`,`ALTER TABLE tarefas ADD COLUMN ambiente TEXT`]},{versao:31,descricao:`o progresso do Estudo da Psicologia`,passos:[`CREATE TABLE IF NOT EXISTS estudo_progresso (
        id TEXT PRIMARY KEY,
        workspace_id TEXT NOT NULL,
        aula_id TEXT NOT NULL,
        sessoes TEXT NOT NULL DEFAULT '[]',
        tentativa TEXT,
        recuperacao TEXT NOT NULL DEFAULT '[]',
        revisoes TEXT NOT NULL DEFAULT '[]',
        atualizado_em TEXT NOT NULL
      )`,`CREATE INDEX IF NOT EXISTS ix_estudo_espaco ON estudo_progresso (workspace_id)`]},{versao:32,descricao:`o endereço da obra`,passos:[`ALTER TABLE obras ADD COLUMN endereco TEXT`]},{versao:33,descricao:`o lugar do subprojeto`,passos:[`ALTER TABLE obras ADD COLUMN lugar TEXT`]},{versao:34,descricao:`entrega de simulado em uma só gravação`,passos:[`CREATE VIEW IF NOT EXISTS entrega_simulado (modelo_id, workspace_id, antes, dados, progressos)
        AS SELECT NULL, NULL, NULL, NULL, NULL WHERE 0`,`CREATE TRIGGER IF NOT EXISTS entrega_simulado_inteira INSTEAD OF INSERT ON entrega_simulado
       BEGIN
         SELECT RAISE(ABORT, 'O estudo mudou. Confira o simulado e tente entregar de novo.')
           WHERE NOT EXISTS (SELECT 1 FROM modelos WHERE id = NEW.modelo_id
             AND workspace_id = NEW.workspace_id AND dados = NEW.antes)
           OR EXISTS (
             SELECT 1 FROM json_each(NEW.progressos) AS item
             LEFT JOIN estudo_progresso AS p ON p.id = json_extract(item.value, '$.id')
             WHERE p.atualizado_em IS NOT json_extract(item.value, '$.anterior')
               OR (p.id IS NOT NULL AND p.workspace_id <> NEW.workspace_id)
           );
         INSERT INTO estudo_progresso (id, workspace_id, aula_id, sessoes, tentativa, recuperacao, revisoes, atualizado_em)
           SELECT json_extract(value, '$.id'), NEW.workspace_id, json_extract(value, '$.aulaId'),
             json_extract(value, '$.sessoes'), json_extract(value, '$.tentativa'),
             json_extract(value, '$.recuperacao'), json_extract(value, '$.revisoes'), json_extract(value, '$.atualizadoEm')
           FROM json_each(NEW.progressos) WHERE 1
           ON CONFLICT (id) DO UPDATE SET sessoes=excluded.sessoes, tentativa=excluded.tentativa,
             recuperacao=excluded.recuperacao, revisoes=excluded.revisoes, atualizado_em=excluded.atualizado_em;
         UPDATE modelos SET dados = NEW.dados WHERE id = NEW.modelo_id AND workspace_id = NEW.workspace_id;
       END`]},{versao:35,descricao:`dia original dos compromissos mensais ou anuais`,passos:[`ALTER TABLE compromissos ADD COLUMN dia_da_serie INTEGER`]},{versao:36,descricao:`ajustes de séries, baixas parciais e gravação indivisível das contas`,passos:[`ALTER TABLE series ADD COLUMN ajustes TEXT`,`ALTER TABLE lancamentos ADD COLUMN parciais TEXT`,`ALTER TABLE lancamentos ADD COLUMN origem_da_versao TEXT`,`CREATE INDEX IF NOT EXISTS ix_contas_boleto ON lancamentos (workspace_id, boleto_id)
         WHERE boleto_id IS NOT NULL AND excluido_em IS NULL`,`CREATE INDEX IF NOT EXISTS ix_contas_comprovante ON lancamentos (workspace_id, comprovante_id)
         WHERE comprovante_id IS NOT NULL AND excluido_em IS NULL`,`CREATE TABLE IF NOT EXISTS revisoes_de_contas (workspace_id TEXT PRIMARY KEY, numero INTEGER NOT NULL)`,...[`series`,`lancamentos`].flatMap(e=>[`INSERT`,`UPDATE`,`DELETE`].map(t=>`CREATE TRIGGER IF NOT EXISTS revisao_${e}_${t} AFTER ${t} ON ${e}
           BEGIN
             INSERT INTO revisoes_de_contas (workspace_id, numero) VALUES (${t===`DELETE`?`OLD`:`NEW`}.workspace_id, 1)
             ON CONFLICT (workspace_id) DO UPDATE SET numero = numero + 1;
           END`)),`CREATE VIEW IF NOT EXISTS lancamentos_e_series (workspace_id, revisao, documentos, series, lancamentos)
         AS SELECT NULL, NULL, NULL, NULL, NULL WHERE 0`,`CREATE TRIGGER IF NOT EXISTS altera_contas INSTEAD OF INSERT ON lancamentos_e_series
       BEGIN
         SELECT RAISE(ABORT, 'As contas mudaram. Confira os dados atualizados e tente novamente.')
           WHERE COALESCE((SELECT numero FROM revisoes_de_contas WHERE workspace_id = NEW.workspace_id), 0) <> NEW.revisao;
         SELECT RAISE(ABORT, 'O documento mudou ou não está disponível neste espaço. Confira o arquivo antes de vincular.')
           WHERE EXISTS (SELECT 1 FROM json_each(NEW.documentos) AS item
             WHERE NOT EXISTS (SELECT 1 FROM arquivos WHERE id = json_extract(item.value, '$.id')
               AND workspace_id = NEW.workspace_id AND excluido_em IS NULL
               AND (json_extract(item.value, '$.hash') IS NULL OR (hash = json_extract(item.value, '$.hash')
                 AND bytes = json_extract(item.value, '$.bytes')))));
         ${[`series`,`lancamentos`].map(e=>`
         SELECT RAISE(ABORT, 'A conta mudou ou a identificação já está em uso.')
           WHERE EXISTS (SELECT 1 FROM json_each(NEW.${e}) AS item
             LEFT JOIN ${e} AS t ON t.id = json_extract(item.value, '$.depois.id')
             WHERE (t.id IS NULL) <> (json_extract(item.value, '$.antes') IS NULL)
               OR t.workspace_id <> NEW.workspace_id
               OR json_extract(item.value, '$.depois.workspaceId') IS NOT NEW.workspace_id);`).join(``)}
         INSERT INTO series (id, workspace_id, lado, titulo, valor, dia, repete, vezes, encerrada_em,
           obra_id, criado_em, ajustes, excluido_em)
           SELECT json_extract(value, '$.depois.id'), NEW.workspace_id, json_extract(value, '$.depois.lado'),
             json_extract(value, '$.depois.titulo'), json_extract(value, '$.depois.valor'), json_extract(value, '$.depois.dia'),
             json_extract(value, '$.depois.repete'), json_extract(value, '$.depois.vezes'), json_extract(value, '$.depois.encerradaEm'),
             json_extract(value, '$.depois.obraId'), json_extract(value, '$.depois.criadoEm'),
             json_extract(value, '$.depois.ajustes'), json_extract(value, '$.depois.excluidoEm')
           FROM json_each(NEW.series) WHERE 1
           ON CONFLICT (id) DO UPDATE SET lado=excluded.lado, titulo=excluded.titulo, valor=excluded.valor,
             dia=excluded.dia, repete=excluded.repete, vezes=excluded.vezes, encerrada_em=excluded.encerrada_em,
             obra_id=excluded.obra_id, ajustes=excluded.ajustes, excluido_em=excluded.excluido_em;
         INSERT INTO lancamentos (id, workspace_id, serie_id, vez, lado, titulo, valor, dia, feito_em, obra_id,
            boleto_id, comprovante_id, pulada, observacao, criado_em, parciais, origem_da_versao, excluido_em)
           SELECT json_extract(value, '$.depois.id'), NEW.workspace_id, json_extract(value, '$.depois.serieId'),
             json_extract(value, '$.depois.vez'), json_extract(value, '$.depois.lado'), json_extract(value, '$.depois.titulo'),
             json_extract(value, '$.depois.valor'), json_extract(value, '$.depois.dia'), json_extract(value, '$.depois.feitoEm'),
             json_extract(value, '$.depois.obraId'), json_extract(value, '$.depois.boletoId'),
             json_extract(value, '$.depois.comprovanteId'), json_extract(value, '$.depois.pulada'),
             json_extract(value, '$.depois.observacao'), json_extract(value, '$.depois.criadoEm'),
             json_extract(value, '$.depois.parciais'), json_extract(value, '$.depois.origemDaVersao'),
             json_extract(value, '$.depois.excluidoEm')
           FROM json_each(NEW.lancamentos) WHERE 1
           ON CONFLICT (id) DO UPDATE SET serie_id=excluded.serie_id, vez=excluded.vez, lado=excluded.lado,
             titulo=excluded.titulo, valor=excluded.valor, dia=excluded.dia, feito_em=excluded.feito_em,
             obra_id=excluded.obra_id, boleto_id=excluded.boleto_id, comprovante_id=excluded.comprovante_id,
             pulada=excluded.pulada, observacao=excluded.observacao, parciais=excluded.parciais, excluido_em=excluded.excluido_em;
       END`]},{versao:37,descricao:`contas financeiras, transferências, vínculos e planejamento do Pessoal`,passos:[`CREATE TABLE IF NOT EXISTS registrosFinanceiros (
        id TEXT PRIMARY KEY, workspace_id TEXT NOT NULL, tipo TEXT NOT NULL,
        dados TEXT NOT NULL, criado_em TEXT NOT NULL, excluido_em TEXT
      )`,`CREATE INDEX IF NOT EXISTS ix_financas_espaco ON registrosFinanceiros (workspace_id, criado_em, id)`,...[`INSERT`,`UPDATE`,`DELETE`].map(e=>`CREATE TRIGGER IF NOT EXISTS revisao_financeira_${e} AFTER ${e} ON registrosFinanceiros
         BEGIN
           INSERT INTO revisoes_de_contas (workspace_id, numero) VALUES (${e===`DELETE`?`OLD`:`NEW`}.workspace_id, 1)
           ON CONFLICT (workspace_id) DO UPDATE SET numero = numero + 1;
         END`),`CREATE VIEW IF NOT EXISTS operacao_financeira
          (id, workspace_id, tipo, dados, criado_em, excluido_em, revisao, novo)
          AS SELECT NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL WHERE 0`,`CREATE TRIGGER IF NOT EXISTS grava_financeiro INSTEAD OF INSERT ON operacao_financeira
       BEGIN
         SELECT RAISE(ABORT, 'As contas mudaram. Confira os registros e tente novamente.')
           WHERE NOT EXISTS (SELECT 1 FROM workspaces WHERE id=NEW.workspace_id AND removido_em IS NULL)
            OR COALESCE((SELECT numero FROM revisoes_de_contas WHERE workspace_id=NEW.workspace_id), 0) <> NEW.revisao
            OR EXISTS (SELECT 1 FROM registrosFinanceiros WHERE id=NEW.id AND (workspace_id<>NEW.workspace_id OR NEW.novo=1));
         INSERT INTO registrosFinanceiros (id, workspace_id, tipo, dados, criado_em, excluido_em)
         VALUES (NEW.id, NEW.workspace_id, NEW.tipo, NEW.dados, NEW.criado_em, NEW.excluido_em)
         ON CONFLICT (id) DO UPDATE SET dados=excluded.dados, excluido_em=excluded.excluido_em;
       END`]},{versao:38,descricao:`pausa, retomada e desfazer do trabalho em uma só gravação`,passos:[`CREATE VIEW IF NOT EXISTS troca_de_trabalho (workspace_id, ultimo, destino_id, espera, eventos, desfazer)
        AS SELECT NULL, NULL, NULL, NULL, NULL, NULL WHERE 0`,`CREATE TRIGGER IF NOT EXISTS aplica_troca_de_trabalho INSTEAD OF INSERT ON troca_de_trabalho
       BEGIN
         SELECT RAISE(ABORT, 'O trabalho mudou. Confira a ficha antes de continuar.')
         WHERE NOT EXISTS (SELECT 1 FROM workspaces WHERE id=NEW.workspace_id AND removido_em IS NULL)
           OR (SELECT id FROM eventos WHERE workspace_id=NEW.workspace_id AND tipo IN ('trabalho-comecado','parei-em')
                 ORDER BY em DESC, id DESC LIMIT 1) IS NOT NEW.ultimo
           OR json_array_length(NEW.eventos) NOT BETWEEN 1 AND 3
           OR EXISTS (
             SELECT 1 FROM json_each(NEW.eventos) AS item
             LEFT JOIN obras AS o ON o.id=json_extract(item.value,'$.obraId')
             WHERE o.id IS NULL OR o.workspace_id<>NEW.workspace_id OR o.excluido_em IS NOT NULL OR o.arquivada<>0
                OR json_extract(item.value,'$.workspaceId') IS NOT NEW.workspace_id
                OR json_extract(item.value,'$.tipo') NOT IN ('trabalho-comecado','parei-em','obra-retomada')
           )
           OR (NEW.destino_id IS NOT NULL AND (NEW.desfazer=1 OR NEW.espera IS NULL)
               AND EXISTS (SELECT 1 FROM obras WHERE workspace_id=NEW.workspace_id AND id=NEW.destino_id AND pausa IS NOT NULL));

         DELETE FROM eventos WHERE NEW.desfazer=1 AND workspace_id=NEW.workspace_id
           AND id IN (SELECT json_extract(value,'$.id') FROM json_each(NEW.eventos))
           AND EXISTS (
             SELECT 1 FROM json_each(NEW.eventos) AS item
             WHERE eventos.id=json_extract(item.value,'$.id') AND eventos.obra_id=json_extract(item.value,'$.obraId')
               AND eventos.em=json_extract(item.value,'$.em') AND eventos.tipo=json_extract(item.value,'$.tipo')
               AND eventos.texto=json_extract(item.value,'$.texto') AND eventos.ator_id=json_extract(item.value,'$.atorId')
               AND eventos.metadados=json_extract(item.value,'$.metadados')
           );
         SELECT RAISE(ABORT, 'O histórico mudou. Confira a ficha antes de desfazer.')
           WHERE NEW.desfazer=1 AND changes()<>json_array_length(NEW.eventos);

         INSERT INTO eventos (id, workspace_id, obra_id, tipo, texto, ator_id, em, entidade, entidade_id, metadados)
           SELECT json_extract(value,'$.id'), NEW.workspace_id, json_extract(value,'$.obraId'),
             json_extract(value,'$.tipo'), json_extract(value,'$.texto'), json_extract(value,'$.atorId'),
             json_extract(value,'$.em'), 'obra', json_extract(value,'$.obraId'), json_extract(value,'$.metadados')
           FROM json_each(NEW.eventos) WHERE NEW.desfazer=0;
         SELECT RAISE(ABORT, 'O histórico mudou. Confira a ficha antes de trocar.')
           WHERE NEW.desfazer=0 AND changes()<>json_array_length(NEW.eventos);

         UPDATE obras SET pausa=CASE WHEN NEW.desfazer=1 THEN NEW.espera ELSE NULL END
           WHERE NEW.espera IS NOT NULL AND workspace_id=NEW.workspace_id AND id=NEW.destino_id
             AND excluido_em IS NULL AND arquivada=0
             AND ((NEW.desfazer=1 AND pausa IS NULL) OR (NEW.desfazer=0 AND pausa=NEW.espera));
         SELECT RAISE(ABORT, 'A espera mudou. Confira a ficha antes de continuar.')
           WHERE NEW.espera IS NOT NULL AND changes()<>1;
       END`]},{versao:39,descricao:`criação, cópia e primeiro uso de um espaço em uma única gravação`,passos:[`CREATE VIEW IF NOT EXISTS conteudo_do_espaco (workspace_id) AS ${[`clientes`,`obras`,`arquivos`,`eventos`,`parcelas`,`medicoes`,`compromissos`,`tarefas`,`notas`,`comentarios`,`contextos`,`cadernos`,`versoes_de_nota`,`diagramas`,`copias_de_nota`,`copias_na_nuvem`,`vinculos`,`pastas_ligadas`,`origens`,`reorganizacoes`,`series`,`lancamentos`,`estudo_progresso`,`registrosFinanceiros`].map(e=>`SELECT workspace_id FROM ${e}`).join(` UNION ALL `)}`,`CREATE VIEW IF NOT EXISTS inicio_do_espaco (
         id, anterior, nome, dono_id, pasta, modelo_id, sequencia, criado_em, prefixo,
         nome_modelo, dados, areas, origem_id, origem_modelo, origem_nome, origem_dados)
       AS SELECT NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL,NULL WHERE 0`,`CREATE TRIGGER IF NOT EXISTS aplica_inicio_do_espaco INSTEAD OF INSERT ON inicio_do_espaco
       BEGIN
         SELECT RAISE(ABORT, 'O espaço de origem mudou ou foi excluído. Confira a estrutura antes de copiar.')
           WHERE NEW.origem_id IS NOT NULL AND NOT EXISTS (
             SELECT 1 FROM workspaces w JOIN modelos m ON m.id=w.modelo_id AND m.workspace_id=w.id
             WHERE w.id=NEW.origem_id AND w.removido_em IS NULL AND m.id=NEW.origem_modelo
               AND m.nome=NEW.origem_nome AND m.dados=NEW.origem_dados);
         SELECT RAISE(ABORT, 'O espaço aberto mudou. Confira o espaço escolhido.')
           WHERE NEW.anterior IS NOT NULL AND (
             (SELECT valor FROM app WHERE chave='ativo') IS NOT NEW.id
             OR NOT EXISTS (SELECT 1 FROM workspaces WHERE id=NEW.id AND modelo_id=NEW.anterior AND removido_em IS NULL));
         SELECT RAISE(ABORT, 'Este espaço já tem coisas dentro. Crie um espaço novo.')
           WHERE NEW.anterior IS NOT NULL AND EXISTS (SELECT 1 FROM conteudo_do_espaco WHERE workspace_id=NEW.id);
         SELECT RAISE(ABORT, 'A pasta ou a sigla acabou de ser usada. Tente criar o espaço novamente.')
           WHERE EXISTS (SELECT 1 FROM workspaces WHERE id<>NEW.id
              AND (pasta=NEW.pasta COLLATE NOCASE OR prefixo=NEW.prefixo COLLATE NOCASE));

         INSERT INTO modelos (id,workspace_id,nome,dados) VALUES (NEW.modelo_id,NEW.id,NEW.nome_modelo,NEW.dados);
         INSERT INTO workspaces (id,nome,dono_id,pasta,modelo_id,sequencia,criado_em,prefixo)
           SELECT NEW.id,NEW.nome,NEW.dono_id,NEW.pasta,NEW.modelo_id,NEW.sequencia,NEW.criado_em,NEW.prefixo
           WHERE NEW.anterior IS NULL;
         UPDATE workspaces SET nome=NEW.nome, pasta=NEW.pasta, modelo_id=NEW.modelo_id,
           sequencia=NEW.sequencia, prefixo=NEW.prefixo WHERE id=NEW.id AND NEW.anterior IS NOT NULL;
         INSERT INTO clientes (id,workspace_id,codigo,nome,pasta,criado_em)
           SELECT json_extract(value,'$.cliente.id'), NEW.id, json_extract(value,'$.cliente.codigo'),
             json_extract(value,'$.cliente.nome'), json_extract(value,'$.cliente.pasta'), json_extract(value,'$.cliente.criadoEm')
           FROM json_each(NEW.areas);
         INSERT INTO obras (id,workspace_id,cliente_id,numero,titulo,etapa_id,etapa_desde,pasta,aparencia_id,criado_em)
           SELECT json_extract(value,'$.obra.id'), NEW.id, json_extract(value,'$.cliente.id'),
             json_extract(value,'$.obra.numero'), json_extract(value,'$.obra.titulo'), json_extract(value,'$.obra.etapaId'),
             json_extract(value,'$.obra.etapaDesde'), json_extract(value,'$.obra.pasta'),
             json_extract(value,'$.obra.aparenciaId'), json_extract(value,'$.obra.criadoEm')
           FROM json_each(NEW.areas);
         INSERT INTO eventos (id,workspace_id,obra_id,tipo,texto,ator_id,em,entidade,entidade_id,metadados)
           SELECT json_extract(value,'$.evento.id'), NEW.id, json_extract(value,'$.obra.id'),
             json_extract(value,'$.evento.tipo'), json_extract(value,'$.evento.texto'), NEW.dono_id,
             json_extract(value,'$.evento.em'), 'obra', json_extract(value,'$.obra.id'), json_extract(value,'$.evento.metadados')
           FROM json_each(NEW.areas);
         INSERT INTO app (chave,valor) VALUES ('ativo',NEW.id)
           ON CONFLICT (chave) DO UPDATE SET valor=excluded.valor;
       END`]},{versao:40,descricao:`Mercado do Pessoal por espaço, dono e perfil, com revisão de escrita`,passos:[`CREATE TABLE IF NOT EXISTS mercados (
        workspace_id TEXT NOT NULL, dono_id TEXT NOT NULL, perfil TEXT NOT NULL,
        revisao INTEGER NOT NULL CHECK(revisao>0), dados TEXT NOT NULL CHECK(json_valid(dados)),
        PRIMARY KEY(workspace_id, perfil)
      )`,`CREATE TRIGGER IF NOT EXISTS protege_mercado_do_espaco BEFORE UPDATE OF modelo_id, dono_id ON workspaces
       WHEN (NEW.modelo_id<>OLD.modelo_id OR NEW.dono_id<>OLD.dono_id)
         AND EXISTS (SELECT 1 FROM mercados WHERE workspace_id=OLD.id)
       BEGIN
         SELECT RAISE(ABORT, 'Este espaço já tem compras. Crie um espaço novo.');
       END`]},{versao:41,descricao:`Excluir ou recuperar o espaço e abrir o destino em uma só operação`,passos:[`CREATE VIEW IF NOT EXISTS muda_espaco_ativo (origem, destino, exclusao) AS SELECT NULL,NULL,NULL WHERE 0`,`CREATE TRIGGER IF NOT EXISTS aplica_mudanca_de_espaco INSTEAD OF INSERT ON muda_espaco_ativo
       BEGIN
         SELECT RAISE(ABORT, 'Não encontrei o espaço a recuperar.')
           WHERE NOT EXISTS (SELECT 1 FROM workspaces WHERE id=NEW.origem);
         SELECT RAISE(ABORT, 'Os espaços mudaram. Confira o espaço aberto e o destino antes de excluir.')
           WHERE NEW.exclusao IS NOT NULL AND (
             (SELECT valor FROM app WHERE chave='ativo') IS NOT NEW.origem
             OR NEW.origem=NEW.destino
             OR NOT EXISTS (SELECT 1 FROM workspaces WHERE id=NEW.origem AND removido_em IS NULL)
             OR NOT EXISTS (SELECT 1 FROM workspaces WHERE id=NEW.destino AND removido_em IS NULL));
         SELECT RAISE(ABORT, 'Confira o espaço a recuperar.')
           WHERE NEW.exclusao IS NULL AND NEW.origem IS NOT NEW.destino;
         UPDATE workspaces SET removido_em=NEW.exclusao WHERE id=NEW.origem;
         INSERT INTO app (chave,valor) VALUES ('ativo',NEW.destino)
           ON CONFLICT (chave) DO UPDATE SET valor=excluded.valor;
       END`]}],B=(e,t=``)=>e==null?t:String(e),V=e=>e==null||e===``?null:String(e),H=(e,t=0)=>e==null?t:Number(e),U=e=>e===!0||Number(e)===1,W=e=>+!!e;function G(e,t){try{return JSON.parse(B(e,``))??t}catch{return t}}var K=class K{filaDoEstudo=new P;ativo=``;bd;disco;caminho;fila=Promise.resolve();constructor(e,t){this.bd=e,this.caminho=t}static async abre(e){let t=L(e,R),{default:n}=await F(async()=>{let{default:e}=await import(`./dist-js-DqHibirN.js`);return{default:e}},__vite__mapDeps([0,1,2])),r=await n.load(`sqlite:${t}`),{ArmazemDisco:i}=await F(async()=>{let{ArmazemDisco:e}=await import(`./index-CREg4-jZ.js`).then(e=>e.mn);return{ArmazemDisco:e}},__vite__mapDeps([3,2,1,4,5]));return K.comBanco(r,t,new i(e))}static async comBanco(e,t,n){let r=new K(e,t);return r.disco=n,await r.migra(),r}async migra(){await this.bd.execute(`CREATE TABLE IF NOT EXISTS app (chave TEXT PRIMARY KEY, valor TEXT NOT NULL)`);let e=await this.versaoDoEsquema();if(e>41)throw Error(`Este banco pertence a uma versão mais nova do Nimbo. Atualize antes de abrir.`);if(!Number.isSafeInteger(e)||e<0)throw Error(`Não consegui confirmar a versão do banco.`);e>=40&&await this.confereMercado(!1),e>=41&&await this.confereTrocaDeEspaco(!1);for(let t of z)if(!(t.versao<=e)){t.versao===40&&await this.confereMercado(!0),t.versao===41&&await this.confereTrocaDeEspaco(!0);for(let e of t.passos){let t=/^\s*ALTER TABLE (\w+) ADD COLUMN (\w+)/i.exec(e);t&&await this.temColuna(t[1],t[2])||await this.bd.execute(e)}t.versao===40&&await this.confereMercado(!1),t.versao===41&&await this.confereTrocaDeEspaco(!1),await this.gravaAjuste(`versao`,String(t.versao))}this.ativo=await this.ajuste(`ativo`)??``}async confereMercado(e){let t=z.find(e=>e.versao===40).passos,n=await this.bd.select(`SELECT name, sql FROM sqlite_master WHERE name IN ('mercados', 'protege_mercado_do_espaco')`),r=e=>B(e).replace(/\bIF NOT EXISTS\s+/i,``).replace(/\s+/g,` `).trim();for(let[i,a]of[`mercados`,`protege_mercado_do_espaco`].entries()){let o=n.find(e=>e.name===a);if((o||!e)&&(!o||r(o.sql)!==r(t[i])))throw Error(`Não consegui confirmar a estrutura do Mercado. Preserve a pasta original e confira uma cópia antes de tentar de novo.`)}}async confereTrocaDeEspaco(e){let t=z.find(e=>e.versao===41).passos,n=await this.bd.select(`SELECT name, sql FROM sqlite_master WHERE name IN ('muda_espaco_ativo', 'aplica_mudanca_de_espaco')`),r=e=>B(e).replace(/\bIF NOT EXISTS\s+/i,``).replace(/\s+/g,` `).trim();for(let[i,a]of[`muda_espaco_ativo`,`aplica_mudanca_de_espaco`].entries()){let o=n.find(e=>e.name===a);if((o||!e)&&(!o||r(o.sql)!==r(t[i])))throw Error(`Não consegui confirmar a proteção da troca de espaço. Preserve a pasta original e confira uma cópia.`)}}async temColuna(e,t){return(await this.bd.select(`SELECT name FROM pragma_table_info($1) WHERE name = $2`,[e,t])).length>0}async versaoDoEsquema(){let[e]=await this.bd.select(`SELECT valor FROM app WHERE chave = $1`,[`versao`]);return e?Number(e.valor):0}async ajuste(e){try{let t=await this.bd.select(`SELECT valor FROM app WHERE chave = $1`,[e]);return t[0]?B(t[0].valor):null}catch{return null}}async tiraAjuste(e){await this.bd.execute(`DELETE FROM app WHERE chave = $1`,[e])}async restauracaoInterrompida(){return this.enfileira(()=>this.leRestauracao())}async leRestauracao(){let[e]=await this.bd.select(`SELECT valor FROM app WHERE chave = $1`,[`restauracao`]);return f(e?B(e.valor):null)}async esqueceRestauracao(){return this.enfileira(()=>this.tiraAjuste(`restauracao`))}async gravaAjuste(e,t){await this.bd.execute(`INSERT INTO app (chave, valor) VALUES ($1, $2)
       ON CONFLICT (chave) DO UPDATE SET valor = excluded.valor`,[e,t])}async fecha(){return this.enfileira(async()=>{await this.bd.execute(`PRAGMA wal_checkpoint(TRUNCATE)`).catch(()=>void 0),await this.bd.close?.()})}enfileira(e){let t=this.fila.then(e,e);return this.fila=t.catch(()=>void 0),t}async conta(e){return H((await this.bd.select(`SELECT COUNT(*) AS n FROM ${e}`))[0]?.n,0)}async vazio(){return await this.conta(`workspaces`)===0}async garanteEspaco(e=!1){if(await this.vazio()){await this.criaEspacoInterno(`Marcenaria`,`marcenaria`,{provisorio:e});return}if(this.ativo){let[t]=await this.bd.select(`SELECT w.*, a.valor AS provisorio FROM workspaces w
         LEFT JOIN app a ON a.chave='cadastro:' || w.modelo_id
         WHERE w.id = $1 AND w.removido_em IS NULL`,[this.ativo]);if(t){if(!e&&this.disco&&t.provisorio===this.ativo){let[e]=await this.bd.select(`SELECT 1 FROM conteudo_do_espaco WHERE workspace_id=$1
               UNION ALL SELECT 1 FROM mercados WHERE workspace_id=$2 LIMIT 1`,[this.ativo,this.ativo]);e||await this.criaEspacoInterno(`Marcenaria`,`marcenaria`,{anterior:K.paraWorkspace(t)})}return}}let[t]=await this.bd.select(`SELECT w.id FROM app a JOIN workspaces w ON w.id=a.valor
       WHERE a.chave='ativo' AND w.removido_em IS NULL`);if(t){this.ativo=B(t.id);return}let n=await this.bd.select(`SELECT id FROM workspaces WHERE removido_em IS NULL ORDER BY criado_em LIMIT 1`);n.length?await this.trocaWorkspace(B(n[0]?.id)):await this.criaEspacoInterno(`Marcenaria`,`marcenaria`)}async garantePrefixos(){let e=await this.bd.select(`SELECT id, nome, prefixo FROM workspaces ORDER BY criado_em`),t=e.map(e=>B(e.prefixo)).filter(Boolean);for(let n of e){if(B(n.prefixo))continue;let e=a(B(n.nome),t);t.push(e),await this.bd.execute(`UPDATE workspaces SET prefixo = $1 WHERE id = $2`,[e,B(n.id)])}}static paraWorkspace(e){return{id:B(e.id),nome:B(e.nome),donoId:B(e.dono_id),pasta:B(e.pasta),modeloId:B(e.modelo_id),sequencia:H(e.sequencia,1),criadoEm:B(e.criado_em),prefixo:B(e.prefixo)||void 0,removidoEm:V(e.removido_em)}}static paraModelo(e){return o(K.modeloComoEsta(e),j)}static modeloComoEsta(e){let t=G(e.dados,{etapas:[],slots:[],ambientesComuns:[],aparencias:[],origens:[],tiposDeCompromisso:[],rotulos:{cliente:{singular:`cliente`,plural:`clientes`,genero:`m`},obra:{singular:`trabalho`,plural:`trabalhos`,genero:`m`}}});return{id:B(e.id),workspaceId:B(e.workspace_id),nome:B(e.nome),...t}}async espaco(e){let t=(await this.bd.select(`SELECT * FROM workspaces WHERE id = $1`,[e]))[0]??(await this.bd.select(`SELECT * FROM workspaces ORDER BY criado_em LIMIT 1`))[0],n=K.paraWorkspace(t??{});for(let e=0;e<3;e++){let e=await this.linhaDoModelo(n.modeloId),t=K.modeloComoEsta(e),r=o(t,j);if(r===t||await this.substituiSeAtual(r,e))return{workspace:n,modelo:r}}throw Error(`O modelo mudou durante a abertura. Tente abrir o espaço novamente.`)}async carregaWorkspace({primeiroUso:e=!1}={}){return this.enfileira(async()=>(await this.garanteEspaco(e),await this.garantePrefixos(),this.espaco(this.ativo)))}async listaWorkspaces(){return this.enfileira(async()=>{let e=await this.bd.select(`SELECT id FROM workspaces ORDER BY criado_em`),t=[];for(let n of e)t.push(await this.espaco(B(n.id)));return t})}async resumoDosEspacos(e,t){let{resumoNoSqlite:n}=await F(async()=>{let{resumoNoSqlite:e}=await import(`./resumoDaCentral-XZtmIvxL.js`);return{resumoNoSqlite:e}},__vite__mapDeps([6,4,2]));return n(this.bd,e,t)}async trocaWorkspace(e){e&&(await this.gravaAjuste(`ativo`,e),this.ativo=e)}async criaWorkspace(e,t,n=[],r){return this.enfileira(()=>this.criaEspacoInterno(e,t,{noDisco:n,inicio:r}))}async refazEspacoVazio(e,t,n,r=[],i){return this.enfileira(async()=>{let[a]=await this.bd.select(`SELECT * FROM workspaces WHERE id=$1 AND removido_em IS NULL`,[e]);if(!a||this.ativo!==e)throw Error(`O espaço aberto mudou. Confira o espaço escolhido.`);let[o]=await this.bd.select(`SELECT 1 FROM conteudo_do_espaco WHERE workspace_id=$1
           UNION ALL SELECT 1 FROM mercados WHERE workspace_id=$2 LIMIT 1`,[e,e]);if(o)throw Error(`Este espaço já tem coisas dentro. Crie um espaço novo em vez de refazer este.`);return this.criaEspacoInterno(t,n,{noDisco:r,inicio:i,anterior:K.paraWorkspace(a)})})}async criaEspacoInterno(e,r,{noDisco:o=[],inicio:c,anterior:l,provisorio:d}={}){let f=c?.copia?.origem,[p]=f?await this.bd.select(`SELECT m.* FROM modelos m JOIN workspaces w ON w.modelo_id=m.id AND w.id=m.workspace_id
       WHERE w.id=$1 AND w.removido_em IS NULL`,[f.workspaceId]):[];f&&s(p&&K.modeloComoEsta(p),f);let k=l?.id??j(),h=u(n(r),k,j),g=await this.bd.select(`SELECT pasta, prefixo, dono_id FROM workspaces WHERE id<>$1`,[k]),_=this.disco?await this.disco.nomesNaRaiz():[],v=y(i(e),[...g.map(e=>B(e.pasta)),...o,..._]),b=a(e,g.map(e=>B(e.prefixo)).filter(Boolean)),x=M(),{workspace:S,modelo:C,areas:w,pastas:T}=t({id:k,nome:e,pasta:v,prefixo:b,modeloId:h.id,sequencia:l?.sequencia??1,donoId:l?.donoId??B(g[0]?.dono_id,j()),criadoEm:l?.criadoEm??x},h,r,c,j,x),{id:E,workspaceId:D,nome:O,...m}=C,A=[k,l?.modeloId??null,e,S.donoId,v,E,S.sequencia,S.criadoEm,b,O,JSON.stringify(m),JSON.stringify(w),f?.workspaceId??null,f?.id??null,f?.nome??null,p?.dados??null];if(this.disco&&d&&await this.gravaAjuste(`cadastro:`+E,k),this.disco&&!d){await this.disco.reservaPastaDoEspaco(v);for(let e of T)await this.disco.criaPastas(e)}return await this.bd.execute(`INSERT INTO inicio_do_espaco (id, anterior, nome, dono_id, pasta, modelo_id, sequencia, criado_em, prefixo,
        nome_modelo, dados, areas, origem_id, origem_modelo, origem_nome, origem_dados)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,A),this.ativo=k,S}async renomeiaWorkspace(e,t){await this.enfileira(()=>this.bd.execute(`UPDATE workspaces SET nome = $1 WHERE id = $2`,[t,e]))}async mudaEspacoAtivo(e,t,n){await this.enfileira(async()=>{await this.bd.execute(`INSERT INTO muda_espaco_ativo (origem,destino,exclusao) VALUES ($1,$2,$3)`,[e,t,n]),this.ativo=t})}async excluiWorkspace(e,t){if(t!==void 0)return this.mudaEspacoAtivo(e,t,M());await this.enfileira(()=>this.bd.execute(`UPDATE workspaces SET removido_em = $1 WHERE id = $2`,[M(),e]))}async excluiSeSemMercado(e){return this.enfileira(async()=>(await this.bd.select(`UPDATE workspaces SET removido_em=$1 WHERE id=$2 AND removido_em IS NULL
         AND NOT EXISTS (SELECT 1 FROM mercados WHERE workspace_id=workspaces.id) RETURNING id`,[M(),e])).length===1)}async restauraWorkspace(e,t=!1){if(t)return this.mudaEspacoAtivo(e,e,null);await this.enfileira(()=>this.bd.execute(`UPDATE workspaces SET removido_em = NULL WHERE id = $1`,[e]))}async linhaDoModelo(e){let[t]=await this.bd.select(`SELECT * FROM modelos WHERE id = $1`,[e]);if(!t)throw Error(`Não encontrei o modelo deste espaço.`);return t}async leModelo(e){return K.modeloComoEsta(await this.linhaDoModelo(e))}static paraMercado(e){let t={workspaceId:B(e.workspace_id),donoId:B(e.dono_id),perfil:B(e.perfil),revisao:H(e.revisao,0),mercado:G(e.dados,null)};if(!w(t))throw Error(`Não consegui conferir a lista do Mercado.`);return t}async mercadoAtual(e,t){let[n]=await this.bd.select(`SELECT w.*, m.nome AS nome_modelo, m.dados AS dados_modelo, r.dono_id AS titular, r.revisao, r.dados
       FROM workspaces w JOIN modelos m ON m.id=w.modelo_id AND m.workspace_id=w.id
       LEFT JOIN mercados r ON r.workspace_id=w.id AND r.perfil=$1 WHERE w.id=$2`,[t??``,e]);if(!n)throw Error(`Abra um espaço Pessoal ativo para usar o Mercado.`);let r=K.modeloComoEsta({id:n.modelo_id,workspace_id:e,nome:n.nome_modelo,dados:n.dados_modelo}),i=n.revisao==null?void 0:K.paraMercado({workspace_id:e,dono_id:n.titular,perfil:t,revisao:n.revisao,dados:n.dados});return{modelo:r,linha:n,atual:k(K.paraWorkspace(n),r,t,i)}}async leMercado(e,t){return this.enfileira(async()=>(await this.mercadoAtual(e,t)).atual)}async salvaMercado(e,t,n,r){let i=structuredClone({mercado:t,base:n});return this.enfileira(async()=>{let t=`FROM workspaces w JOIN modelos m ON m.id=w.modelo_id AND m.workspace_id=w.id
        WHERE w.removido_em IS NULL AND NOT EXISTS (SELECT 1 FROM app WHERE chave='restauracao')`;for(let n=0;n<2;n++){let{modelo:n,linha:a,atual:o}=await this.mercadoAtual(e,r),s=h(o,i.base,i.mercado);if(s===o)return s;let c=[s.revisao,JSON.stringify(s.mercado),s.perfil,e,s.donoId,n.id,a.nome_modelo,a.dados_modelo];if((o.revisao===0?await this.bd.select(`INSERT INTO mercados (revisao, dados, perfil, workspace_id, dono_id)
             SELECT $1, $2, $3, w.id, w.dono_id ${t}
               AND w.id=$4 AND w.dono_id=$5 AND m.id=$6 AND m.nome=$7 AND m.dados=$8
             ON CONFLICT (workspace_id, perfil) DO NOTHING RETURNING revisao`,c):await this.bd.select(`UPDATE mercados SET revisao=$1, dados=$2 WHERE perfil=$3 AND workspace_id=$4 AND dono_id=$5
               AND EXISTS (SELECT 1 ${t} AND w.id=mercados.workspace_id AND w.dono_id=mercados.dono_id
                 AND m.id=$6 AND m.nome=$7 AND m.dados=$8)
               AND revisao=$9 AND dados=$10 RETURNING revisao`,[...c,o.revisao,a.dados])).length===1)return s}throw new D})}entregaSimulado(e){return this.filaDoEstudo.executa(()=>this.gravaEntrega(e))}async gravaEntrega(e){let{preparaEntrega:t}=await F(async()=>{let{preparaEntrega:e}=await import(`./entregaDeSimulado-BOPDQbb_.js`);return{preparaEntrega:e}},__vite__mapDeps([7,4,2,8,9,10,11,12]));return this.enfileira(async()=>{let n=await this.linhaDoModelo(e.modeloId),r=K.modeloComoEsta(n),i=await this.listaProgressosDeEstudo(e.workspaceId),a=t(r,i,e,M());if(a.modelo===r)return a;let o=new Map(i.map(e=>[e.id,e.atualizadoEm])),s=a.progressos.map(e=>({...e,anterior:o.get(e.id)??null})),{id:c,workspaceId:l,nome:u,...d}=a.modelo;return await this.bd.execute(`INSERT INTO entrega_simulado (modelo_id, workspace_id, antes, dados, progressos) VALUES ($1,$2,$3,$4,$5)`,[c,l,n.dados,JSON.stringify(d),JSON.stringify(s)]),a})}async donosDeMercado(){return(await this.bd.select(`SELECT DISTINCT r.workspace_id, r.dono_id, w.modelo_id
      FROM mercados r JOIN workspaces w ON w.id=r.workspace_id`)).map(e=>({workspaceId:B(e.workspace_id),donoId:B(e.dono_id),modeloId:B(e.modelo_id)}))}async salvaModelo(e,t){return this.enfileira(async()=>{if(T(await this.donosDeMercado(),[{entidade:`modelo`,id:e.id,workspaceId:e.workspaceId,dados:{...e}}],[]),!t)return this.atualizaModeloInterno(e);let{exigeMesmaBaseDoModelo:n,ModeloAlterado:r}=await F(async()=>{let{exigeMesmaBaseDoModelo:e,ModeloAlterado:t}=await import(`./edicaoDePadroes-Dymmj8fj.js`);return{exigeMesmaBaseDoModelo:e,ModeloAlterado:t}},__vite__mapDeps([13,14,2,15,4,12])),i=await this.linhaDoModelo(e.id);if(n(K.modeloComoEsta(i),t,e),!await this.substituiSeAtual(e,i))throw new r})}async substituiSeAtual(e,t){let{id:n,workspaceId:r,nome:i,...a}=e,o=JSON.stringify(a),s=i===t.nome&&o===t.dados,c=s?`SELECT id FROM modelos WHERE id = $1 AND workspace_id = $2 AND nome = $3 AND dados = $4`:`UPDATE modelos SET nome = $1, dados = $2 WHERE id = $3 AND workspace_id = $4 AND nome = $5 AND dados = $6 RETURNING id`,l=[n,r,t.nome,t.dados];return(await this.bd.select(c,s?l:[i,o,...l])).length===1}async atualizaModeloInterno(e){let{id:t,workspaceId:n,nome:r,...i}=e;await this.bd.execute(`UPDATE modelos SET nome = $1, dados = $2 WHERE id = $3`,[r,JSON.stringify(i),t])}async insereWorkspace(e){await this.bd.execute(`INSERT INTO workspaces (id, nome, dono_id, pasta, modelo_id, sequencia, criado_em, prefixo, removido_em)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,[e.id,e.nome,e.donoId,e.pasta,e.modeloId,e.sequencia,e.criadoEm,e.prefixo??``,e.removidoEm??null])}async insereModelo(e){let{id:t,workspaceId:n,nome:r,...i}=e;await this.bd.execute(`INSERT INTO modelos (id, workspace_id, nome, dados) VALUES ($1,$2,$3,$4)`,[t,n,r,JSON.stringify(i)])}static paraCliente(e){return{id:B(e.id),workspaceId:B(e.workspace_id),codigo:B(e.codigo),nome:B(e.nome),telefone:B(e.telefone),email:B(e.email),origem:B(e.origem),pasta:B(e.pasta),criadoEm:B(e.criado_em),arquitetoResponsavel:e.arquiteto_responsavel==null?null:B(e.arquiteto_responsavel),arquivado:U(e.arquivado)}}async listaClientes(e){return(await this.bd.select(`SELECT * FROM clientes WHERE excluido_em IS NULL AND workspace_id = $1 ORDER BY criado_em`,[e])).map(K.paraCliente)}async proximaSequencia(e){return H((await this.bd.select(`SELECT sequencia FROM workspaces WHERE id = $1`,[e]))[0]?.sequencia,1)}async garanteSequencia(e,t){await this.enfileira(()=>this.bd.execute(`UPDATE workspaces SET sequencia = MAX(sequencia, $1) WHERE id = $2`,[t,e]))}async criaCliente(e){return this.enfileira(async()=>{let t={...e,id:j(),criadoEm:M()};return await this.insereCliente(t),await this.bd.execute(`UPDATE workspaces SET sequencia = sequencia + 1 WHERE id = $1`,[t.workspaceId]),t})}async criaClienteNumerado(e,t){return this.enfileira(async()=>{let n=await this.bd.select(`SELECT sequencia FROM workspaces WHERE id = $1`,[e.workspaceId]),i=await this.bd.select(`SELECT codigo FROM clientes WHERE workspace_id = $1`,[e.workspaceId]),{codigo:a,proxima:o}=r(H(n[0]?.sequencia,1),i.map(e=>B(e.codigo)),t),s={...e,codigo:a,pasta:l(a,e.nome),id:j(),criadoEm:M()};return await this.insereCliente(s),await this.bd.execute(`UPDATE workspaces SET sequencia = MAX(sequencia, $1) WHERE id = $2`,[o,s.workspaceId]),s})}async insereCliente(e){await this.bd.execute(`INSERT INTO clientes
       (id, workspace_id, codigo, nome, telefone, email, origem, pasta, criado_em, arquivado, arquiteto_responsavel)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,[e.id,e.workspaceId,e.codigo,e.nome,e.telefone,e.email,e.origem,e.pasta,e.criadoEm,W(e.arquivado),e.arquitetoResponsavel??null])}async atualizaCliente(e){return this.enfileira(async()=>{await this.bd.execute(`UPDATE clientes SET codigo=$1, nome=$2, telefone=$3, email=$4, origem=$5, pasta=$6,
         arquivado=$7, arquiteto_responsavel=$8 WHERE id=$9`,[e.codigo,e.nome,e.telefone,e.email,e.origem,e.pasta,W(e.arquivado),e.arquitetoResponsavel??null,e.id])})}async removeCliente(e){await this.lapide(`clientes`,e)}async restauraCliente(e){await this.restaura(`clientes`,e)}static paraObra(e,t){return{id:B(e.id),workspaceId:B(e.workspace_id),clienteId:B(e.cliente_id),numero:B(e.numero),titulo:B(e.titulo),valor:H(e.valor),etapaId:B(e.etapa_id),etapaDesde:B(e.etapa_desde),pasta:B(e.pasta),aparenciaId:B(e.aparencia_id),ambientes:t,capaArquivoId:V(e.capa_arquivo_id),arquivada:U(e.arquivada),criadoEm:B(e.criado_em),prioridade:V(e.prioridade),foco:U(e.foco),posicaoNaFila:e.posicao_fila==null?null:H(e.posicao_fila),pausa:G(e.pausa,null),capaIlustracao:V(e.capa_ilustracao),entregaEm:V(e.entrega_em),endereco:V(e.endereco),lugar:V(e.lugar)}}async leObras(e){let t=await this.bd.select(`SELECT * FROM obras WHERE excluido_em IS NULL AND workspace_id = $1 ORDER BY criado_em`,[e]);if(!t.length)return[];let n=await this.bd.select(`SELECT obra_id, nome FROM contextos
       WHERE excluido_em IS NULL AND workspace_id = $1 ORDER BY ordem, nome`,[e]),r=new Map;for(let e of n){let t=r.get(B(e.obra_id))??[];t.push(B(e.nome)),r.set(B(e.obra_id),t)}return t.map(e=>K.paraObra(e,r.get(B(e.id))??[]))}async listaObras(e){return this.leObras(e)}async criaObra(e){let t={...e,id:j(),criadoEm:M()};return await this.insereObra(t),await this.sincronizaContextos(t),t}async insereObra(e){await this.bd.execute(`INSERT INTO obras
       (id, workspace_id, cliente_id, numero, titulo, valor, etapa_id, etapa_desde, pasta,
        aparencia_id, ambientes, capa_arquivo_id, arquivada, criado_em, prioridade,
        foco, posicao_fila, pausa, capa_ilustracao, entrega_em, endereco, lugar)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22)`,[e.id,e.workspaceId,e.clienteId,e.numero,e.titulo,e.valor,e.etapaId,e.etapaDesde,e.pasta,e.aparenciaId,JSON.stringify(e.ambientes??[]),e.capaArquivoId,W(e.arquivada),e.criadoEm,e.prioridade??null,W(!!e.foco),e.posicaoNaFila??null,e.pausa?JSON.stringify(e.pausa):null,e.capaIlustracao??null,e.entregaEm??null,e.endereco??null,e.lugar??null])}async atualizaObra(e){return this.enfileira(async()=>{await this.bd.execute(`UPDATE obras SET cliente_id=$1, numero=$2, titulo=$3, valor=$4, etapa_id=$5, etapa_desde=$6,
         pasta=$7, aparencia_id=$8, ambientes=$9, capa_arquivo_id=$10, arquivada=$11,
         prioridade=$12, foco=$13, posicao_fila=$14, pausa=$15, capa_ilustracao=$16, entrega_em=$17, endereco=$18, lugar=$19 WHERE id=$20`,[e.clienteId,e.numero,e.titulo,e.valor,e.etapaId,e.etapaDesde,e.pasta,e.aparenciaId,JSON.stringify(e.ambientes),e.capaArquivoId,W(e.arquivada),e.prioridade??null,W(!!e.foco),e.posicaoNaFila??null,e.pausa?JSON.stringify(e.pausa):null,e.capaIlustracao??null,e.entregaEm??null,e.endereco??null,e.lugar??null,e.id]),await this.sincronizaContextos(e)})}async removeObra(e){await this.lapide(`obras`,e)}async restauraObra(e){await this.restaura(`obras`,e)}static paraContexto(e){return{id:B(e.id),workspaceId:B(e.workspace_id),obraId:B(e.obra_id),nome:B(e.nome),ordem:H(e.ordem),criadoEm:B(e.criado_em)}}async listaContextos(e){return(await this.bd.select(`SELECT * FROM contextos WHERE excluido_em IS NULL AND workspace_id = $1
       ORDER BY obra_id, ordem, nome`,[e])).map(K.paraContexto)}async sincronizaContextos(e){let t=(e.ambientes??[]).map(e=>e.trim()).filter(Boolean);for(let[n,r]of t.entries())await this.bd.execute(`INSERT INTO contextos (id, workspace_id, obra_id, nome, ordem, criado_em)
         VALUES ($1,$2,$3,$4,$5,$6)
         ON CONFLICT (obra_id, nome) DO UPDATE SET ordem = excluded.ordem, excluido_em = NULL`,[j(),e.workspaceId,e.id,r,n,M()]);let n=await this.bd.select(`SELECT c.id, c.nome,
              (SELECT COUNT(*) FROM arquivos a
               WHERE a.contexto_id = c.id AND a.excluido_em IS NULL) AS em_uso
       FROM contextos c WHERE c.obra_id = $1 AND c.excluido_em IS NULL`,[e.id]);for(let e of n)t.includes(B(e.nome))||H(e.em_uso)>0||await this.bd.execute(`UPDATE contextos SET excluido_em = $1 WHERE id = $2`,[M(),B(e.id)])}async garanteContexto(e){let t=e.ambiente?.trim();if(!t||!e.obraId||e.pendente)return null;let n=e.contextoId?(await this.bd.select(`SELECT 1 FROM contextos WHERE id = $1`,[e.contextoId])).length>0:!1;return await this.bd.execute(`INSERT INTO contextos (id, workspace_id, obra_id, nome, ordem, criado_em)
       VALUES ($1,$2,$3,$4,$5,$6)
       ON CONFLICT (obra_id, nome) DO UPDATE SET excluido_em = NULL`,[e.contextoId&&!n?e.contextoId:j(),e.workspaceId,e.obraId,t,999,M()]),V((await this.bd.select(`SELECT id FROM contextos WHERE obra_id = $1 AND nome = $2`,[e.obraId,t]))[0]?.id)}async insereContexto(e){await this.bd.execute(`INSERT OR IGNORE INTO contextos (id, workspace_id, obra_id, nome, ordem, criado_em)
       VALUES ($1,$2,$3,$4,$5,$6)`,[e.id,e.workspaceId,e.obraId,e.nome,e.ordem,e.criadoEm])}static paraArquivo(e){return{id:B(e.id),workspaceId:B(e.workspace_id),obraId:B(e.obra_id),slotId:B(e.slot_id),nome:B(e.nome),nomeOriginal:B(e.nome_original),ambiente:V(e.ambiente),vista:V(e.vista),bytes:H(e.bytes),hash:B(e.hash),versaoDe:V(e.versao_de),miniatura:V(e.miniatura),tiradaEm:V(e.tirada_em),criadoEm:B(e.criado_em),criadoPor:B(e.criado_por),contextoId:V(e.contexto_id),revisaoRemota:V(e.revisao_remota),colocadoAMao:U(e.colocado_a_mao),pendente:U(e.pendente),pessoa:V(e.pessoa),venceEm:V(e.vence_em),fixado:U(e.fixado),subpasta:V(e.subpasta),naConta:U(e.na_conta)}}async listaArquivos(e,t){return(await this.bd.select(`SELECT * FROM arquivos WHERE excluido_em IS NULL AND pendente = 0 AND workspace_id = $1${t===void 0?``:` AND id = $2`}`,t===void 0?[e]:[e,t])).map(K.paraArquivo).sort((e,t)=>e.criadoEm===t.criadoEm?0:e.criadoEm<t.criadoEm?1:-1)}async listaPendentes(e,t){return(await this.bd.select(`SELECT * FROM arquivos WHERE excluido_em IS NULL AND pendente = 1 AND workspace_id = $1${t===void 0?``:` AND id = $2`}
       ORDER BY criado_em, nome_original`,t===void 0?[e]:[e,t])).map(K.paraArquivo)}async registraArquivo(e){return this.enfileira(async()=>{let t={...e,id:e.id??j(),criadoEm:e.criadoEm??M()};return t.contextoId=await this.garanteContexto(t),await this.insereArquivo(t),t})}async insereArquivo(e){await this.bd.execute(`INSERT INTO arquivos
       (id, workspace_id, obra_id, slot_id, nome, nome_original, ambiente, vista, bytes, hash,
        versao_de, miniatura, criado_em, criado_por, contexto_id, provedor, revisao_remota,
        estado_sync, pendente, tirada_em, colocado_a_mao, pessoa, vence_em, fixado, subpasta, na_conta)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26)`,[e.id,e.workspaceId,e.obraId,e.slotId,e.nome,e.nomeOriginal,e.ambiente,e.vista,e.bytes,e.hash,e.versaoDe,e.miniatura,e.criadoEm,e.criadoPor,e.contextoId??null,`local`,e.revisaoRemota??null,`sincronizado`,W(!!e.pendente),e.tiradaEm??null,W(!!e.colocadoAMao),e.pessoa??null,e.venceEm??null,W(!!e.fixado),e.subpasta??null,W(!!e.naConta)])}async ajustaConteudo(e,t,n){return this.enfileira(async()=>{await this.bd.execute(`UPDATE arquivos SET hash = $1, bytes = $2 WHERE id = $3`,[t,n,e])})}async atualizaArquivo(e){return this.enfileira(async()=>{let t=await this.garanteContexto(e);await this.bd.execute(`UPDATE arquivos SET obra_id=$1, slot_id=$2, nome=$3, ambiente=$4, vista=$5, versao_de=$6,
         miniatura=$7, contexto_id=$8, revisao_remota=$9,
         pendente=$10, tirada_em=$11, colocado_a_mao=$12, pessoa=$13, vence_em=$14, fixado=$15, subpasta=$16,
         na_conta=$17 WHERE id=$18`,[e.obraId,e.slotId,e.nome,e.ambiente,e.vista,e.versaoDe,e.miniatura,t,e.revisaoRemota??null,W(!!e.pendente),e.tiradaEm??null,W(!!e.colocadoAMao),e.pessoa??null,e.venceEm??null,W(!!e.fixado),e.subpasta??null,W(!!e.naConta),e.id])})}async confirmaTriagem(e,t,n){return!t.length||new Set(t.map(e=>e.id)).size===t.length&&this.enfileira(async()=>(await this.bd.select(`WITH alvo AS (SELECT $1 AS espaco, $2 AS obra, $3 AS cliente),
         aptos AS MATERIALIZED (
           SELECT a.id, json_extract(d.value, '$.depois') AS novos
           FROM json_each($4) AS d
           JOIN arquivos a ON a.id = json_extract(d.value, '$.id')
           JOIN alvo ON a.workspace_id = alvo.espaco
           WHERE a.excluido_em IS NULL AND a.pendente = 1
             AND (alvo.obra IS NULL OR EXISTS (
               SELECT 1 FROM obras o JOIN clientes c ON c.id = o.cliente_id
               WHERE o.id = alvo.obra AND c.id = alvo.cliente
                 AND o.workspace_id = alvo.espaco AND c.workspace_id = alvo.espaco
                 AND o.arquivada = 0 AND c.arquivado = 0 AND o.excluido_em IS NULL AND c.excluido_em IS NULL))
             AND a.hash = json_extract(d.value, '$.antes.hash')
             AND a.bytes = json_extract(d.value, '$.antes.bytes')
             AND a.nome = json_extract(d.value, '$.antes.nome')
             AND a.nome_original = json_extract(d.value, '$.antes.nomeOriginal')
             AND a.obra_id = json_extract(d.value, '$.antes.obraId')
             AND a.slot_id = json_extract(d.value, '$.antes.slotId')
             AND nullif(a.versao_de, '') IS json_extract(d.value, '$.antes.versaoDe')
             AND nullif(a.contexto_id, '') IS json_extract(d.value, '$.antes.contextoId')
             AND nullif(a.ambiente, '') IS json_extract(d.value, '$.antes.ambiente')
             AND nullif(a.vista, '') IS json_extract(d.value, '$.antes.vista')
             AND nullif(a.pessoa, '') IS json_extract(d.value, '$.antes.pessoa')
             AND nullif(a.vence_em, '') IS json_extract(d.value, '$.antes.venceEm')
         )
         UPDATE arquivos SET obra_id = json_extract(novos, '$.obraId'), slot_id = json_extract(novos, '$.slotId'),
           ambiente = json_extract(novos, '$.ambiente'), vista = json_extract(novos, '$.vista'),
           pessoa = json_extract(novos, '$.pessoa'), vence_em = json_extract(novos, '$.venceEm')
         FROM aptos WHERE arquivos.id = aptos.id AND (SELECT count(*) FROM aptos) = $5
         RETURNING id`,[e,n?.id??null,n?.clienteId??null,JSON.stringify(t),t.length])).length===t.length)}async removeArquivo(e){await this.lapide(`arquivos`,e)}async restauraArquivo(e){await this.restaura(`arquivos`,e)}static paraEvento(e){return{id:B(e.id),workspaceId:B(e.workspace_id),obraId:B(e.obra_id),tipo:B(e.tipo),texto:B(e.texto),atorId:B(e.ator_id),em:B(e.em),entidade:B(e.entidade,`obra`),entidadeId:B(e.entidade_id)||B(e.obra_id),metadados:G(e.metadados,{})}}async listaEventos(e){return(await this.bd.select(`SELECT * FROM eventos WHERE workspace_id = $1 ORDER BY em DESC`,[e])).map(K.paraEvento)}async registraEvento(e){let t={entidade:`obra`,entidadeId:e.obraId,metadados:{},...e,id:j(),em:M()};return await this.insereEvento(t),t}async insereEvento(e){await this.bd.execute(`INSERT INTO eventos (id, workspace_id, obra_id, tipo, texto, ator_id, em,
        entidade, entidade_id, metadados)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,[e.id,e.workspaceId,e.obraId,e.tipo,e.texto,e.atorId,e.em,e.entidade??`obra`,e.entidadeId||e.obraId,JSON.stringify(e.metadados??{})])}async removeEvento(e){await this.enfileira(()=>this.bd.execute(`DELETE FROM eventos WHERE id = $1`,[e]))}async gravaTrabalho(e){return this.enfileira(async()=>{let t=await this.bd.select(`SELECT * FROM eventos WHERE workspace_id = $1 AND tipo IN ('parei-em', 'trabalho-comecado') ORDER BY em DESC, id DESC`,[e.workspaceId]),n=g(e,await this.leObras(e.workspaceId),t.map(K.paraEvento),M(),[j(),j(),j()]);return await this.aplicaTrabalho(n,t[0]?B(t[0].id):null,!1),n})}async aplicaTrabalho({eventos:e,espera:t},n,r){let i=e.at(-1),a=i?.tipo===`trabalho-comecado`?i.obraId:null;if(!i||t&&t.obraId!==a)throw Error(`O projeto mudou. Confira a ficha.`);await this.bd.execute(`INSERT INTO troca_de_trabalho (workspace_id, ultimo, destino_id, espera, eventos, desfazer)
       VALUES ($1,$2,$3,$4,$5,$6)`,[i.workspaceId,n,a,t?JSON.stringify(t.pausa):null,JSON.stringify(e),W(r)])}async desfazTrabalho(e){return this.enfileira(()=>this.aplicaTrabalho(e,e.eventos.at(-1)?.id??null,!0))}static paraFinanceiro(e){return{id:B(e.id),workspaceId:B(e.workspace_id),criadoEm:B(e.criado_em),tipo:B(e.tipo),dados:B(e.dados)}}static linhaFinanceira(e){return{id:e.id,workspace_id:e.workspaceId,criado_em:e.criadoEm,tipo:e.tipo,dados:e.dados}}async insereFinanceiro(e){await this.bd.execute(`INSERT INTO registrosFinanceiros (id,workspace_id,criado_em,tipo,dados) VALUES ($1,$2,$3,$4,$5)`,Object.values(K.linhaFinanceira(e)))}async linhasFinanceiras(e){return(await this.bd.select(`SELECT * FROM registrosFinanceiros`+(e===void 0?``:` WHERE workspace_id = $1`),e===void 0?[]:[e])).map(e=>({...K.paraFinanceiro(e),excluidoEm:V(e.excluido_em)}))}async listaRegistrosFinanceiros(e){return this.enfileira(async()=>(await this.bd.select(`SELECT * FROM registrosFinanceiros WHERE workspace_id = $1 AND excluido_em IS NULL ORDER BY criado_em, id`,[e])).map(K.paraFinanceiro))}alteraFinanceiro(e,t,n){return this.enfileira(async()=>{let[r]=await this.bd.select(`SELECT numero FROM revisoes_de_contas WHERE workspace_id = $1`,[t.workspaceId]),{prepararFinanceiro:i}=await F(async()=>{let{prepararFinanceiro:e}=await import(`./operacaoFinanceira-C5YCRkul.js`).then(e=>e.t);return{prepararFinanceiro:e}},__vite__mapDeps([16,2,3,1,4,5,17])),a=await i(await this.linhasFinanceiras(t.workspaceId),e,t,n);return await this.bd.execute(`INSERT INTO operacao_financeira (id,workspace_id,criado_em,tipo,dados,excluido_em,revisao,novo)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,[...Object.values(K.linhaFinanceira(a)),e===`remover`?M():null,H(r?.numero),+!n]),a})}async salvaRegistroFinanceiro(e,t){return this.alteraFinanceiro(`salvar`,e,t)}async removeRegistroFinanceiro(e){await this.alteraFinanceiro(`remover`,e,e)}async restauraRegistroFinanceiro(e){await this.alteraFinanceiro(`restaurar`,e,e)}async alteraConta(e,t){return this.enfileira(async()=>{let{alteracaoDeConta:n,alvosDaConta:r}=await F(async()=>{let{alteracaoDeConta:e,alvosDaConta:t}=await import(`./alteracaoDeConta-frLlUOvg.js`);return{alteracaoDeConta:e,alvosDaConta:t}},__vite__mapDeps([18,4,2,19])),[i]=await this.bd.select(`SELECT numero FROM revisoes_de_contas WHERE workspace_id = $1`,[e]),a=r(t),o=JSON.stringify(a.series),s=t.tipo===`criar`&&t.nova.dePlano,c=s?await this.bd.select(`SELECT * FROM series WHERE workspace_id = $1 AND excluido_em IS NULL`,[e]):a.series.length?await this.bd.select(`SELECT * FROM series WHERE workspace_id = $1 AND id IN (SELECT value FROM json_each($2))`,[e,o]):[],l=await this.bd.select(`SELECT * FROM lancamentos WHERE workspace_id = $1 AND (id IN (SELECT value FROM json_each($2))
         OR serie_id IN (SELECT value FROM json_each($3))
         OR (excluido_em IS NULL AND ($4 = 1 OR boleto_id IS NOT NULL OR comprovante_id IS NOT NULL
           OR parciais IS NOT NULL OR origem_da_versao IS NOT NULL)))`,[e,JSON.stringify(a.lancamentos),o,+!!s]),u=n(e,t,{series:c.map(e=>({...K.paraSerie(e),excluidoEm:V(e.excluido_em)??void 0})),lancamentos:l.map(e=>({...K.paraLancamento(e),excluidoEm:V(e.excluido_em)??void 0}))},M(),j);return await this.bd.execute(`INSERT INTO lancamentos_e_series (workspace_id, revisao, documentos, series, lancamentos)
         VALUES ($1,$2,$3,$4,$5)`,[e,H(i?.numero),JSON.stringify(d(u,t.documentoVisto)),JSON.stringify(u.series),JSON.stringify(u.lancamentos)]),u})}static paraSerie(e){return{id:B(e.id),workspaceId:B(e.workspace_id),lado:B(e.lado)||`sai`,titulo:B(e.titulo),valor:e.valor===null||e.valor===void 0?null:H(e.valor),dia:B(e.dia),repete:B(e.repete)===`ano`?`ano`:`mes`,vezes:e.vezes===null||e.vezes===void 0?null:H(e.vezes),encerradaEm:V(e.encerrada_em),obraId:V(e.obra_id),criadoEm:B(e.criado_em),...e.ajustes==null?{}:{ajustes:JSON.parse(B(e.ajustes))}}}static paraLancamento(e){return{id:B(e.id),workspaceId:B(e.workspace_id),serieId:V(e.serie_id),vez:V(e.vez),lado:B(e.lado)||`sai`,titulo:B(e.titulo),valor:e.valor===null||e.valor===void 0?null:H(e.valor),dia:B(e.dia),feitoEm:V(e.feito_em),obraId:V(e.obra_id),boletoId:V(e.boleto_id),comprovanteId:V(e.comprovante_id),pulada:U(e.pulada),observacao:B(e.observacao),criadoEm:B(e.criado_em),...e.parciais==null?{}:{parciais:JSON.parse(B(e.parciais))},...e.origem_da_versao==null?{}:{origemDaVersao:B(e.origem_da_versao)}}}async listaSeries(e){return(await this.bd.select(`SELECT * FROM series WHERE workspace_id = $1 AND excluido_em IS NULL ORDER BY dia`,[e])).map(K.paraSerie)}async salvaSerie(e){let t={...e,id:e.id??j(),criadoEm:e.criadoEm??M()};return await this.enfileira(()=>this.insereSerie(t)),t}static linhaDaSerie(e){return{id:e.id,workspace_id:e.workspaceId,lado:e.lado,titulo:e.titulo,valor:e.valor,dia:e.dia,repete:e.repete,vezes:e.vezes,encerrada_em:e.encerradaEm,obra_id:e.obraId,criado_em:e.criadoEm,ajustes:e.ajustes?JSON.stringify(e.ajustes):null}}async insereSerie(e){await this.bd.execute(`INSERT INTO series (id, workspace_id, lado, titulo, valor, dia, repete, vezes, encerrada_em, obra_id, criado_em, ajustes)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
       ON CONFLICT (id) DO UPDATE SET lado=excluded.lado, titulo=excluded.titulo, valor=excluded.valor, dia=excluded.dia,
         repete=excluded.repete, vezes=excluded.vezes, encerrada_em=excluded.encerrada_em, obra_id=excluded.obra_id,
         ajustes=excluded.ajustes`,Object.values(K.linhaDaSerie(e)))}async removeSerie(e){await this.lapide(`series`,e)}async restauraSerie(e){await this.restaura(`series`,e)}async listaLancamentos(e){let t=await this.bd.select(`SELECT * FROM lancamentos WHERE workspace_id = $1 AND excluido_em IS NULL ORDER BY dia`,[e]);return O(t.map(K.paraLancamento))}async salvaLancamento(e){let t={...e,id:e.id??j(),criadoEm:e.criadoEm??M()};return await this.enfileira(()=>this.insereLancamento(t)),t}static linhaDoLancamento(e){return{id:e.id,workspace_id:e.workspaceId,serie_id:e.serieId,vez:e.vez,lado:e.lado,titulo:e.titulo,valor:e.valor,dia:e.dia,feito_em:e.feitoEm,obra_id:e.obraId,boleto_id:e.boletoId,comprovante_id:e.comprovanteId,pulada:+!!e.pulada,observacao:e.observacao,criado_em:e.criadoEm,parciais:e.parciais?JSON.stringify(e.parciais):null,origem_da_versao:e.origemDaVersao??null}}async insereLancamento(e){await this.bd.execute(`INSERT INTO lancamentos (id, workspace_id, serie_id, vez, lado, titulo, valor, dia, feito_em, obra_id,
         boleto_id, comprovante_id, pulada, observacao, criado_em, parciais, origem_da_versao)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
       ON CONFLICT (id) DO UPDATE SET serie_id=excluded.serie_id, vez=excluded.vez, lado=excluded.lado,
         titulo=excluded.titulo, valor=excluded.valor, dia=excluded.dia, feito_em=excluded.feito_em,
         obra_id=excluded.obra_id, boleto_id=excluded.boleto_id, comprovante_id=excluded.comprovante_id,
         pulada=excluded.pulada, observacao=excluded.observacao, parciais=excluded.parciais`,Object.values(K.linhaDoLancamento(e)))}async removeLancamento(e){await this.lapide(`lancamentos`,e)}async restauraLancamento(e){await this.restaura(`lancamentos`,e)}static paraProgresso(e){return{id:B(e.id),workspaceId:B(e.workspace_id),aulaId:B(e.aula_id),sessoes:G(e.sessoes,[]),tentativa:G(e.tentativa,null),recuperacao:G(e.recuperacao,[]),revisoes:G(e.revisoes,[]),atualizadoEm:B(e.atualizado_em)}}async listaProgressosDeEstudo(e,t){return(t===void 0?await this.bd.select(`SELECT * FROM estudo_progresso WHERE workspace_id = $1 ORDER BY aula_id`,[e]):await this.bd.select(`SELECT * FROM estudo_progresso WHERE workspace_id = $1 AND aula_id = $2`,[e,t])).map(K.paraProgresso)}async gravaProgressoDeEstudo(e){await this.enfileira(()=>this.insereProgresso(e))}async insereProgresso(e){await this.bd.execute(`INSERT INTO estudo_progresso (id, workspace_id, aula_id, sessoes, tentativa, recuperacao, revisoes, atualizado_em)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       ON CONFLICT (id) DO UPDATE SET sessoes=excluded.sessoes, tentativa=excluded.tentativa,
         recuperacao=excluded.recuperacao, revisoes=excluded.revisoes, atualizado_em=excluded.atualizado_em`,[e.id,e.workspaceId,e.aulaId,JSON.stringify(e.sessoes),e.tentativa?JSON.stringify(e.tentativa):null,JSON.stringify(e.recuperacao),JSON.stringify(e.revisoes),e.atualizadoEm])}static paraParcela(e){return{id:B(e.id),workspaceId:B(e.workspace_id),obraId:B(e.obra_id),numero:H(e.numero,1),valor:H(e.valor),venceEm:B(e.vence_em),pagoEm:V(e.pago_em),arquivoId:V(e.arquivo_id),observacao:B(e.observacao)}}async listaParcelas(e){return(await this.bd.select(`SELECT * FROM parcelas WHERE workspace_id = $1 AND excluido_em IS NULL ORDER BY vence_em`,[e])).map(K.paraParcela)}async trocaParcelas(t,n,r,i,a=!1,o){return this.enfileira(async()=>{let s=await this.bd.select(`SELECT * FROM parcelas WHERE (workspace_id = $1 AND obra_id = $2 AND excluido_em IS NULL)
         OR id IN (SELECT value FROM json_each($3))`,[t,n,JSON.stringify(i.map(e=>e.id))]),c=e(t,n,s.filter(e=>!e.excluido_em).map(K.paraParcela),s.filter(e=>e.excluido_em).map(K.paraParcela),r,i,a,o),l=M(),u=[...c.map(e=>({...e,excluidoEm:l})),...i.map(e=>({...e,excluidoEm:null}))];await this.bd.execute(`INSERT INTO parcelas (id, workspace_id, obra_id, numero, valor, vence_em, pago_em, arquivo_id, observacao, excluido_em)
         SELECT json_extract(value, '$.id'), json_extract(value, '$.workspaceId'), json_extract(value, '$.obraId'),
           json_extract(value, '$.numero'), json_extract(value, '$.valor'), json_extract(value, '$.venceEm'),
           json_extract(value, '$.pagoEm'), json_extract(value, '$.arquivoId'), json_extract(value, '$.observacao'),
           json_extract(value, '$.excluidoEm') FROM json_each($1) WHERE true
         ON CONFLICT (id) DO UPDATE SET excluido_em = excluded.excluido_em`,[JSON.stringify(u)])})}async salvaParcela(e,t){return this.enfileira(async()=>{let n={...e,id:e.id??j()};return t&&b((await this.listaParcelas(n.workspaceId)).find(e=>e.id===n.id),t),await this.insereParcela(n),n})}async insereParcela(e){await this.bd.execute(`INSERT INTO parcelas
       (id, workspace_id, obra_id, numero, valor, vence_em, pago_em, arquivo_id, observacao)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       ON CONFLICT (id) DO UPDATE SET numero=excluded.numero, valor=excluded.valor,
         vence_em=excluded.vence_em, pago_em=excluded.pago_em,
         arquivo_id=excluded.arquivo_id, observacao=excluded.observacao`,[e.id,e.workspaceId,e.obraId,e.numero,e.valor,e.venceEm,e.pagoEm,e.arquivoId,e.observacao])}async alteraRetiradaDeParcela(e,t,n=!1){return this.enfileira(async()=>{let r=await this.bd.select(`SELECT * FROM parcelas WHERE workspace_id = $1 AND obra_id = $2 AND (excluido_em IS NULL OR id = $3)`,[e.workspaceId,e.obraId,e.id]);c(r.filter(e=>!e.excluido_em).map(K.paraParcela),r.filter(e=>e.excluido_em).map(K.paraParcela),e,t,n),await this.bd.execute(`UPDATE parcelas SET excluido_em = $1 WHERE id = $2`,[n?null:M(),e.id])})}async removeParcela(e){await this.lapide(`parcelas`,e)}async restauraParcela(e){await this.restaura(`parcelas`,e)}static paraMedicao(e){return{id:B(e.id),workspaceId:B(e.workspace_id),obraId:B(e.obra_id),ambiente:B(e.ambiente),peDireito:H(e.pe_direito,2700),croqui:G(e.croqui,{pontos:[],fechado:!1,elementos:[]}),arquivoId:V(e.arquivo_id),criadoEm:B(e.criado_em),criadoPor:B(e.criado_por)}}async listaMedicoes(e){return(await this.bd.select(`SELECT * FROM medicoes WHERE workspace_id = $1 ORDER BY criado_em DESC`,[e])).map(K.paraMedicao)}async salvaMedicao(e){let t={...e,id:j(),criadoEm:M()};return await this.insereMedicao(t),t}async insereMedicao(e){await this.bd.execute(`INSERT INTO medicoes
       (id, workspace_id, obra_id, ambiente, pe_direito, croqui, arquivo_id, criado_em, criado_por)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,[e.id,e.workspaceId,e.obraId,e.ambiente,e.peDireito,JSON.stringify(e.croqui),e.arquivoId,e.criadoEm,e.criadoPor])}static paraCompromisso(e){return{id:B(e.id),workspaceId:B(e.workspace_id),obraId:B(e.obra_id),tipoId:B(e.tipo_id),titulo:B(e.titulo),dia:B(e.dia),hora:V(e.hora),concluidoEm:V(e.concluido_em),observacao:B(e.observacao),criadoEm:B(e.criado_em),criadoPor:B(e.criado_por),repete:V(e.repete)??null,diaDaSerie:e.dia_da_serie==null?null:Number(e.dia_da_serie)}}async listaCompromissos(e){return(await this.bd.select(`SELECT * FROM compromissos WHERE excluido_em IS NULL AND workspace_id = $1
       ORDER BY dia, hora`,[e])).map(K.paraCompromisso)}async criaCompromisso(e){let t={...e,id:j(),criadoEm:M()};return await this.insereCompromisso(t),t}async insereCompromisso(e){await this.bd.execute(`INSERT INTO compromissos
       (id, workspace_id, obra_id, tipo_id, titulo, dia, hora, concluido_em, observacao,
        criado_em, criado_por, repete, dia_da_serie)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,[e.id,e.workspaceId,e.obraId,e.tipoId,e.titulo,e.dia,e.hora,e.concluidoEm,e.observacao,e.criadoEm,e.criadoPor,e.repete??null,e.diaDaSerie??null])}async atualizaCompromisso(e){await this.enfileira(()=>this.bd.execute(`UPDATE compromissos SET tipo_id=$1, titulo=$2, dia=$3, hora=$4, concluido_em=$5,
       observacao=$6, repete=$7, dia_da_serie=$8 WHERE id=$9`,[e.tipoId,e.titulo,e.dia,e.hora,e.concluidoEm,e.observacao,e.repete??null,e.diaDaSerie??null,e.id]))}async removeCompromisso(e){await this.lapide(`compromissos`,e)}async restauraCompromisso(e){await this.restaura(`compromissos`,e)}static paraTarefa(e){return{id:B(e.id),workspaceId:B(e.workspace_id),clienteId:V(e.cliente_id),obraId:V(e.obra_id),contextoId:V(e.contexto_id),arquivoId:V(e.arquivo_id),notaId:V(e.nota_id),titulo:B(e.titulo),descricao:B(e.descricao),status:B(e.status,`aberta`),prioridade:B(e.prioridade,`media`),responsavelId:V(e.responsavel_id),prazo:V(e.prazo),concluidaEm:V(e.concluida_em),checklist:G(e.checklist,[]),criadoEm:B(e.criado_em),atualizadoEm:B(e.atualizado_em),etapaId:V(e.etapa_id),planejadaPara:V(e.planejada_para),ambiente:V(e.ambiente)}}async listaTarefas(e){return(await this.bd.select(`SELECT * FROM tarefas WHERE excluido_em IS NULL AND workspace_id = $1
       ORDER BY prazo IS NULL, prazo, criado_em`,[e])).map(K.paraTarefa)}async criaTarefa(e){let t=M(),n={...e,id:j(),criadoEm:t,atualizadoEm:t};return await this.insereTarefa(n),n}async insereTarefa(e){await this.bd.execute(`INSERT INTO tarefas
       (id, workspace_id, cliente_id, obra_id, contexto_id, arquivo_id, nota_id, titulo, descricao,
        status, prioridade, responsavel_id, prazo, concluida_em, checklist, criado_em, atualizado_em,
        etapa_id, planejada_para, ambiente)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20)`,[e.id,e.workspaceId,e.clienteId,e.obraId,e.contextoId,e.arquivoId,e.notaId,e.titulo,e.descricao,e.status,e.prioridade,e.responsavelId,e.prazo,e.concluidaEm,JSON.stringify(e.checklist??[]),e.criadoEm,e.atualizadoEm,e.etapaId??null,e.planejadaPara??null,e.ambiente??null])}async atualizaTarefa(e){return this.enfileira(async()=>{await this.bd.execute(`UPDATE tarefas SET cliente_id=$1, obra_id=$2, contexto_id=$3, arquivo_id=$4, nota_id=$5,
         titulo=$6, descricao=$7, status=$8, prioridade=$9, responsavel_id=$10, prazo=$11,
         concluida_em=$12, checklist=$13, atualizado_em=$14, etapa_id=$15, planejada_para=$16, ambiente=$17
         WHERE id=$18`,[e.clienteId,e.obraId,e.contextoId,e.arquivoId,e.notaId,e.titulo,e.descricao,e.status,e.prioridade,e.responsavelId,e.prazo,e.concluidaEm,JSON.stringify(e.checklist??[]),M(),e.etapaId??null,e.planejadaPara??null,e.ambiente??null,e.id])})}async removeTarefa(e){await this.lapide(`tarefas`,e)}async restauraTarefa(e){await this.restaura(`tarefas`,e)}static paraCaderno(e){return{id:B(e.id),workspaceId:B(e.workspace_id),nome:B(e.nome),cor:V(e.cor),ordem:H(e.ordem,0),criadoEm:B(e.criado_em)}}async listaCadernos(e){return(await this.bd.select(`SELECT * FROM cadernos WHERE excluido_em IS NULL AND workspace_id = $1
       ORDER BY ordem, nome`,[e])).map(K.paraCaderno)}async salvaCaderno(e){let t={...e,id:e.id??j(),criadoEm:M()};return await this.enfileira(()=>this.insereCaderno(t)),t}async insereCaderno(e){await this.bd.execute(`INSERT INTO cadernos (id, workspace_id, nome, cor, ordem, criado_em)
       VALUES ($1,$2,$3,$4,$5,$6)
       ON CONFLICT (id) DO UPDATE SET nome=excluded.nome, cor=excluded.cor, ordem=excluded.ordem`,[e.id,e.workspaceId,e.nome,e.cor,e.ordem,e.criadoEm])}async removeCaderno(e){await this.lapide(`cadernos`,e)}async restauraCaderno(e){await this.restaura(`cadernos`,e)}static paraNota(e){return{id:B(e.id),workspaceId:B(e.workspace_id),clienteId:V(e.cliente_id),obraId:V(e.obra_id),contextoId:V(e.contexto_id),arquivoId:V(e.arquivo_id),cadernoId:V(e.caderno_id),titulo:B(e.titulo),conteudo:B(e.conteudo),tipo:B(e.tipo,`rapida`),etiquetas:G(e.etiquetas,[]),fixada:U(e.fixada),lembreteEm:V(e.lembrete_em),autorId:B(e.autor_id),criadoEm:B(e.criado_em),atualizadoEm:B(e.atualizado_em)}}async listaNotas(e){return(await this.bd.select(`SELECT * FROM notas WHERE excluido_em IS NULL AND workspace_id = $1
       ORDER BY fixada DESC, criado_em DESC`,[e])).map(K.paraNota)}async listaNotasApagadas(e){return(await this.bd.select(`SELECT * FROM notas WHERE excluido_em IS NOT NULL AND workspace_id = $1
       ORDER BY excluido_em DESC`,[e])).map(K.paraNota)}async criaNota(e){let t=M(),n={...e,id:j(),criadoEm:t,atualizadoEm:t};return await this.insereNota(n),n}async insereNota(e){await this.bd.execute(`INSERT INTO notas
       (id, workspace_id, cliente_id, obra_id, contexto_id, arquivo_id, caderno_id, titulo,
        conteudo, tipo, etiquetas, fixada, lembrete_em, autor_id, criado_em, atualizado_em)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,[e.id,e.workspaceId,e.clienteId,e.obraId,e.contextoId,e.arquivoId,e.cadernoId??null,e.titulo,e.conteudo,e.tipo,JSON.stringify(e.etiquetas??[]),W(e.fixada),e.lembreteEm??null,e.autorId,e.criadoEm,e.atualizadoEm])}async atualizaNota(e,t){return this.enfileira(async()=>{if(t){let[n]=await this.bd.select(`SELECT * FROM notas WHERE id = $1 AND excluido_em IS NULL`,[e.id]);C(t,n?K.paraNota(n):void 0)}await this.bd.execute(`UPDATE notas SET cliente_id=$1, obra_id=$2, contexto_id=$3, arquivo_id=$4, caderno_id=$5,
         titulo=$6, conteudo=$7, tipo=$8, etiquetas=$9, fixada=$10, lembrete_em=$11,
         atualizado_em=$12 WHERE id=$13`,[e.clienteId,e.obraId,e.contextoId,e.arquivoId,e.cadernoId??null,e.titulo,e.conteudo,e.tipo,JSON.stringify(e.etiquetas??[]),W(e.fixada),e.lembreteEm??null,M(),e.id])})}static paraVersaoDeNota(e){return{id:B(e.id),notaId:B(e.nota_id),titulo:B(e.titulo),conteudo:B(e.conteudo),criadoEm:B(e.criado_em)}}async listaVersoesDeNota(e){return(await this.bd.select(`SELECT * FROM versoes_de_nota WHERE nota_id = $1 ORDER BY criado_em DESC`,[e])).map(K.paraVersaoDeNota)}async guardaVersaoDeNota(e,t){let n={...t,id:j()};return await this.bd.execute(`INSERT INTO versoes_de_nota (id, workspace_id, nota_id, titulo, conteudo, criado_em)
       VALUES ($1, $2, $3, $4, $5, $6)`,[n.id,e,n.notaId,n.titulo,n.conteudo,n.criadoEm]),n}async apagaVersoesDeNota(e){for(let t of e)await this.bd.execute(`DELETE FROM versoes_de_nota WHERE id = $1`,[t])}async listaCopiasDeNota(e){return(await this.bd.select(`SELECT * FROM copias_de_nota WHERE workspace_id = $1`,[e])).map(e=>({notaId:B(e.nota_id),workspaceId:B(e.workspace_id),caminho:B(e.caminho),hash:B(e.hash),paradaEm:V(e.parada_em)}))}async gravaCopiaDeNota(e){return this.enfileira(async()=>{await this.bd.execute(`INSERT INTO copias_de_nota (nota_id, workspace_id, caminho, hash, parada_em)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (nota_id) DO UPDATE SET
           workspace_id = excluded.workspace_id, caminho = excluded.caminho,
           hash = excluded.hash, parada_em = excluded.parada_em`,[e.notaId,e.workspaceId,e.caminho,e.hash,e.paradaEm])})}async esqueceCopiaDeNota(e){return this.enfileira(async()=>{await this.bd.execute(`DELETE FROM copias_de_nota WHERE nota_id = $1`,[e])})}async listaCopiasNaNuvem(e,t){return(await this.bd.select(`SELECT * FROM copias_na_nuvem WHERE workspace_id = $1${t===void 0?``:` AND arquivo_id = $2`}`,t===void 0?[e]:[e,t])).map(e=>({arquivoId:B(e.arquivo_id),workspaceId:B(e.workspace_id),provedor:B(e.provedor),conta:B(e.conta),idRemoto:B(e.id_remoto),hash:B(e.hash),enviadoEm:B(e.enviado_em),naLixeiraEm:V(e.na_lixeira_em)}))}async gravaCopiaNaNuvem(e){return this.enfileira(async()=>{await this.bd.execute(`INSERT INTO copias_na_nuvem (arquivo_id, workspace_id, provedor, conta, id_remoto, hash, enviado_em, na_lixeira_em)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (arquivo_id, provedor) DO UPDATE SET
           workspace_id = excluded.workspace_id, conta = excluded.conta, id_remoto = excluded.id_remoto,
           hash = excluded.hash, enviado_em = excluded.enviado_em, na_lixeira_em = excluded.na_lixeira_em`,[e.arquivoId,e.workspaceId,e.provedor,e.conta,e.idRemoto,e.hash,e.enviadoEm,e.naLixeiraEm??null])})}async esqueceCopiaNaNuvem(e,t){return this.enfileira(async()=>{await this.bd.execute(`DELETE FROM copias_na_nuvem WHERE arquivo_id = $1 AND provedor = $2`,[e,t])})}static paraVinculo(e){return{id:B(e.id),workspaceId:B(e.workspace_id),provedor:B(e.provedor),conta:B(e.conta),raizId:B(e.raiz_id),raizNome:B(e.raiz_nome),modo:B(e.modo,`so-no-app`),ligadoEm:B(e.ligado_em)}}static paraPastaLigada(e){return{id:B(e.id),workspaceId:B(e.workspace_id),pastaId:B(e.pasta_id),nome:B(e.nome),paiId:B(e.pai_id),papel:B(e.papel),alvoId:V(e.alvo_id)}}async insereVinculo(e){await this.bd.execute(`INSERT INTO vinculos (id, workspace_id, provedor, conta, raiz_id, raiz_nome, modo, ligado_em)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,[e.id,e.workspaceId,e.provedor,e.conta,e.raizId,e.raizNome,e.modo,e.ligadoEm])}async inserePastaLigada(e){await this.bd.execute(`INSERT INTO pastas_ligadas (id, workspace_id, pasta_id, nome, pai_id, papel, alvo_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,[e.id,e.workspaceId,e.pastaId,e.nome,e.paiId,e.papel,e.alvoId])}async leVinculo(e){let[t]=await this.bd.select(`SELECT * FROM vinculos WHERE workspace_id = $1 AND excluido_em IS NULL`,[e]);return t?K.paraVinculo(t):null}async gravaVinculo(e){return this.enfileira(async()=>{await this.bd.execute(`DELETE FROM vinculos WHERE id = $1`,[e.id]),await this.insereVinculo(e)})}async desligaVinculo(e){await this.enfileira(()=>this.bd.execute(`UPDATE vinculos SET excluido_em = $1 WHERE workspace_id = $2 AND excluido_em IS NULL`,[M(),e]))}async listaPastasLigadas(e){return(await this.bd.select(`SELECT * FROM pastas_ligadas WHERE workspace_id = $1`,[e])).map(K.paraPastaLigada)}async gravaPastasLigadas(e){return this.enfileira(async()=>{for(let t of e)await this.bd.execute(`DELETE FROM pastas_ligadas WHERE id = $1`,[t.id]),await this.inserePastaLigada(t)})}async listaOrigens(e,t){return(await this.bd.select(`SELECT * FROM origens WHERE workspace_id = $1${t===void 0?``:` AND arquivo_id = $2`}`,t===void 0?[e]:[e,t])).map(e=>({arquivoId:B(e.arquivo_id),workspaceId:B(e.workspace_id),provedor:B(e.provedor),idRemoto:B(e.id_remoto),paiId:B(e.pai_id),nomeLa:B(e.nome_la),revisao:B(e.revisao),bytes:H(e.bytes),modificadoLa:V(e.modificado_la),hashSincronizado:V(e.hash_sincronizado),revisaoSincronizada:V(e.revisao_sincronizada)}))}async gravaOrigem(e){await this.bd.execute(`INSERT INTO origens (arquivo_id, workspace_id, provedor, id_remoto, pai_id, nome_la, revisao, bytes,
         modificado_la, hash_sincronizado, revisao_sincronizada)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       ON CONFLICT (arquivo_id) DO UPDATE SET
         workspace_id = excluded.workspace_id, provedor = excluded.provedor, id_remoto = excluded.id_remoto,
         pai_id = excluded.pai_id, nome_la = excluded.nome_la, revisao = excluded.revisao, bytes = excluded.bytes,
         modificado_la = excluded.modificado_la, hash_sincronizado = excluded.hash_sincronizado,
         revisao_sincronizada = excluded.revisao_sincronizada`,[e.arquivoId,e.workspaceId,e.provedor,e.idRemoto,e.paiId,e.nomeLa,e.revisao,e.bytes,e.modificadoLa,e.hashSincronizado,e.revisaoSincronizada])}async esqueceOrigem(e){await this.bd.execute(`DELETE FROM origens WHERE arquivo_id = $1`,[e])}async listaReorganizacoes(e){return(await this.bd.select(`SELECT * FROM reorganizacoes WHERE workspace_id = $1 ORDER BY em DESC`,[e])).map(e=>({id:B(e.id),workspaceId:B(e.workspace_id),em:B(e.em),passos:G(e.passos,[]),desfeitaEm:V(e.desfeita_em)}))}async gravaReorganizacao(e){await this.bd.execute(`INSERT INTO reorganizacoes (id, workspace_id, em, passos, desfeita_em) VALUES ($1,$2,$3,$4,$5)
       ON CONFLICT (id) DO UPDATE SET passos = excluded.passos, desfeita_em = excluded.desfeita_em`,[e.id,e.workspaceId,e.em,JSON.stringify(e.passos),e.desfeitaEm])}async listaArquivosApagados(e){return(await this.bd.select(`SELECT id, excluido_em FROM arquivos WHERE workspace_id = $1 AND excluido_em IS NOT NULL`,[e])).map(e=>({id:B(e.id),excluidoEm:B(e.excluido_em)}))}async esqueceCopiasNaNuvem(e,t){await this.bd.execute(`DELETE FROM copias_na_nuvem WHERE provedor = $1 AND conta <> $2`,[e,t])}static DO_DIARIO={workspace:{tabela:`workspaces`,de:K.paraWorkspace},modelo:{tabela:`modelos`,de:K.modeloComoEsta},cliente:{tabela:`clientes`,de:K.paraCliente},contexto:{tabela:`contextos`,de:K.paraContexto},obra:{tabela:`obras`,de:e=>K.paraObra(e,[])},arquivo:{tabela:`arquivos`,de:K.paraArquivo},evento:{tabela:`eventos`,de:K.paraEvento},parcela:{tabela:`parcelas`,de:K.paraParcela},medicao:{tabela:`medicoes`,de:K.paraMedicao},compromisso:{tabela:`compromissos`,de:K.paraCompromisso},tarefa:{tabela:`tarefas`,de:K.paraTarefa},caderno:{tabela:`cadernos`,de:K.paraCaderno},nota:{tabela:`notas`,de:K.paraNota},comentario:{tabela:`comentarios`,de:K.paraComentario},diagrama:{tabela:`diagramas`,de:K.paraDiagrama},vinculo:{tabela:`vinculos`,de:K.paraVinculo},"pasta-ligada":{tabela:`pastas_ligadas`,de:K.paraPastaLigada},serie:{tabela:`series`,de:K.paraSerie},lancamento:{tabela:`lancamentos`,de:K.paraLancamento},financeiro:{tabela:`registrosFinanceiros`,de:K.paraFinanceiro},estudo:{tabela:`estudo_progresso`,de:K.paraProgresso}};async retratoDoDiario(){return this.enfileira(()=>this.retratoInterno())}static registroDoDiario(e,t){let n=K.DO_DIARIO[e].de(t);`excluido_em`in t&&(n.excluidoEm=V(t.excluido_em));let r=B(e===`workspace`?t.id:t.workspace_id);return{entidade:e,id:B(t.id),workspaceId:r,dados:n}}async retratoInterno(){let e=[];for(let t of S){let{tabela:n}=K.DO_DIARIO[t],r=t===`arquivo`?` WHERE pendente = 0 OR na_conta = 1`:``;for(let i of await this.bd.select(`SELECT * FROM ${n}${r}`))e.push(K.registroDoDiario(t,i))}return e}async gravaDoDiario(e,t,n,r){return this.enfileira(async()=>{if(A(e,t)){let n=await this.bd.select(`SELECT id FROM workspaces`),{conferirFinancasDoDiario:r}=await F(async()=>{let{conferirFinancasDoDiario:e}=await import(`./operacaoFinanceira-C5YCRkul.js`).then(e=>e.t);return{conferirFinancasDoDiario:e}},__vite__mapDeps([16,2,3,1,4,5,17]));await r(await this.linhasFinanceiras(),n.map(e=>B(e.id)),e,t)}let i=new Map,a=[],o=async(e,t)=>{let{tabela:r}=K.DO_DIARIO[e],o=`${r}\0${t}`;if(i.has(o))return;let s=await this.bd.select(`SELECT * FROM ${r} WHERE id = $1`,[t]);i.set(o,{tabela:r,id:t,linha:s[0]??null}),n&&s[0]&&a.push(K.registroDoDiario(e,s[0]))};for(let t of e)await o(t.entidade,t.id);for(let e of t)await o(e.entidade,e.id);n&&_(n,a,[...e,...t]),[...e,...t].some(e=>e.entidade===`workspace`||e.entidade===`modelo`)&&T(await this.donosDeMercado(),e,t),r?.();try{for(let t of e){let{tabela:e}=K.DO_DIARIO[t.entidade],n=t.dados;switch(await this.bd.execute(`DELETE FROM ${e} WHERE id = $1`,[t.id]),t.entidade){case`workspace`:await this.insereWorkspace(n);break;case`modelo`:await this.insereModelo(n);break;case`cliente`:await this.insereCliente(n);break;case`contexto`:await this.insereContexto(n);break;case`obra`:await this.insereObra({ambientes:[],...n});break;case`arquivo`:await this.insereArquivo({miniatura:null,...n});break;case`evento`:await this.insereEvento(n);break;case`parcela`:await this.insereParcela(n);break;case`medicao`:await this.insereMedicao(n);break;case`compromisso`:await this.insereCompromisso(n);break;case`tarefa`:await this.insereTarefa(n);break;case`caderno`:await this.insereCaderno(n);break;case`nota`:await this.insereNota(n);break;case`comentario`:await this.insereComentario(n);break;case`diagrama`:await this.insereDiagrama(n);break;case`vinculo`:await this.insereVinculo(n);break;case`pasta-ligada`:await this.inserePastaLigada(n);break;case`serie`:await this.insereSerie(n);break;case`lancamento`:await this.insereLancamento(n);break;case`financeiro`:await this.insereFinanceiro(n);break;case`estudo`:await this.insereProgresso(n)}`excluidoEm`in n&&await this.bd.execute(`UPDATE ${e} SET excluido_em = $1 WHERE id = $2`,[V(n.excluidoEm),t.id])}for(let e of t)await this.bd.execute(`DELETE FROM ${K.DO_DIARIO[e.entidade].tabela} WHERE id = $1`,[e.id]);return await this.retratoInterno()}catch(e){for(let e of i.values())if(await this.bd.execute(`DELETE FROM ${e.tabela} WHERE id = $1`,[e.id]),e.linha){let t=Object.keys(e.linha);await this.bd.execute(`INSERT INTO ${e.tabela} (${t.join(`, `)}) VALUES (${t.map((e,t)=>`$${t+1}`).join(`, `)})`,t.map(t=>e.linha[t]))}throw e}})}async leRelogios(){let e=await this.bd.select(`SELECT * FROM relogios_do_diario`);return new Map(e.map(e=>[B(e.chave),{workspaceId:B(e.workspace_id),campos:G(e.campos,{})}]))}async gravaRelogios(e){return this.enfileira(async()=>{for(let[t,n]of e)await this.bd.execute(`INSERT INTO relogios_do_diario (chave, workspace_id, campos) VALUES ($1, $2, $3)
           ON CONFLICT (chave) DO UPDATE SET workspace_id = excluded.workspace_id, campos = excluded.campos`,[t,n.workspaceId,JSON.stringify(n.campos)])})}static paraDiagrama(e){return{id:B(e.id),workspaceId:B(e.workspace_id),clienteId:V(e.cliente_id),obraId:V(e.obra_id),nome:B(e.nome),desenho:G(e.conteudo,m()),etiquetas:G(e.etiquetas,[]),criadoEm:B(e.criado_em),atualizadoEm:B(e.atualizado_em)}}async listaDiagramas(e){return(await this.bd.select(`SELECT * FROM diagramas WHERE excluido_em IS NULL AND workspace_id = $1
       ORDER BY atualizado_em DESC`,[e])).map(K.paraDiagrama)}async listaDiagramasApagados(e){return(await this.bd.select(`SELECT * FROM diagramas WHERE excluido_em IS NOT NULL AND workspace_id = $1
       ORDER BY excluido_em DESC`,[e])).map(K.paraDiagrama)}async criaDiagrama(e){let t=M(),n={...e,id:j(),criadoEm:t,atualizadoEm:t};return await this.insereDiagrama(n),n}async insereDiagrama(e){await this.bd.execute(`INSERT INTO diagramas
       (id, workspace_id, cliente_id, obra_id, nome, conteudo, etiquetas, criado_em, atualizado_em)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,[e.id,e.workspaceId,e.clienteId,e.obraId,e.nome,JSON.stringify(e.desenho,null,2),JSON.stringify(e.etiquetas??[]),e.criadoEm,e.atualizadoEm])}async atualizaDiagrama(e){return this.enfileira(async()=>{await this.bd.execute(`UPDATE diagramas SET cliente_id=$1, obra_id=$2, nome=$3, conteudo=$4, etiquetas=$5,
         atualizado_em=$6 WHERE id=$7`,[e.clienteId,e.obraId,e.nome,JSON.stringify(e.desenho,null,2),JSON.stringify(e.etiquetas??[]),M(),e.id])})}async removeDiagrama(e){await this.lapide(`diagramas`,e)}async restauraDiagrama(e){await this.restaura(`diagramas`,e)}async removeNota(e){await this.lapide(`notas`,e)}async restauraNota(e){await this.restaura(`notas`,e)}static paraComentario(e){return{id:B(e.id),workspaceId:B(e.workspace_id),entidade:B(e.entidade),entidadeId:B(e.entidade_id),texto:B(e.texto),autorId:B(e.autor_id),criadoEm:B(e.criado_em),editadoEm:V(e.editado_em)}}async listaComentarios(e,t,n){return(t&&n?await this.bd.select(`SELECT * FROM comentarios WHERE excluido_em IS NULL AND workspace_id = $1
         AND entidade = $2 AND entidade_id = $3 ORDER BY criado_em`,[e,t,n]):await this.bd.select(`SELECT * FROM comentarios WHERE excluido_em IS NULL AND workspace_id = $1
         ORDER BY criado_em`,[e])).map(K.paraComentario)}async criaComentario(e){let t={...e,id:j(),criadoEm:M(),editadoEm:null};return await this.insereComentario(t),t}async insereComentario(e){await this.bd.execute(`INSERT INTO comentarios (id, workspace_id, entidade, entidade_id, texto, autor_id,
        criado_em, editado_em)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,[e.id,e.workspaceId,e.entidade,e.entidadeId,e.texto,e.autorId,e.criadoEm,e.editadoEm])}async editaComentario(e,t){return this.enfileira(async()=>{await this.bd.execute(`UPDATE comentarios SET texto = $1, editado_em = $2 WHERE id = $3`,[t.texto,t.editadoEm,e])})}async removeComentario(e){await this.lapide(`comentarios`,e)}async restauraComentario(e){await this.restaura(`comentarios`,e)}async lapide(e,t){return this.enfileira(async()=>{await this.bd.execute(`UPDATE ${e} SET excluido_em = $1 WHERE id = $2`,[M(),t])})}async restaura(e,t){return this.enfileira(async()=>{await this.bd.execute(`UPDATE ${e} SET excluido_em = NULL WHERE id = $1`,[t])})}static TABELAS=[`comentarios`,`notas`,`tarefas`,`compromissos`,`medicoes`,`parcelas`,`eventos`,`arquivos`,`contextos`,`obras`,`clientes`,`cadernos`,`versoes_de_nota`,`diagramas`,`vinculos`,`pastas_ligadas`,`series`,`lancamentos`,`registrosFinanceiros`,`estudo_progresso`,`mercados`,`workspaces`,`modelos`];async recomeca(){return this.enfileira(async()=>{for(let e of K.TABELAS)await this.bd.execute(`DELETE FROM ${e}`);await this.bd.execute(`DELETE FROM copias_de_nota`),await this.bd.execute(`DELETE FROM copias_na_nuvem`),await this.bd.execute(`DELETE FROM origens`),await this.bd.execute(`DELETE FROM reorganizacoes`),await this.bd.execute(`DELETE FROM relogios_do_diario`),this.ativo=``,await this.gravaAjuste(`ativo`,``),await this.garanteEspaco()})}async exporta(){return this.enfileira(()=>this.exportaInterno())}async exportaInterno(){await this.bd.execute(`PRAGMA wal_checkpoint(TRUNCATE)`).catch(()=>void 0);let e=`WHERE excluido_em IS NULL`,t=async(e,t)=>(await this.bd.select(e)).map(t),n=[];for(let e of await this.bd.select(`SELECT id FROM workspaces`))n.push(...await this.leObras(B(e.id)));return{formato:N,versao:8,versaoEsquema:await this.versaoDoEsquema(),exportadoEm:M(),ativo:this.ativo,workspaces:await t(`SELECT * FROM workspaces`,K.paraWorkspace),modelos:await t(`SELECT * FROM modelos`,K.paraModelo),clientes:await t(`SELECT * FROM clientes ${e}`,K.paraCliente),obras:n,contextos:await t(`SELECT * FROM contextos ${e}`,K.paraContexto),arquivos:await t(`SELECT * FROM arquivos ${e}`,K.paraArquivo),eventos:await t(`SELECT * FROM eventos`,K.paraEvento),parcelas:await t(`SELECT * FROM parcelas ${e}`,K.paraParcela),medicoes:await t(`SELECT * FROM medicoes`,K.paraMedicao),compromissos:await t(`SELECT * FROM compromissos ${e}`,K.paraCompromisso),tarefas:await t(`SELECT * FROM tarefas ${e}`,K.paraTarefa),notas:await t(`SELECT * FROM notas ${e}`,K.paraNota),cadernos:await t(`SELECT * FROM cadernos ${e}`,K.paraCaderno),comentarios:await t(`SELECT * FROM comentarios ${e}`,K.paraComentario),versoesDeNota:await t(`SELECT * FROM versoes_de_nota`,K.paraVersaoDeNota),diagramas:await t(`SELECT * FROM diagramas ${e}`,K.paraDiagrama),vinculos:await t(`SELECT * FROM vinculos ${e}`,K.paraVinculo),pastasLigadas:await t(`SELECT * FROM pastas_ligadas`,K.paraPastaLigada),series:await t(`SELECT * FROM series ${e}`,K.paraSerie),lancamentos:await t(`SELECT * FROM lancamentos ${e}`,K.paraLancamento),registrosFinanceiros:await t(`SELECT * FROM registrosFinanceiros ${e}`,K.paraFinanceiro),estudo:await t(`SELECT * FROM estudo_progresso`,K.paraProgresso),mercados:await t(`SELECT * FROM mercados`,K.paraMercado),lixeira:await this.leLixeira()}}async leLixeira(){let e={clientes:K.paraCliente,obras:e=>K.paraObra(e,[]),contextos:K.paraContexto,arquivos:K.paraArquivo,compromissos:K.paraCompromisso,parcelas:K.paraParcela,tarefas:K.paraTarefa,cadernos:K.paraCaderno,notas:K.paraNota,comentarios:K.paraComentario,diagramas:K.paraDiagrama,vinculos:K.paraVinculo,series:K.paraSerie,lancamentos:K.paraLancamento,registrosFinanceiros:K.paraFinanceiro},t=[];for(let n of v)for(let r of await this.bd.select(`SELECT * FROM ${n} WHERE excluido_em IS NOT NULL`))t.push({lista:n,registro:e[n](r),excluidoEm:B(r.excluido_em)});return t}async confereContas(e,t){let n=[],r=async(r,i,a)=>{let o;if(t){let t=(e[r]??[]).map(i);for(let n of x(e))n.lista===r&&t.push({...i(n.registro),excluido_em:n.excluidoEm});o=[];for(let e=0;e<t.length;e+=500){let n=JSON.stringify(t.slice(e,e+500)),r=await this.bd.select(`SELECT value FROM json_each($1)`,[n]);o.push(...r.map(e=>JSON.parse(B(e.value))))}}else o=await this.bd.select(`SELECT * FROM ${r}`);let s=[];for(let e of o){let t=a(e);e.excluido_em==null?s.push(t):n.push({lista:r,registro:{...t},excluidoEm:B(e.excluido_em)})}return s},i=await r(`series`,K.linhaDaSerie,K.paraSerie),a=await r(`lancamentos`,K.linhaDoLancamento,K.paraLancamento),o=await r(`registrosFinanceiros`,K.linhaFinanceira,K.paraFinanceiro),s=t?e.arquivos:await this.bd.select(`SELECT id, workspace_id AS workspaceId, hash, bytes FROM arquivos WHERE excluido_em IS NULL`),{confereContasDaCopia:c}=await F(async()=>{let{confereContasDaCopia:e}=await import(`./contasDaCopia-D5nA5fb6.js`).then(e=>e.t);return{confereContasDaCopia:e}},__vite__mapDeps([20,2,4]));c(e,{series:i,lancamentos:a,registrosFinanceiros:o,arquivos:s,lixeira:n})}async importa(e,t={}){if(e?.formato!==`organizza/export`)throw Error(`Este arquivo não é uma exportação do Nimbo.`);if(H(e.versao,1)>8)throw Error(`Esta exportação veio de uma versão mais nova do app. Atualize antes.`);if(H(e.versaoEsquema,0)>41)throw Error(`Esta exportação veio de um banco mais novo que o deste app.`);let n=p(e);if(n.length)throw Error(E(n));let{conferirFinancasDaCopia:r}=await F(async()=>{let{conferirFinancasDaCopia:e}=await import(`./operacaoFinanceira-C5YCRkul.js`).then(e=>e.t);return{conferirFinancasDaCopia:e}},__vite__mapDeps([16,2,3,1,4,5,17]));await r(e);let i=I(structuredClone(e),j);return this.enfileira(async()=>{await this.confereContas(i,!0);let e=await this.fotografa(),n=this.ativo,r=await this.leRestauracao();if(!r&&t.copiaDeAntes){let e={copia:t.copiaDeAntes,em:new Date().toISOString()};await this.gravaAjuste(`restauracao`,JSON.stringify(e))}try{await this.substitui(i),await this.confereMercados(i.mercados??[]),await this.confereContas(i,!1),await this.tiraAjuste(`restauracao`)}catch(t){let i=t instanceof Error?t.message:String(t),a=e=>Error(r?`A restauração não terminou. A cópia de antes da primeira tentativa continua indicada para recuperação. Motivo: ${i}`:e?`A restauração falhou, e o acervo de antes voltou inteiro. Motivo: ${i}`:`A restauração falhou (${i}), e não consegui pôr de volta o acervo de antes. Restaure a cópia que o app guardou agora há pouco, na pasta de cópias.`);try{await this.devolve(e),this.ativo=n,await this.gravaAjuste(`ativo`,this.ativo),r||await this.tiraAjuste(`restauracao`)}catch{throw a(!1)}throw a(!0)}})}async fotografa(){let e=new Map;for(let t of K.TABELAS)e.set(t,await this.bd.select(`SELECT * FROM ${t}`));return e}async confereMercados(e){let t=await this.bd.select(`SELECT * FROM mercados`),n=e=>JSON.stringify([e.workspaceId,e.perfil]),r=new Map(e.map(e=>[n(e),e]));if(!(t.length===e.length&&t.every(e=>{let t=K.paraMercado(e),i=r.get(n(t));return i&&t.donoId===i.donoId&&t.revisao===i.revisao&&JSON.stringify(t.mercado)===JSON.stringify(i.mercado)})))throw Error(`As listas do Mercado diferem das listas da cópia.`)}async devolve(e){for(let e of K.TABELAS)await this.bd.execute(`DELETE FROM ${e}`);for(let[t,n]of[...e].reverse())if(t===`registrosFinanceiros`)await this.restauraFinancas(n);else for(let e of n){let n=Object.keys(e);await this.bd.execute(`INSERT INTO ${t} (${n.join(`, `)}) VALUES (${n.map((e,t)=>`$${t+1}`).join(`, `)})`,n.map(t=>e[t]))}}async restauraFinancas(e){e.length&&await this.bd.execute(`INSERT INTO registrosFinanceiros (id, workspace_id, criado_em, tipo, dados, excluido_em)
       SELECT json_extract(value, '$.id'), json_extract(value, '$.workspace_id'), json_extract(value, '$.criado_em'),
              json_extract(value, '$.tipo'), json_extract(value, '$.dados'), json_extract(value, '$.excluido_em')
       FROM json_each($1)`,[JSON.stringify(e)])}async insereDaLixeira(e){let t=e.registro;switch(e.lista){case`clientes`:return this.insereCliente(t);case`obras`:return this.insereObra(t);case`contextos`:return this.insereContexto(t);case`arquivos`:return this.insereArquivo(t);case`compromissos`:return this.insereCompromisso(t);case`parcelas`:return this.insereParcela(t);case`tarefas`:return this.insereTarefa(t);case`cadernos`:return this.insereCaderno(t);case`notas`:return this.insereNota(t);case`comentarios`:return this.insereComentario(t);case`diagramas`:return this.insereDiagrama(t);case`vinculos`:return this.insereVinculo(t);case`series`:return this.insereSerie(t);case`lancamentos`:return this.insereLancamento(t);case`registrosFinanceiros`:throw Error(`As finanças precisam voltar junto com as contas.`)}}async substitui(e){for(let e of K.TABELAS)await this.bd.execute(`DELETE FROM ${e}`);for(let t of e.modelos??[])await this.insereModelo(t);for(let t of e.workspaces??[])await this.insereWorkspace(t);for(let t of e.mercados??[])await this.bd.execute(`INSERT INTO mercados (workspace_id, dono_id, perfil, revisao, dados) VALUES ($1,$2,$3,$4,$5)`,[t.workspaceId,t.donoId,t.perfil,t.revisao,JSON.stringify(t.mercado)]);for(let t of e.clientes??[])await this.insereCliente(t);for(let t of e.contextos??[])await this.insereContexto(t);for(let t of e.obras??[])await this.insereObra(t),await this.sincronizaContextos(t);for(let t of e.arquivos??[])await this.insereArquivo({...t,contextoId:await this.garanteContexto(t)});for(let t of e.eventos??[])await this.insereEvento(t);for(let t of e.parcelas??[])await this.insereParcela(t);for(let t of e.medicoes??[])await this.insereMedicao(t);for(let t of e.compromissos??[])await this.insereCompromisso(t);for(let t of e.tarefas??[])await this.insereTarefa(t);for(let t of e.cadernos??[])await this.insereCaderno(t);for(let t of e.notas??[])await this.insereNota(t);for(let t of e.comentarios??[])await this.insereComentario(t);for(let t of e.diagramas??[])await this.insereDiagrama(t);for(let t of e.vinculos??[])await this.insereVinculo(t);for(let t of e.pastasLigadas??[])await this.inserePastaLigada(t);for(let t of e.series??[])await this.insereSerie(t);for(let t of e.lancamentos??[])await this.insereLancamento(t);let t=(e.registrosFinanceiros??[]).map(K.linhaFinanceira);for(let t of e.estudo??[])await this.insereProgresso(t);let n=new Map((e.notas??[]).map(e=>[e.id,e.workspaceId]));for(let r of x(e))r.lista===`registrosFinanceiros`?t.push({...K.linhaFinanceira(r.registro),excluido_em:r.excluidoEm}):(r.lista===`notas`&&n.set(r.registro.id,B(r.registro.workspaceId)),await this.insereDaLixeira(r),await this.bd.execute(`UPDATE ${r.lista} SET excluido_em = $1 WHERE id = $2`,[r.excluidoEm,r.registro.id]));await this.restauraFinancas(t);for(let t of e.versoesDeNota??[]){let e=n.get(t.notaId)??``;await this.bd.execute(`INSERT INTO versoes_de_nota (id, workspace_id, nota_id, titulo, conteudo, criado_em)
         VALUES ($1, $2, $3, $4, $5, $6)`,[t.id,e,t.notaId,t.titulo,t.conteudo,t.criadoEm])}this.ativo=B(e.ativo),await this.gravaAjuste(`ativo`,this.ativo),await this.garanteEspaco()}};export{K as RepoSqlite};