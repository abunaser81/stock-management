export const money=n=>'BDT '+Number(n||0).toLocaleString('en-IN');
export const date=d=>d?new Date(d).toLocaleDateString('en-GB'):'-';
export function downloadCsv(name,rows){const csv=rows.map(r=>r.map(x=>'"'+String(x??'').replaceAll('"','""')+'"').join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=name;a.click();URL.revokeObjectURL(a.href)}
