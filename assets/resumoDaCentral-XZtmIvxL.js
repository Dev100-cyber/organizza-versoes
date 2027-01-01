import{Oh as e}from"./dominio-Mwoo-qdJ.js";function t(t,n,r){let i=Object.create(null);if(!n.length||r?.aborted)return i;let a=new Set(n);for(let e of t.workspaces)a.has(e.id)&&!e.removidoEm&&(i[e.id]={primeiro:0,segundo:0,arquivos:0,bytes:0});for(let e of t.clientes){let n=i[e.workspaceId];n&&!t.lapides[e.id]&&!e.arquivado&&n.primeiro++}for(let n of t.obras){let r=i[n.workspaceId];r&&!t.lapides[n.id]&&!n.arquivada&&!e(n)&&r.segundo++}for(let e of t.arquivos){let n=i[e.workspaceId];n&&!t.lapides[e.id]&&!e.pendente&&(n.arquivos++,n.bytes+=e.bytes)}return i}async function n(e,t,n){let r=Object.create(null);async function i(t){if(n?.aborted)return;let a=t.map((e,t)=>`$`+(t+2)).join(`,`);try{let i=await e.select(`
        SELECT w.id,
          (SELECT COUNT(*) FROM clientes c WHERE c.workspace_id = w.id
            AND c.excluido_em IS NULL AND c.arquivado IS NOT 1) AS primeiro,
          (SELECT COUNT(*) FROM obras o WHERE o.workspace_id = w.id
            AND o.excluido_em IS NULL AND o.arquivada IS NOT 1 AND o.numero IS NOT $1) AS segundo,
          COUNT(a.id) AS arquivos, COALESCE(SUM(a.bytes), 0) AS bytes
        FROM workspaces w LEFT JOIN arquivos a ON a.workspace_id = w.id
          AND a.excluido_em IS NULL AND a.pendente = 0
        WHERE w.removido_em IS NULL AND w.id IN (${a}) GROUP BY w.id`,[`00`,...t]);if(!n?.aborted)for(let{id:e,...t}of i)r[e]=t}catch{if(t.length<=1||n?.aborted)return;let e=Math.floor(t.length/2);await i(t.slice(0,e)),await i(t.slice(e))}}let a=[...new Set(t)];for(let e=0;e<a.length&&!n?.aborted;e+=250)await i(a.slice(e,e+250));return r}export{t as resumoNoNavegador,n as resumoNoSqlite};