const c="Material colado";function r(t,n,o,a){const e=n?.[o],u=e?t.notas.find(s=>s.id===e):void 0;if(u)return u;const i=t.cadernos.find(s=>s.nome===c),d=new Set(Object.values(n??{}));return i?t.notas.find(s=>s.cadernoId===i.id&&s.titulo===a&&!d.has(s.id)):void 0}function f(t){const n=new Map;for(const o of t){const a=n.get(o.assunto)??{nome:o.nome,textos:[]};a.textos.push(o.titulo?`## ${o.titulo}

${o.texto}`:o.texto),n.set(o.assunto,a)}return n}function l(t,n){return t===n||t.endsWith(`

`+n)?t:t.trim()?t+`

`+n:n}export{c as C,f as a,l as b,r as n};
