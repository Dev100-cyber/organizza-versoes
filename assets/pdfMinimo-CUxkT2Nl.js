function e(e){return e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[^\x20-\x7e]/g,``)}function t(t){let n=`BT
/F1 18 Tf
60 760 Td
26 TL
${t.map(e).map(e=>`(${e.replace(/([()\\])/g,`\\$1`)}) Tj T*`).join(`
`)}
ET`,r=[`<< /Type /Catalog /Pages 2 0 R >>`,`<< /Type /Pages /Kids [3 0 R] /Count 1 >>`,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>`,`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`,`<< /Length ${n.length} >>
stream
${n}
endstream`],i=`%PDF-1.4
`,a=[];r.forEach((e,t)=>{a.push(i.length),i+=`${t+1} 0 obj
${e}
endobj
`});let o=i.length;i+=`xref
0 ${r.length+1}
0000000000 65535 f 
`;for(let e of a)i+=`${String(e).padStart(10,`0`)} 00000 n 
`;return i+=`trailer
<< /Size ${r.length+1} /Root 1 0 R >>
startxref
${o}
%%EOF`}export{t as pdfMinimo,e as t};