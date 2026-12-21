function i(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\x20-\x7e]/g,"")}function p(o){const a=`BT
/F1 18 Tf
60 760 Td
26 TL
${o.map(i).map(t=>`(${t.replace(/([()\\])/g,"\\$1")}) Tj T*`).join(`
`)}
ET`,n=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R] /Count 1 >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",`<< /Length ${a.length} >>
stream
${a}
endstream`];let e=`%PDF-1.4
`;const r=[];n.forEach((t,c)=>{r.push(e.length),e+=`${c+1} 0 obj
${t}
endobj
`});const s=e.length;e+=`xref
0 ${n.length+1}
0000000000 65535 f 
`;for(const t of r)e+=`${String(t).padStart(10,"0")} 00000 n 
`;return e+=`trailer
<< /Size ${n.length+1} /Root 1 0 R >>
startxref
${s}
%%EOF`,e}export{p as pdfMinimo,i as soAscii};
