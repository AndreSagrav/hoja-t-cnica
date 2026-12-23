import{D as Ta,e as Ma,i as La,a as Ba,g as pa,t as H,b as Aa}from"./index-81f33fa8.js";import{M as Q,r as ja,m as Ga,j as Oa,d as qa,g as va,f as ua,k as za,l as Ha,c as Sa,a as fa,b as n,n as Ia,o as Ua,p as Xa}from"./tax-data-a6ea1c30.js";async function oa(){return window.jspdf||(await ha("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js"),await ha("https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.4/jspdf.plugin.autotable.min.js")),window.jspdf}async function ea(){return window.XLSX||await ha("https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js"),window.XLSX}function ha(a){return new Promise((r,i)=>{if(document.querySelector(`script[src="${a}"]`)){r();return}const d=document.createElement("script");d.src=a,d.onload=r,d.onerror=()=>i(new Error("Failed to load: "+a)),document.head.appendChild(d)})}const T={navy:[13,50,112],navyDeep:[7,31,80],blue:[26,79,160],accent:[0,194,168],green:[27,94,32],red:[192,57,43],gold:[240,180,41],textDark:[15,23,42],textMid:[71,85,105],textSoft:[148,163,184],white:[255,255,255],bgLight:[244,246,251],border:[226,230,240]};async function ba(a,r,i,d){const{jsPDF:t}=await oa(),e=new t,u=Q[r.mes-1],w=`Reporte IVA — ${u} ${r.anio}`;ia(e,w);let I=58;e.setFontSize(11),e.setFont("helvetica","bold"),e.setTextColor(...T.navy),e.text("Resumen del Período",14,I),I+=8;const L=[["Total Ingresos (sin IVA)",c(a.totalVentasNeto)],["Débito Fiscal (IVA cobrado)",c(a.debitoFiscal)],["Total Gastos Deducibles (sin IVA)",c(a.totalComprasNeto)],["Crédito Fiscal (IVA pagado)",c(a.creditoFiscal)],["Saldo a favor anterior",c(a.saldoFavorAnterior)],["",""],["IVA A PAGAR",c(a.ivaPagar)],["Saldo a favor (si aplica)",c(a.saldoFavor)]];if(e.autoTable({startY:I,head:[["Concepto","Monto (₡)"]],body:L,theme:"grid",headStyles:{fillColor:T.navy,textColor:T.white,fontStyle:"bold",fontSize:10},styles:{fontSize:10,cellPadding:5,lineColor:T.border,lineWidth:.3},alternateRowStyles:{fillColor:[248,249,252]},columnStyles:{1:{halign:"right",fontStyle:"bold"}},didParseCell:g=>{g.row.index===6&&(g.cell.styles.fontStyle="bold",g.cell.styles.fillColor=[232,245,233])}}),I=e.lastAutoTable.finalY+12,Object.keys(a.ventasPorTarifa).length>0){e.setFont("helvetica","bold"),e.setTextColor(...T.navy),e.text("Desglose de Ventas por Tarifa IVA",14,I),I+=6;const g=Object.entries(a.ventasPorTarifa).map(([l,C])=>[`${l}%`,String(C.count),c(C.base),c(C.iva),c(C.total)]);e.autoTable({startY:I,head:[["Tarifa","Cant.","Base","IVA","Total"]],body:g,theme:"grid",headStyles:{fillColor:T.blue,textColor:T.white},styles:{fontSize:9},columnStyles:{2:{halign:"right"},3:{halign:"right"},4:{halign:"right"}}}),I=e.lastAutoTable.finalY+12}if(i.length>0&&I<240){e.setFont("helvetica","bold"),e.setTextColor(...T.navy),e.text("Detalle de Ingresos",14,I),I+=6;const g=i.map(l=>{var C;return[ta(l.fecha),((C=l.descripcion)==null?void 0:C.slice(0,30))||"",l.cliente||"",`${l.tarifa_iva}%`,c(l.monto_iva),c(l.monto_bruto)]});e.autoTable({startY:I,head:[["Fecha","Descripción","Cliente","IVA%","IVA","Total"]],body:g,theme:"striped",headStyles:{fillColor:T.green,textColor:T.white},styles:{fontSize:8},columnStyles:{4:{halign:"right"},5:{halign:"right"}}})}na(e),e.save(`IVA_${u}_${r.anio}.pdf`)}async function ma(a){const{jsPDF:r}=await oa(),i=new r,d=`Impuesto sobre la Renta — Año ${a.year}`;ia(i,d);let t=58;const e=[["Ingresos Brutos Anuales",c(a.ingresosBrutos)],[a.usarDeduccionUnica?"Deducción Única (25%)":"Gastos Deducibles",c(a.deduccionAplicada)],["Renta Neta Gravable",c(a.rentaNeta)],["",""],["Impuesto Bruto (por tramos)",c(a.impuestoBruto)],["(-) Crédito por cónyuge",c(a.creditoConyuge)],["(-) Crédito por hijos",c(a.creditoHijos)],["(-) Pagos parciales realizados",c(a.pagosParcialesRealizados)],["(-) Retenciones aplicadas",c(a.retencionesAplicadas)],["",""],["IMPUESTO NETO A PAGAR",c(a.impuestoNeto)],["Tasa efectiva",`${a.tasaEfectiva.toFixed(2)}%`]];if(i.autoTable({startY:t,head:[["Concepto","Monto (₡)"]],body:e,theme:"grid",headStyles:{fillColor:T.navy,textColor:T.white,fontStyle:"bold"},styles:{fontSize:10,cellPadding:4},columnStyles:{1:{halign:"right"}},didParseCell:u=>{u.row.index===10&&(u.cell.styles.fontStyle="bold",u.cell.styles.fillColor=[232,245,233])}}),t=i.lastAutoTable.finalY+12,a.desgloseTrmos.length>0){i.setFont("helvetica","bold"),i.setTextColor(...T.navy),i.text("Desglose por Tramos de Renta",14,t),t+=6;const u=a.desgloseTrmos.map(w=>[`${w.tasa}%`,c(w.desde),w.hasta===1/0?"En adelante":c(w.hasta),c(w.baseGravable),c(w.impuesto)]);i.autoTable({startY:t,head:[["Tasa","Desde","Hasta","Base Gravable","Impuesto"]],body:u,theme:"grid",headStyles:{fillColor:T.blue,textColor:T.white},styles:{fontSize:9},columnStyles:{1:{halign:"right"},2:{halign:"right"},3:{halign:"right"},4:{halign:"right"}}})}na(i,{anio:a.year}),i.save(`Renta_${a.year}.pdf`)}async function Ya(a){const{jsPDF:r}=await oa(),i=new r;ia(i,`Balance General — ${a.periodo}`);let d=55;const t=[["ACTIVO CORRIENTE","",""],["  Efectivo y equivalentes","",c(a.activos.corriente.efectivo)],["  Cuentas por cobrar","",c(a.activos.corriente.cuentasPorCobrar)],["  Créditos fiscales","",c(a.activos.corriente.creditosFiscales)],["  Total Activo Corriente","",c(a.activos.corriente.total)],["","",""],["ACTIVO NO CORRIENTE","",""],["  Activos fijos","",c(a.activos.noCorriente.activosFijos)],["  (-) Depreciación acumulada","",c(a.activos.noCorriente.depreciacionAcumulada)],["  Total Activo No Corriente","",c(a.activos.noCorriente.total)],["","",""],["TOTAL ACTIVOS","",c(a.activos.total)],["","",""],["PASIVOS","",""],["  Cuentas por pagar","",c(a.pasivos.corriente.cuentasPorPagar)],["  Total Pasivos","",c(a.pasivos.total)],["","",""],["PATRIMONIO","",""],["  Capital","",c(a.patrimonio.capital)],["  Utilidad neta del período","",c(a.patrimonio.utilidadNeta)],["","",""],["TOTAL PASIVO + PATRIMONIO","",c(a.pasivos.total+a.patrimonio.capital)]];i.autoTable({startY:d,head:[["Cuenta","","Monto (₡)"]],body:t,theme:"plain",headStyles:{fillColor:T.navy,textColor:T.white,fontStyle:"bold"},styles:{fontSize:10,cellPadding:3},columnStyles:{2:{halign:"right"}},didParseCell:e=>{const u=e.cell.raw||"";u===u.toUpperCase()&&u.length>2&&(e.cell.styles.fontStyle="bold"),u.includes("TOTAL")&&(e.cell.styles.fontStyle="bold",e.cell.styles.fillColor=T.bgLight)}}),na(i),i.save(`Balance_General_${a.periodo.replace(/\s/g,"_")}.pdf`)}async function Ja(a){const{jsPDF:r}=await oa(),i=new r;ia(i,`Estado de Resultados — ${a.periodo}`);let d=55;const t=[["INGRESOS","",""]];for(const[e,u]of Object.entries(a.ingresos.porCategoria))t.push(["  "+e,"",c(u)]);t.push(["  Total Ingresos Netos","",c(a.ingresos.totalNeto)]),t.push(["","",""]),t.push(["GASTOS OPERATIVOS","",""]);for(const[e,u]of Object.entries(a.gastos.porCategoria))t.push(["  "+e,"",c(u)]);t.push(["  Total Gastos","",c(a.gastos.totalNeto)]),t.push(["    De los cuales, deducibles:","",c(a.gastos.deducibles)]),t.push(["    De los cuales, no deducibles:","",c(a.gastos.noDeducibles)]),t.push(["","",""]),t.push(["UTILIDAD BRUTA","",c(a.utilidadBruta)]),t.push(["Margen bruto","",`${a.margenBruto.toFixed(1)}%`]),i.autoTable({startY:d,head:[["Concepto","","Monto (₡)"]],body:t,theme:"plain",headStyles:{fillColor:T.navy,textColor:T.white,fontStyle:"bold"},styles:{fontSize:10,cellPadding:3},columnStyles:{2:{halign:"right"}},didParseCell:e=>{const u=e.cell.raw||"";u===u.toUpperCase()&&u.length>2&&(e.cell.styles.fontStyle="bold")}}),na(i),i.save(`Estado_Resultados_${a.periodo.replace(/\s/g,"_")}.pdf`)}async function ga(a,r,i,d){const t=await ea(),e=t.utils.book_new(),u=Q[r.mes-1],w=[[`Reporte IVA — ${u} ${r.anio}`],[],["Concepto","Monto (₡)"],["Total Ingresos (sin IVA)",a.totalVentasNeto],["Débito Fiscal (IVA cobrado)",a.debitoFiscal],["Total Gastos Deducibles (sin IVA)",a.totalComprasNeto],["Crédito Fiscal (IVA pagado)",a.creditoFiscal],["Saldo a favor anterior",a.saldoFavorAnterior],[],["IVA A PAGAR",a.ivaPagar],["Saldo a favor",a.saldoFavor]],I=t.utils.aoa_to_sheet(w);if(t.utils.book_append_sheet(e,I,"Resumen"),i.length>0){const L=[["Fecha","Descripción","Cliente","Monto Neto","IVA%","IVA","Total"]];for(const l of i)L.push([ta(l.fecha),l.descripcion,l.cliente,Number(l.monto_neto),Number(l.tarifa_iva),Number(l.monto_iva),Number(l.monto_bruto)]);const g=t.utils.aoa_to_sheet(L);t.utils.book_append_sheet(e,g,"Ingresos")}if(d.length>0){const L=[["Fecha","Descripción","Proveedor","Monto Neto","IVA%","IVA","Total","Deducible"]];for(const l of d)L.push([ta(l.fecha),l.descripcion,l.proveedor,Number(l.monto_neto),Number(l.tarifa_iva),Number(l.monto_iva),Number(l.monto_bruto),l.deducible?"Sí":"No"]);const g=t.utils.aoa_to_sheet(L);t.utils.book_append_sheet(e,g,"Gastos")}t.writeFile(e,`IVA_${u}_${r.anio}.xlsx`)}async function xa(a){const r=await ea(),i=r.utils.book_new(),d=[[`Impuesto sobre la Renta — Año ${a.year}`],[],["Concepto","Monto (₡)"],["Ingresos Brutos Anuales",a.ingresosBrutos],[a.usarDeduccionUnica?"Deducción Única (25%)":"Gastos Deducibles",a.deduccionAplicada],["Renta Neta Gravable",a.rentaNeta],[],["Impuesto Bruto",a.impuestoBruto],["(-) Crédito por cónyuge",a.creditoConyuge],["(-) Crédito por hijos",a.creditoHijos],["(-) Pagos parciales",a.pagosParcialesRealizados],["(-) Retenciones",a.retencionesAplicadas],[],["IMPUESTO NETO A PAGAR",a.impuestoNeto],["Tasa efectiva",`${a.tasaEfectiva.toFixed(2)}%`]],t=r.utils.aoa_to_sheet(d);if(r.utils.book_append_sheet(i,t,"Renta"),a.desgloseTrmos.length>0){const e=[["Tasa","Desde","Hasta","Base Gravable","Impuesto"]];for(const w of a.desgloseTrmos)e.push([`${w.tasa}%`,w.desde,w.hasta===1/0?"En adelante":w.hasta,w.baseGravable,w.impuesto]);const u=r.utils.aoa_to_sheet(e);r.utils.book_append_sheet(i,u,"Tramos")}r.writeFile(i,`Renta_${a.year}.xlsx`)}async function Wa(a){const r=await ea(),i=r.utils.book_new(),d=[[`Balance General — ${a.periodo}`],[],["ACTIVOS",""],["Activo Corriente",""],["  Efectivo y equivalentes",a.activos.corriente.efectivo],["  Cuentas por cobrar",a.activos.corriente.cuentasPorCobrar],["  Créditos fiscales",a.activos.corriente.creditosFiscales],["  Total Activo Corriente",a.activos.corriente.total],[],["Activo No Corriente",""],["  Activos fijos",a.activos.noCorriente.activosFijos],["  (-) Depreciación",a.activos.noCorriente.depreciacionAcumulada],["  Total Activo No Corriente",a.activos.noCorriente.total],[],["TOTAL ACTIVOS",a.activos.total],[],["PASIVOS",""],["  Cuentas por pagar",a.pasivos.corriente.cuentasPorPagar],["  Total Pasivos",a.pasivos.total],[],["PATRIMONIO",""],["  Capital",a.patrimonio.capital],["  Utilidad neta",a.patrimonio.utilidadNeta],[],["TOTAL PASIVO + PATRIMONIO",a.pasivos.total+a.patrimonio.capital]],t=r.utils.aoa_to_sheet(d);r.utils.book_append_sheet(i,t,"Balance"),r.writeFile(i,`Balance_General_${a.periodo.replace(/\s/g,"_")}.xlsx`)}async function Ka(a){const r=await ea(),i=r.utils.book_new(),d=[[`Estado de Resultados — ${a.periodo}`],[],["INGRESOS",""]];for(const[e,u]of Object.entries(a.ingresos.porCategoria))d.push(["  "+e,u]);d.push(["Total Ingresos Netos",a.ingresos.totalNeto]),d.push([]),d.push(["GASTOS",""]);for(const[e,u]of Object.entries(a.gastos.porCategoria))d.push(["  "+e,u]);d.push(["Total Gastos",a.gastos.totalNeto]),d.push(["  Deducibles",a.gastos.deducibles]),d.push(["  No deducibles",a.gastos.noDeducibles]),d.push([]),d.push(["UTILIDAD BRUTA",a.utilidadBruta]),d.push(["Margen bruto",`${a.margenBruto.toFixed(1)}%`]);const t=r.utils.aoa_to_sheet(d);r.utils.book_append_sheet(i,t,"Resultados"),r.writeFile(i,`Estado_Resultados_${a.periodo.replace(/\s/g,"_")}.xlsx`)}async function Qa(a,r,i){const d=await ea(),t=d.utils.book_new(),e=[...a.map(g=>({...g,tipo:"Ingreso"})),...r.map(g=>({...g,tipo:"Gasto"}))].sort((g,l)=>new Date(g.fecha)-new Date(l.fecha)),u=[[`Libro de Ingresos y Egresos — ${i}`],[],["Fecha","Tipo","Descripción","Detalle","Monto Neto","IVA","Total","Deducible"]];let w=0,I=0;for(const g of e){const l=Number(g.monto_bruto||0);u.push([ta(g.fecha),g.tipo,g.descripcion,g.cliente||g.proveedor||"",Number(g.monto_neto||0),Number(g.monto_iva||0),l,g.tipo==="Gasto"?g.deducible!==!1?"Sí":"No":"N/A"]),g.tipo==="Ingreso"?w+=l:I+=l}u.push([]),u.push(["","","","Total Ingresos:",w,"","",""]),u.push(["","","","Total Gastos:",I,"","",""]),u.push(["","","","Utilidad:",w-I,"","",""]);const L=d.utils.aoa_to_sheet(u);d.utils.book_append_sheet(t,L,"Libro"),d.writeFile(t,`Libro_Ingresos_Egresos_${i.replace(/\s/g,"_")}.xlsx`)}function ia(a,r){a.setFillColor(7,31,80),a.rect(0,0,210,42,"F"),a.setFillColor(13,50,112),a.rect(105,0,105,42,"F"),a.setFillColor(...T.accent),a.rect(0,42,210,2.5,"F"),a.setFillColor(...T.accent),a.rect(14,10,3,18,"F"),a.setFont("helvetica","bold"),a.setFontSize(18),a.setTextColor(...T.white),a.text(r,22,20);let i=Ta.nombreComercial||"TakTica",d=Ta.cedulaJuridica||"";try{const t=JSON.parse(localStorage.getItem("innovio_branding_v1")||"null");t!=null&&t.nombreComercial&&(i=String(t.nombreComercial).trim()),t!=null&&t.cedulaJuridica&&(d=String(t.cedulaJuridica).trim())}catch{}a.setFontSize(9),a.setFont("helvetica","normal"),a.setTextColor(200,210,230),a.text(`${i} — Sistema de Gestión Tributaria`,22,28),a.setFontSize(8),a.text(`Cédula: ${d}  |  Generado: ${new Date().toLocaleDateString("es-CR",{day:"2-digit",month:"long",year:"numeric"})}`,22,35),a.setFontSize(10),a.setFont("helvetica","bold"),a.setTextColor(255,255,255),a.text(i,196,15,{align:"right"}),a.setFontSize(7),a.setFont("helvetica","normal"),a.setTextColor(200,210,230),a.text("v2.0",196,20,{align:"right"})}function na(a,r){const i=a.internal.getNumberOfPages();for(let d=1;d<=i;d++){a.setPage(d),a.setDrawColor(...T.border),a.setLineWidth(.3),a.line(14,285,196,285),a.setFontSize(7),a.setTextColor(...T.textSoft),a.text("Este documento es informativo y no sustituye la declaración oficial ante Hacienda (TRIBU-CR)",14,289);let t="TakTica";try{const e=JSON.parse(localStorage.getItem("innovio_branding_v1")||"null");e!=null&&e.nombreComercial&&(t=String(e.nombreComercial).trim())}catch{}a.setFontSize(7),a.setTextColor(...T.textMid),a.text(`Generado por ${t}`,105,293,{align:"center"}),a.setFontSize(8),a.setFont("helvetica","bold"),a.setTextColor(...T.navy),a.text(`${d} / ${i}`,196,289,{align:"right"}),a.setFillColor(...T.accent),a.rect(0,295,210,1.5,"F")}}function c(a){return"₡"+Number(a||0).toLocaleString("es-CR",{minimumFractionDigits:2,maximumFractionDigits:2})}function ta(a){return a?new Date(a).toLocaleDateString("es-CR"):""}const J='<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>',Da='<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/></svg>',Z='<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',aa='<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>';function Za(a){const r=Number(a||0).toFixed(2),[i,d]=r.split(".");return`${i.replace(/\B(?=(\d{3})+(?!\d))/g,".")},${d}`}function f(a){return"₡"+Za(a)}function sa(a){a.querySelectorAll("[data-copy-val]").forEach(r=>{r.addEventListener("click",()=>{Xa(r.dataset.copyVal,r.dataset.copyLabel||"Monto")})})}async function oe(){const a=Ma("/impuestos/declaraciones");a.setTitle("Declaraciones y Reportes"),a.setActions("");const r=a.content(),i=La(),d=Ba("fiscalModule");if(!i||!d){ja(r,{isCR:i,isPro:d});return}const{mes:t,anio:e}=Ga(),u=window.location.hash,w=Oa();let I=w.tab||"iva",L="calc",g="calc",l=w.mes||(t===9&&e===2026?8:t),C=w.anio||e,B=w.tab==="renta"&&w.anio?w.anio:e-1,W=!1;function ya(){if(window.location.hash!==u)return;r.innerHTML=`
      <div class="fx-page">
        ${qa("declaraciones")}

        <!-- Pestañas Principales de Declaraciones -->
        <div class="fx-decl-tabs" role="tablist" aria-label="Tipo de declaración">
          <button type="button" role="tab" class="fx-decl-tab ${I==="iva"?"active":""}" data-tab="iva">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11m16-11v11M8 14v3m4-3v3m4-3v3"/></svg>
            <span>IVA Mensual</span>
            <span class="fx-decl-tab-code">D-150</span>
          </button>
          <button type="button" role="tab" class="fx-decl-tab ${I==="renta"?"active":""}" data-tab="renta">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            <span>Renta Anual</span>
            <span class="fx-decl-tab-code">D-101</span>
          </button>
          <button type="button" role="tab" class="fx-decl-tab ${I==="reportes"?"active":""}" data-tab="reportes">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            <span>Reportes</span>
            <span class="fx-decl-tab-code">PDF · XLS</span>
          </button>
        </div>

        <div id="tab-content" style="display:flex;flex-direction:column;gap:14px;"></div>
      </div>
    `,r.querySelectorAll(".fx-decl-tab").forEach(v=>{v.addEventListener("click",()=>{I=v.dataset.tab,ya()})});const p=r.querySelector("#tab-content");I==="iva"?la(p):I==="renta"?ra(p):Na(p)}async function la(p){var N,P,_;const v=localStorage.getItem(pa(`saldo_anterior_${C}_${l}`)),x=v!==null?Number(v):await va(C,l);p.innerHTML=`
      <div class="fx-ctrl-bar">
        <div class="fx-ctrl-group">
          <select id="iva-mes" class="fx-select" aria-label="Mes IVA">
            ${Q.map((y,k)=>`<option value="${k+1}" ${k+1===l?"selected":""}>${y}</option>`).join("")}
          </select>
          <select id="iva-anio" class="fx-select" aria-label="Año IVA">
            ${[e-4,e-3,e-2,e-1,e,e+1].map(y=>`<option value="${y}" ${y===C?"selected":""}>${y}</option>`).join("")}
          </select>
          <div class="fx-saldo-chip" title="Saldo a favor disponible en Cuenta Tributaria (Tribu-CR)">
            <span class="fx-saldo-chip-lbl">Saldo ant. ₡</span>
            <span class="fx-saldo-chip-tag">Tribu-CR</span>
            <input type="number" id="iva-saldo-favor-previo" value="${x}" min="0" step="1" placeholder="0" aria-label="Saldo a favor previo">
          </div>
        </div>

        <div class="fx-view-switch" role="group" aria-label="Modo de visualización IVA">
          <button type="button" class="fx-view-switch-btn ${L==="calc"?"active":""}" data-iva-mode="calc">
            Resumen Guiado
          </button>
          <button type="button" class="fx-view-switch-btn ${L==="replica"?"active":""}" data-iva-mode="replica">
            Formulario D-150
          </button>
        </div>
      </div>

      <div id="iva-result" style="display:flex;flex-direction:column;gap:14px;"></div>
    `;async function A(){var D,F,V,Y;const y=p.querySelector("#iva-mes"),k=p.querySelector("#iva-anio"),E=p.querySelector("#iva-saldo-favor-previo");l=Number((y==null?void 0:y.value)||l),C=Number((k==null?void 0:k.value)||C);const S=p.querySelector("#iva-result");if(S){S.innerHTML='<div style="text-align:center;padding:36px;"><div class="boot-spinner" style="width:28px;height:28px;border-width:3px;display:inline-block;"></div></div>';try{const j=await ua(C,l,!1);if(window.location.hash!==u)return;const o=j.ingresosMes||[],R=j.gastosMes||[];let G=0;E&&E.value!==""?G=Math.max(0,Number(E.value)||0):(G=await va(C,l),E&&(E.value=G));const s=Sa(o,R,G),M=Q[l-1],K=Q[l%12],m=l===12?C+1:C,q=Math.max(0,s.debitoFiscal-s.creditoFiscal),z=Math.min(G,q);if(L==="replica"){Fa(S,s,{mes:l,anio:C,mesNombre:M,nextMes:K,nextAnio:m,saldoAnterior:G,ingresos:o,gastos:R});return}const U=s.ivaPagar>0;S.innerHTML=`
          <!-- Veredicto Principal -->
          <section class="fx-verdict ${U?"is-pay":"is-ok"}">
            <div class="fx-verdict-top">
              <div>
                <div class="fx-verdict-eyebrow">
                  <span class="fx-status-chip ${U?"err":"ok"}">
                    ${U?"Pago requerido en banco":"100% Compensado · ₡0 a pagar"}
                  </span>
                  <span class="fx-status-chip info">${M} ${C} · Vence 15 ${K.substring(0,3)}</span>
                </div>
                <div class="fx-verdict-amount">${n(s.ivaPagar)}</div>
                <div class="fx-verdict-caption">
                  ${U?`Total neto a transferir en banco tras descontar tu crédito fiscal (${s.cantidadIngresos} ventas · ${s.cantidadGastos} compras).`:`No debés transferir dinero al banco. Te queda un saldo a favor de <strong>${n(s.saldoFavor)}</strong> en Cuenta Tributaria.`}
                </div>
              </div>

              <div class="fx-verdict-actions">
                <button type="button" class="fx-btn fx-btn-primary" id="btn-save-iva">${Da} Guardar</button>
                <button type="button" class="fx-btn fx-btn-outline" id="btn-pdf-iva">${Z} PDF</button>
                <button type="button" class="fx-btn fx-btn-outline" id="btn-excel-iva">${aa} Excel</button>
              </div>
            </div>

            <div class="fx-verdict-pillars">
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">IVA Cobrado (Débito)</div>
                <div class="fx-pillar-val ok">${n(s.debitoFiscal)}</div>
              </div>
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">IVA Compras (Crédito)</div>
                <div class="fx-pillar-val err">${n(s.creditoFiscal)}</div>
              </div>
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">Saldo Remanente</div>
                <div class="fx-pillar-val teal">${n(s.saldoFavor)}</div>
              </div>
            </div>
          </section>

          <!-- Desglose Paso a Paso + Guía TRIBU-CR -->
          <section class="fx-ledger-grid">
            <div class="fx-step-list">
              <!-- Paso 1: Ventas -->
              <div class="fx-step-card s-income">
                <div class="fx-step-head">
                  <div class="fx-step-head-left">
                    <span class="fx-step-num">1</span>
                    <span class="fx-step-title">Ventas del período (${s.cantidadIngresos} comprobantes)</span>
                  </div>
                  <span class="fx-step-badge">+ ${n(s.debitoFiscal)}</span>
                </div>
                <div class="fx-step-body">
                  <div class="fx-line">
                    <span class="fx-line-lbl">Ventas netas gravadas (base sin IVA)</span>
                    <span class="fx-line-val">${n(s.totalVentasNeto)}</span>
                  </div>
                  <div class="fx-line">
                    <span class="fx-line-lbl">IVA cobrado a clientes (Débito fiscal)</span>
                    <span class="fx-line-val">${n(s.debitoFiscal)}</span>
                  </div>
                </div>
              </div>

              <!-- Paso 2: Compras -->
              <div class="fx-step-card s-expense">
                <div class="fx-step-head">
                  <div class="fx-step-head-left">
                    <span class="fx-step-num">2</span>
                    <span class="fx-step-title">Compras y créditos (${s.cantidadGastos} comprobantes)</span>
                  </div>
                  <span class="fx-step-badge">− ${n(s.creditoFiscal)}</span>
                </div>
                <div class="fx-step-body">
                  <div class="fx-line">
                    <span class="fx-line-lbl">Compras netas registradas (sin IVA)</span>
                    <span class="fx-line-val">${n(s.totalComprasNeto)}</span>
                  </div>
                  <div class="fx-line">
                    <span class="fx-line-lbl">IVA acreditable en compras deducibles</span>
                    <span class="fx-line-val">${n(s.creditoFiscal)}</span>
                  </div>
                  ${s.factorProporcionalidad<1?`
                    <div class="fx-line">
                      <span class="fx-line-lbl">Factor de proporcionalidad aplicado</span>
                      <span class="fx-line-val">${(s.factorProporcionalidad*100).toFixed(2)}%</span>
                    </div>
                  `:""}
                  ${s.totalGastosNoDeducibles>0?`
                    <div class="fx-line">
                      <span class="fx-line-lbl">Gastos no deducibles (sin crédito fiscal)</span>
                      <span class="fx-line-val">${n(s.totalGastosNoDeducibles)}</span>
                    </div>
                  `:""}
                </div>
              </div>

              <!-- Paso 3: Liquidación -->
              <div class="fx-step-card s-final">
                <div class="fx-step-head">
                  <div class="fx-step-head-left">
                    <span class="fx-step-num">3</span>
                    <span class="fx-step-title">Liquidación y Cuenta Tributaria</span>
                  </div>
                  <span class="fx-step-badge">${n(s.ivaPagar)}</span>
                </div>
                <div class="fx-step-body">
                  <div class="fx-line">
                    <span class="fx-line-lbl">Impuesto determinado del mes (Casilla 59)</span>
                    <span class="fx-line-val">${n(q)}</span>
                  </div>
                  ${G>0?`
                    <div class="fx-line accent">
                      <span class="fx-line-lbl">Saldo a favor disponible en Tribu-CR</span>
                      <span class="fx-line-val">+ ${n(G)}</span>
                    </div>
                    <div class="fx-line">
                      <span class="fx-line-lbl">Compensación automática aplicada</span>
                      <span class="fx-line-val">− ${n(z)}</span>
                    </div>
                  `:""}
                  <div class="fx-line total ${U?"err":"ok"}">
                    <span class="fx-line-lbl">${U?"Total neto a pagar en banco":"Total a pagar en banco"}</span>
                    <span class="fx-line-val">${n(s.ivaPagar)}</span>
                  </div>
                  ${s.saldoFavor>0?`
                    <div class="fx-line accent">
                      <span class="fx-line-lbl">Nuevo saldo a favor remanente</span>
                      <span class="fx-line-val">${n(s.saldoFavor)}</span>
                    </div>
                  `:""}
                </div>
              </div>

              <!-- Desglose por tarifa -->
              ${Object.keys(s.ventasPorTarifa).length>0||Object.keys(s.comprasPorTarifa).length>0?`
                <div class="fx-card">
                  <div class="fx-card-head">
                    <h4 class="fx-card-title">Desglose por Tarifa IVA</h4>
                  </div>
                  <div class="fx-card-body" style="padding:12px;">
                    <div class="tax-table-wrap">
                      <table class="tax-table">
                        <thead>
                          <tr>
                            <th>Tarifa</th>
                            <th>Tipo</th>
                            <th class="col-money">Base</th>
                            <th class="col-money">IVA</th>
                            <th class="col-money">Total</th>
                            <th>Cant.</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${Object.entries(s.ventasPorTarifa).map(([X,O])=>`
                            <tr>
                              <td><strong>${X}%</strong></td>
                              <td><span class="tax-badge tax-badge-deducible">Ventas</span></td>
                              <td class="col-money">${n(O.base)}</td>
                              <td class="col-money">${n(O.iva)}</td>
                              <td class="col-money">${n(O.total)}</td>
                              <td>${O.count}</td>
                            </tr>
                          `).join("")}
                          ${Object.entries(s.comprasPorTarifa).map(([X,O])=>`
                            <tr>
                              <td><strong>${X}%</strong></td>
                              <td><span class="tax-badge tax-badge-correo">Compras</span></td>
                              <td class="col-money">${n(O.base)}</td>
                              <td class="col-money">${n(O.iva)}</td>
                              <td class="col-money">${n(O.total)}</td>
                              <td>${O.count}</td>
                            </tr>
                          `).join("")}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              `:""}
            </div>

            <!-- Columna derecha: Guía rápida TRIBU-CR con copiado 1-clic -->
            <aside class="fx-guide-box">
              <div class="fx-guide-head">
                <span class="fx-guide-icon">
                  <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </span>
                <h4>Guía rápida para TRIBU-CR (D-150)</h4>
              </div>
              <p class="fx-guide-text">
                Presentá estos valores en el formulario <strong>D-150</strong> antes del <strong>15 de ${K} ${m}</strong>. Tocá cualquier botón para copiar el monto exacto sin símbolos.
              </p>

              <div class="fx-copy-list">
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Ventas netas gravadas</div>
                    <div class="fx-copy-row-val">${n(s.totalVentasNeto)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${s.totalVentasNeto}" data-copy-label="Ventas netas">${J} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Débito fiscal (IVA cobrado)</div>
                    <div class="fx-copy-row-val">${n(s.debitoFiscal)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${s.debitoFiscal}" data-copy-label="Débito fiscal">${J} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Crédito fiscal del período</div>
                    <div class="fx-copy-row-val">${n(s.creditoFiscal)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${s.creditoFiscal}" data-copy-label="Crédito fiscal">${J} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Impuesto determinado (Casilla 59)</div>
                    <div class="fx-copy-row-val">${n(q)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${q}" data-copy-label="Casilla 59">${J} Copiar</button>
                </div>
              </div>

              <button type="button" class="fx-btn fx-btn-outline" id="btn-open-d150-replica" style="width:100%;">
                Abrir vista casilla por casilla (D-150) →
              </button>
            </aside>
          </section>
        `,sa(S),(D=S.querySelector("#btn-open-d150-replica"))==null||D.addEventListener("click",()=>{L="replica",la(p)}),(F=S.querySelector("#btn-save-iva"))==null||F.addEventListener("click",async()=>{try{const X=await Aa();await X.from("tax_iva_declarations").upsert({periodo_mes:l,periodo_anio:C,total_ingresos:s.totalVentasNeto+s.debitoFiscal,debito_fiscal:s.debitoFiscal,total_gastos:s.totalComprasNeto+s.creditoFiscal,credito_fiscal:s.creditoFiscal,iva_a_pagar:s.ivaPagar,saldo_favor:s.saldoFavor,desglose:{ventasPorTarifa:s.ventasPorTarifa,comprasPorTarifa:s.comprasPorTarifa},estado:"guardado"},{onConflict:"periodo_mes,periodo_anio"}),s.saldoFavor>0&&await X.from("tax_fiscal_credits").insert({tipo:"iva_saldo_favor",periodo_origen:`${M} ${C}`,monto:s.saldoFavor,monto_disponible:s.saldoFavor,estado:"disponible"}),H("Declaración IVA guardada correctamente","success")}catch(X){H("Error al guardar: "+X.message,"error")}}),(V=S.querySelector("#btn-pdf-iva"))==null||V.addEventListener("click",()=>{ba(s,{mes:l,anio:C},o,R),H("PDF de IVA generado","success")}),(Y=S.querySelector("#btn-excel-iva"))==null||Y.addEventListener("click",()=>{ga(s,{mes:l,anio:C},o,R),H("Excel de IVA generado","success")})}catch(j){S.innerHTML=`<div class="tax-empty"><h3>Error al calcular</h3><p>${j.message}</p></div>`}}}p.querySelectorAll("[data-iva-mode]").forEach(y=>{y.addEventListener("click",()=>{L=y.dataset.ivaMode,la(p)})});const b=async()=>{var S,D;l=Number(((S=p.querySelector("#iva-mes"))==null?void 0:S.value)||l),C=Number(((D=p.querySelector("#iva-anio"))==null?void 0:D.value)||C);const y=localStorage.getItem(pa(`saldo_anterior_${C}_${l}`)),k=y!==null?Number(y):await va(C,l),E=p.querySelector("#iva-saldo-favor-previo");E&&(E.value=k),A()};(N=p.querySelector("#iva-mes"))==null||N.addEventListener("change",b),(P=p.querySelector("#iva-anio"))==null||P.addEventListener("change",b),(_=p.querySelector("#iva-saldo-favor-previo"))==null||_.addEventListener("change",y=>{const k=Math.max(0,Number(y.target.value)||0);localStorage.setItem(pa(`saldo_anterior_${C}_${l}`),String(k)),A()}),A()}function Fa(p,v,x){var $a,wa,Ca;const{mes:A,anio:b,mesNombre:N,nextMes:P,nextAnio:_,saldoAnterior:y=0,ingresos:k=[],gastos:E=[]}=x,S=Ia(),D=v.ventasPorTarifa||{},F=v.comprasPorTarifa||{},V=v.totalVentasNeto+v.debitoFiscal,Y=v.totalVentasNeto,j=v.debitoFiscal,o=Object.values(F).reduce((h,$)=>h+($.total||0),0),R=Object.values(F).reduce((h,$)=>h+($.iva||0),0),G=Object.entries(F).filter(([h])=>Number(h)>0).reduce((h,[,$])=>h+($.total||0),0),s=(($a=F[0]||F[0])==null?void 0:$a.total)||0,M=v.creditoFiscal||0,K=Math.max(0,R-M),m=Math.max(0,j-M),q=Math.min(y,m),z=v.ivaPagar||0,U=v.saldoFavor||0;function X(h){return h===0?"0%":h===.5?"0,5%":h===4.1?"4% (Servicios aéreos internacionales)":`${h}%`}const O=(h,$)=>`
      <div class="d150-input" data-copy-val="${Number(h||0)}" data-copy-label="${$}" title="Clic para copiar valor numérico">
        <span>${f(h)}</span>
        ${J}
      </div>
    `,_a=Object.keys(D).map(Number).filter(h=>{var $;return((($=D[h])==null?void 0:$.total)||0)>0}).sort((h,$)=>$-h).map(h=>{const $=X(h),da=D[h].total,ca=D[h].iva;return`
        <div class="d150-accordion open">
          <div class="d150-accordion-head" onclick="this.parentElement.classList.toggle('open')">
            <span>Tarifa ${$}</span>
            <svg class="d150-chevron" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg>
          </div>
          <div class="d150-accordion-body">
            <div class="d150-field"><label>Total ventas a ${$}</label>${O(da,`Ventas ${$}`)}</div>
            ${h>0?`<div class="d150-field"><label>Monto del impuesto a ${$}</label>${O(ca,`IVA Ventas ${$}`)}</div>`:""}
          </div>
        </div>
      `}).join(""),Pa=Object.keys(F).map(Number).filter(h=>{var $;return((($=F[h])==null?void 0:$.total)||0)>0}).sort((h,$)=>$-h).map(h=>{const $=X(h),da=F[h].total,ca=F[h].iva;return`
        <div class="d150-accordion open">
          <div class="d150-accordion-head" onclick="this.parentElement.classList.toggle('open')">
            <span>Compras a ${$}</span>
            <svg class="d150-chevron" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg>
          </div>
          <div class="d150-accordion-body">
            <div class="d150-field"><label>Total importe compras a ${$}</label>${O(da,`Compras ${$}`)}</div>
            ${h>0?`<div class="d150-field"><label>Impuesto soportado a ${$}</label>${O(ca,`IVA Compras ${$}`)}</div>`:""}
          </div>
        </div>
      `}).join(""),Va=s>0?`
      <div class="d150-accordion open">
        <div class="d150-accordion-head" onclick="this.parentElement.classList.toggle('open')">
          <span>Compras sin IVA soportado o no acreditable</span>
          <svg class="d150-chevron" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg>
        </div>
        <div class="d150-accordion-body">
          <div class="d150-field"><label>Total importe compras sin IVA soportado</label>${O(s,"Compras sin IVA")}</div>
        </div>
      </div>`:"",Ra=z>0?"err":"ok",Ea=z>0?`El formulario D-150 determina <strong>${f(m)}</strong> en el período corriente. Tras aplicar tu saldo previo de <strong>${f(y)}</strong>, debés cancelar <strong>${f(z)}</strong> en banco antes del <strong>15 de ${P} ${_}</strong>.`:`El formulario D-150 determina <strong>${f(m)}</strong> en el período corriente. Con tu saldo a favor de <strong>${f(y)}</strong> en Cuenta Tributaria, Hacienda compensa el monto automáticamente: <strong>₡0,00 a pagar en banco</strong> y te queda un remanente de <strong>${f(U)}</strong>.`;p.innerHTML=`
      <div class="d150-tribu">
        <div class="d150-banner">
          <div>
            <div class="d150-breadcrumb"><a href="#/impuestos">Panel Fiscal</a> / <strong>Formulario 150 — Impuesto al Valor Agregado</strong></div>
            <h3 class="d150-title">Réplica D-150 · ${N} ${b}</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="fx-btn fx-btn-outline fx-btn-sm" id="btn-rep-pdf-iva">${Z} PDF</button>
            <button type="button" class="fx-btn fx-btn-outline fx-btn-sm" id="btn-rep-xls-iva">${aa} Excel</button>
          </div>
        </div>

        <div class="d150-layout">
          <div class="d150-main">
            <div class="d150-card">
              <h3>1. Ventas generales (tocá cualquier casilla para copiar)</h3>
              ${_a||'<p class="d150-nota">Sin ventas registradas en este período.</p>'}
              <div class="dotted"></div>
              <div class="d150-row total"><span>Total ventas generales</span><span class="value">${f(V)}</span></div>
              <div class="d150-row total"><span>Total ventas generales gravadas</span><span class="value">${f(Y)}</span></div>
              <div class="d150-row total"><span>Monto del impuesto ventas generales</span><span class="value">${f(j)}</span></div>
            </div>

            <div class="d150-card">
              <h3>2. Compras totales</h3>
              ${Pa||'<p class="d150-nota">Sin compras registradas en este período.</p>'}
              ${Va}
              <div class="dotted"></div>
              <div class="d150-row total"><span>Total importe compras</span><span class="value">${f(o)}</span></div>
              ${s>0?`<div class="d150-row"><span>Compras sin IVA soportado o no acreditable</span><span class="value">${f(s)}</span></div>`:""}
              ${G>0?`<div class="d150-row"><span>Compras con IVA soportado</span><span class="value">${f(G)}</span></div>`:""}
              <div class="d150-row"><span>Total impuesto soportado</span><span class="value">${f(R)}</span></div>
              <div class="d150-row total"><span>Total crédito fiscal del período</span><span class="value">${f(M)}</span></div>
              <div class="d150-row total"><span>Total importe de gasto para utilidades</span><span class="value">${f(K)}</span></div>
            </div>

            <div class="d150-card">
              <h3>3. Cálculo del impuesto y Cuenta Tributaria</h3>
              <div class="d150-row"><span>Débito fiscal (ventas del período)</span><span class="value">${f(j)}</span></div>
              <div class="d150-row"><span>Crédito fiscal (compras del período)</span><span class="value">${f(M)}</span></div>
              <div class="dotted"></div>
              <div class="d150-row total"><span>Impuesto determinado del período (Casilla 59)</span><span class="value">${f(m)}</span></div>
              ${y>0?`
                <div class="d150-row" style="color:var(--accent-dark);font-weight:600;"><span>Créditos disponibles Cuenta Tributaria</span><span class="value">+ ${f(y)}</span></div>
                <div class="d150-row" style="color:var(--status-ok-fg);"><span>Compensación automática aplicada</span><span class="value">− ${f(q)}</span></div>
              `:""}
              <div class="dotted"></div>
              <div class="d150-row total" style="color:${z>0?"var(--status-err-fg)":"var(--status-ok-fg)"};font-size:15px;">
                <span>${z>0?"Total neto a pagar en banco":"Monto a pagar en banco (100% Compensado)"}</span>
                <span class="value">${f(z)}</span>
              </div>
              ${U>0?`
                <div class="d150-row total" style="color:var(--accent-dark);">
                  <span>Nuevo saldo a favor remanente</span>
                  <span class="value">${f(U)}</span>
                </div>
              `:""}
            </div>

            <div class="fx-advisor ${Ra==="ok"?"saving":""}">
              <div>
                <div class="fx-advisor-title">Liquidación en TRIBU-CR (D-150)</div>
                <div class="fx-advisor-desc">${Ea}</div>
              </div>
            </div>
          </div>

          <aside class="d150-resumen">
            <h4>Resumen Contribuyente</h4>
            <div class="d150-resumen-row"><span>Identificación</span><span>${S.cedula}</span></div>
            <div class="d150-resumen-row"><span>Nombre</span><span style="font-family:var(--font);">${S.nombre}</span></div>
            <div class="d150-resumen-divider"></div>
            <div class="d150-resumen-row"><span>Período</span><span>${String(A).padStart(2,"0")}/${b}</span></div>
            <div class="d150-resumen-row"><span>Formulario</span><span>D-150 IVA</span></div>
            <div class="d150-resumen-row"><span>Vigencia</span><span>01/${String(A).padStart(2,"0")} – ${new Date(b,A,0).getDate()}/${String(A).padStart(2,"0")}</span></div>
            <div class="d150-resumen-divider"></div>
            <div class="d150-resumen-row d150-resumen-total"><span>Débito fiscal</span><span>${f(j)}</span></div>
            <div class="d150-resumen-row d150-resumen-total"><span>Crédito fiscal</span><span>${f(M)}</span></div>
            <div class="d150-resumen-row"><span>Impuesto período</span><span>${f(m)}</span></div>
            ${y>0?`<div class="d150-resumen-row"><span>Saldo Tribu-CR</span><span>+ ${f(y)}</span></div>`:""}
            <div class="d150-resumen-divider"></div>
            <div class="d150-resumen-row d150-resumen-total" style="color:${z>0?"var(--status-err-fg)":"var(--status-ok-fg)"}">
              <span>${z>0?"A pagar":"Remanente"}</span>
              <span>${f(z>0?z:U)}</span>
            </div>
            <div style="margin-top:10px;">
              <span class="fx-status-chip ${z>0?"err":"ok"}" style="width:100%;justify-content:center;">
                ${z>0?"Pendiente de pago":"Compensado (₡0 a pagar)"}
              </span>
            </div>
          </aside>
        </div>
      </div>
    `,sa(p),(wa=p.querySelector("#btn-rep-pdf-iva"))==null||wa.addEventListener("click",()=>{ba(v,{mes:A,anio:b},k),H("PDF de IVA generado","success")}),(Ca=p.querySelector("#btn-rep-xls-iva"))==null||Ca.addEventListener("click",()=>{ga(v,{mes:A,anio:b},k,E),H("Excel de IVA generado","success")})}async function ra(p){var x,A;p.innerHTML=`
      <div class="fx-ctrl-bar">
        <div class="fx-ctrl-group">
          <select id="renta-anio" class="fx-select" aria-label="Año fiscal Renta">
            ${[e-4,e-3,e-2,e-1,e].map(b=>`<option value="${b}" ${b===B?"selected":""}>Año fiscal ${b}</option>`).join("")}
          </select>
          <label class="tax-toggle" title="Permite deducir automáticamente el 25% de los ingresos brutos sin respaldar gastos">
            <input type="checkbox" id="renta-deduccion-unica" ${W?"checked":""}>
            <div class="tax-toggle-track"></div>
            <span class="tax-toggle-label">Deducción única 25%</span>
          </label>
        </div>

        <div class="fx-view-switch" role="group" aria-label="Modo de visualización Renta">
          <button type="button" class="fx-view-switch-btn ${g==="calc"?"active":""}" data-renta-mode="calc">
            Resumen Guiado
          </button>
          <button type="button" class="fx-view-switch-btn ${g==="replica"?"active":""}" data-renta-mode="replica">
            Formulario D-101
          </button>
        </div>
      </div>

      <div id="renta-result" style="display:flex;flex-direction:column;gap:14px;"></div>
    `;async function v(){var N,P,_,y,k,E,S;B=Number(((N=p.querySelector("#renta-anio"))==null?void 0:N.value)||B),W=!!((P=p.querySelector("#renta-deduccion-unica"))!=null&&P.checked);const b=p.querySelector("#renta-result");if(b){b.innerHTML='<div style="text-align:center;padding:36px;"><div class="boot-spinner" style="width:28px;height:28px;border-width:3px;display:inline-block;"></div></div>';try{const D=await ua(B,t,!1);if(window.location.hash!==u)return;const F=D.ingresosAnio||[],V=D.gastosAnio||[],Y=F.reduce((m,q)=>m+(Number(q.monto_bruto||0)-Number(q.monto_iva||0)),0),j=V.filter(m=>m.deducible!==!1).reduce((m,q)=>m+(Number(q.monto_bruto||0)-Number(q.monto_iva||0)),0),o=fa({year:B,ingresosBrutos:Y,gastosDeducibles:j,usarDeduccionUnica:W,hijos:0,tieneConyuge:!1}),R=fa({year:B,ingresosBrutos:Y,gastosDeducibles:j,usarDeduccionUnica:!W,hijos:0,tieneConyuge:!1}),G=Ua(o.impuestoNeto,B+1);if(g==="replica"){ka(b,o,{selAnio:B,parciales:G});return}const s=o.impuestoNeto>0,M=o.impuestoNeto-R.impuestoNeto,K=Math.max(...o.desgloseTrmos.map(m=>m.baseGravable||0),1);b.innerHTML=`
          <!-- Veredicto Renta -->
          <section class="fx-verdict ${s?"is-pay":"is-ok"}">
            <div class="fx-verdict-top">
              <div>
                <div class="fx-verdict-eyebrow">
                  <span class="fx-status-chip ${s?"warn":"ok"}">
                    ${s?"Impuesto estimado sobre utilidades":"Exento · ₡0 a pagar"}
                  </span>
                  <span class="fx-status-chip info">Período ${B} · Vence 15 Mar ${B+1}</span>
                </div>
                <div class="fx-verdict-amount">${n(o.impuestoNeto)}</div>
                <div class="fx-verdict-caption">
                  Tasa efectiva del <strong>${o.tasaEfectiva.toFixed(2)}%</strong> aplicando ${o.usarDeduccionUnica?"Deducción Única del 25%":"Gastos Deducibles Reales"}.
                </div>
              </div>

              <div class="fx-verdict-actions">
                <button type="button" class="fx-btn fx-btn-primary" id="btn-save-renta">${Da} Guardar</button>
                <button type="button" class="fx-btn fx-btn-outline" id="btn-pdf-renta">${Z} PDF</button>
                <button type="button" class="fx-btn fx-btn-outline" id="btn-excel-renta">${aa} Excel</button>
              </div>
            </div>

            <div class="fx-verdict-pillars">
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">Ingresos Netos Año</div>
                <div class="fx-pillar-val ok">${n(o.ingresosBrutos)}</div>
              </div>
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">${o.usarDeduccionUnica?"Deducción 25%":"Gastos Deducibles"}</div>
                <div class="fx-pillar-val err">${n(o.deduccionAplicada)}</div>
              </div>
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">Renta Neta Gravable</div>
                <div class="fx-pillar-val teal">${n(o.rentaNeta)}</div>
              </div>
            </div>
          </section>

          <!-- Asesor Inteligente: Gastos Reales vs Deducción 25% -->
          ${Y>0?`
            <div class="fx-advisor ${M>0?"saving":""}">
              <div>
                <div class="fx-advisor-title">
                  ${M>0?`Podés ahorrar ${n(M)} cambiando de método`:M<0?`Estás usando la opción más favorable (ahorrándote ${n(Math.abs(M))})`:"Ambos métodos generan exactamente el mismo impuesto"}
                </div>
                <div class="fx-advisor-desc">
                  ${W?`Con gastos reales pagarías <strong>${n(R.impuestoNeto)}</strong> frente a <strong>${n(o.impuestoNeto)}</strong> con deducción única 25%.`:`Con deducción única 25% pagarías <strong>${n(R.impuestoNeto)}</strong> frente a <strong>${n(o.impuestoNeto)}</strong> con gastos reales.`}
                </div>
              </div>
              ${M>0?`
                <button type="button" class="fx-btn fx-btn-accent fx-btn-sm" id="btn-switch-deduccion">
                  ${W?"Usar Gastos Reales":"Activar Deducción 25%"}
                </button>
              `:""}
            </div>
          `:""}

          <!-- Tramos + Guía D-101 -->
          <section class="fx-ledger-grid">
            <div class="fx-step-list">
              <!-- Base imponible -->
              <div class="fx-step-card s-income">
                <div class="fx-step-head">
                  <div class="fx-step-head-left">
                    <span class="fx-step-num">1</span>
                    <span class="fx-step-title">Determinación de Renta Neta</span>
                  </div>
                  <span class="fx-step-badge">${n(o.rentaNeta)}</span>
                </div>
                <div class="fx-step-body">
                  <div class="fx-line">
                    <span class="fx-line-lbl">Ingresos brutos anuales (netos de IVA)</span>
                    <span class="fx-line-val">${n(o.ingresosBrutos)}</span>
                  </div>
                  <div class="fx-line">
                    <span class="fx-line-lbl">${o.usarDeduccionUnica?"Deducción única legal (25%)":"Costos y gastos deducibles"}</span>
                    <span class="fx-line-val">− ${n(o.deduccionAplicada)}</span>
                  </div>
                  <div class="fx-line total">
                    <span class="fx-line-lbl">Renta neta gravable</span>
                    <span class="fx-line-val">${n(o.rentaNeta)}</span>
                  </div>
                </div>
              </div>

              <!-- Escala progresiva visual -->
              <div class="fx-step-card s-final">
                <div class="fx-step-head">
                  <div class="fx-step-head-left">
                    <span class="fx-step-num">2</span>
                    <span class="fx-step-title">Escala Progresiva DGT · ${B}</span>
                  </div>
                  <span class="fx-step-badge">${n(o.impuestoBruto)}</span>
                </div>
                <div class="fx-step-body" style="padding-top:12px;">
                  ${o.desgloseTrmos.length===0?`
                    <p class="fx-guide-text">Sin renta gravable registrada para ${B}.</p>
                  `:`
                    <div class="fx-bracket-list">
                      ${o.desgloseTrmos.map(m=>{const q=Math.max(6,Math.round(m.baseGravable/K*100));return`
                          <div class="fx-bracket-item">
                            <div class="fx-bracket-top">
                              <span class="fx-bracket-rate">
                                <span class="fx-rate-pill ${m.tasa===0?"zero":""}">${m.tasa===0?"0% Exento":`${m.tasa}%`}</span>
                                Base ${n(m.baseGravable)}
                              </span>
                              <span class="fx-bracket-tax">${n(m.impuesto)}</span>
                            </div>
                            <div class="fx-bracket-bar"><div class="fx-bracket-fill" style="width:${q}%"></div></div>
                            <div class="fx-bracket-meta">
                              <span>Desde ${n(m.desde)}</span>
                              <span>Hasta ${m.hasta===1/0?"en adelante":n(m.hasta)}</span>
                            </div>
                          </div>
                        `}).join("")}
                    </div>
                  `}
                </div>
              </div>

              <!-- Pagos Parciales -->
              ${G.totalPagos>0?`
                <div class="fx-card">
                  <div class="fx-card-head">
                    <div>
                      <h4 class="fx-card-title">Pagos Parciales Proyectados · ${B+1}</h4>
                      <div class="fx-card-sub">Adelantos trimestrales del 25% sobre el impuesto del período anterior</div>
                    </div>
                  </div>
                  <div class="fx-card-body">
                    <div class="fx-parciales-grid">
                      ${G.pagos.map(m=>`
                        <div class="fx-cal-row" style="cursor:default;">
                          <div class="fx-cal-date">
                            <span class="day">${m.fecha_limite.split("/")[0]}</span>
                            <span class="mon">${m.mesNombre.substring(0,3).toUpperCase()}</span>
                          </div>
                          <div class="fx-cal-meta">
                            <div class="fx-cal-title">${n(m.monto)}</div>
                            <div class="fx-cal-sub">Pago parcial (25%)</div>
                          </div>
                        </div>
                      `).join("")}
                    </div>
                  </div>
                </div>
              `:""}
            </div>

            <!-- Guía rápida D-101 -->
            <aside class="fx-guide-box">
              <div class="fx-guide-head">
                <span class="fx-guide-icon">
                  <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </span>
                <h4>Guía rápida para TRIBU-CR (D-101)</h4>
              </div>
              <p class="fx-guide-text">
                Presentá la declaración anual de utilidades antes del <strong>15 de marzo de ${B+1}</strong>. Copiá cada casilla con un clic:
              </p>

              <div class="fx-copy-list">
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Ingresos brutos anuales</div>
                    <div class="fx-copy-row-val">${n(o.ingresosBrutos)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${o.ingresosBrutos}" data-copy-label="Ingresos brutos">${J} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">${o.usarDeduccionUnica?"Deducción única 25%":"Gastos deducibles"}</div>
                    <div class="fx-copy-row-val">${n(o.deduccionAplicada)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${o.deduccionAplicada}" data-copy-label="Deducción">${J} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Renta neta gravable</div>
                    <div class="fx-copy-row-val">${n(o.rentaNeta)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${o.rentaNeta}" data-copy-label="Renta neta">${J} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Impuesto neto a pagar</div>
                    <div class="fx-copy-row-val">${n(o.impuestoNeto)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${o.impuestoNeto}" data-copy-label="Impuesto neto">${J} Copiar</button>
                </div>
              </div>

              <button type="button" class="fx-btn fx-btn-outline" id="btn-open-d101-replica" style="width:100%;">
                Abrir vista Formulario D-101 →
              </button>
            </aside>
          </section>
        `,sa(b),(_=b.querySelector("#btn-switch-deduccion"))==null||_.addEventListener("click",()=>{W=!W;const m=p.querySelector("#renta-deduccion-unica");m&&(m.checked=W),v()}),(y=b.querySelector("#btn-open-d101-replica"))==null||y.addEventListener("click",()=>{g="replica",ra(p)}),(k=b.querySelector("#btn-save-renta"))==null||k.addEventListener("click",async()=>{try{await(await Aa()).from("tax_renta_declarations").upsert({periodo_anio:B,ingresos_brutos:o.ingresosBrutos,gastos_deducibles:o.deduccionAplicada,renta_neta:o.rentaNeta,impuesto_bruto:o.impuestoBruto,impuesto_neto:o.impuestoNeto,usa_deduccion_unica:o.usarDeduccionUnica,desglose:o,estado:"guardado"},{onConflict:"periodo_anio"}),H("Declaración de Renta guardada correctamente","success")}catch(m){H("Error al guardar: "+m.message,"error")}}),(E=b.querySelector("#btn-pdf-renta"))==null||E.addEventListener("click",()=>{ma(o),H("PDF de Renta generado","success")}),(S=b.querySelector("#btn-excel-renta"))==null||S.addEventListener("click",()=>{xa(o),H("Excel de Renta generado","success")})}catch(D){b.innerHTML=`<div class="tax-empty"><h3>Error al calcular</h3><p>${D.message}</p></div>`}}}p.querySelectorAll("[data-renta-mode]").forEach(b=>{b.addEventListener("click",()=>{g=b.dataset.rentaMode,ra(p)})}),(x=p.querySelector("#renta-anio"))==null||x.addEventListener("change",v),(A=p.querySelector("#renta-deduccion-unica"))==null||A.addEventListener("change",v),v()}function ka(p,v,{selAnio:x}){var N,P;const A=Ia(),b=(_,y)=>`
      <div class="d150-input" data-copy-val="${Number(_||0)}" data-copy-label="${y}" title="Clic para copiar valor numérico">
        <span>${f(_)}</span>
        ${J}
      </div>
    `;p.innerHTML=`
      <div class="d150-tribu">
        <div class="d150-banner">
          <div>
            <div class="d150-breadcrumb"><a href="#/impuestos">Panel Fiscal</a> / <strong>Formulario 101 — Impuesto sobre la Renta</strong></div>
            <h3 class="d150-title">Réplica D-101 · Ejercicio Fiscal ${x}</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="fx-btn fx-btn-outline fx-btn-sm" id="btn-rep-pdf-renta">${Z} PDF</button>
            <button type="button" class="fx-btn fx-btn-outline fx-btn-sm" id="btn-rep-xls-renta">${aa} Excel</button>
          </div>
        </div>

        <div class="d150-layout">
          <div class="d150-main">
            <div class="d150-card">
              <h3>1. Ingresos y Deducciones (tocá cualquier casilla para copiar)</h3>
              <div class="d150-field"><label>Total ingresos brutos del período fiscal (netos de IVA)</label>${b(v.ingresosBrutos,"Ingresos brutos")}</div>
              <div class="d150-field"><label>${v.usarDeduccionUnica?"Deducción única aplicada (25%)":"Total costos y gastos deducibles"}</label>${b(v.deduccionAplicada,"Deducciones")}</div>
              <div class="dotted"></div>
              <div class="d150-row total"><span>Renta neta gravable del período</span><span class="value">${f(v.rentaNeta)}</span></div>
            </div>

            <div class="d150-card">
              <h3>2. Liquidación por Tramos Progresivos</h3>
              ${v.desgloseTrmos.length===0?'<p class="d150-nota">Sin base gravable sujeta a impuesto.</p>':v.desgloseTrmos.map(_=>`
                <div class="d150-row">
                  <span>Tramo ${_.tasa}% (Base: ${f(_.baseGravable)})</span>
                  <span class="value">${f(_.impuesto)}</span>
                </div>
              `).join("")}
              <div class="dotted"></div>
              <div class="d150-row total"><span>Impuesto determinado (bruto)</span><span class="value">${f(v.impuestoBruto)}</span></div>
              ${v.totalCreditos>0?`<div class="d150-row"><span>(−) Créditos fiscales familiares</span><span class="value">− ${f(v.totalCreditos)}</span></div>`:""}
              <div class="d150-row total" style="color:${v.impuestoNeto>0?"var(--status-err-fg)":"var(--status-ok-fg)"};font-size:15px;">
                <span>Total impuesto neto sobre la renta a pagar</span>
                <span class="value">${f(v.impuestoNeto)}</span>
              </div>
            </div>
          </div>

          <aside class="d150-resumen">
            <h4>Resumen Contribuyente</h4>
            <div class="d150-resumen-row"><span>Identificación</span><span>${A.cedula}</span></div>
            <div class="d150-resumen-row"><span>Nombre</span><span style="font-family:var(--font);">${A.nombre}</span></div>
            <div class="d150-resumen-divider"></div>
            <div class="d150-resumen-row"><span>Período</span><span>01/01/${x} – 31/12/${x}</span></div>
            <div class="d150-resumen-row"><span>Formulario</span><span>D-101 Renta</span></div>
            <div class="d150-resumen-row"><span>Vencimiento</span><span>15/03/${x+1}</span></div>
            <div class="d150-resumen-divider"></div>
            <div class="d150-resumen-row"><span>Renta neta</span><span>${f(v.rentaNeta)}</span></div>
            <div class="d150-resumen-row"><span>Tasa efectiva</span><span>${v.tasaEfectiva.toFixed(2)}%</span></div>
            <div class="d150-resumen-divider"></div>
            <div class="d150-resumen-row d150-resumen-total" style="color:${v.impuestoNeto>0?"var(--status-err-fg)":"var(--status-ok-fg)"}">
              <span>Impuesto neto</span>
              <span>${f(v.impuestoNeto)}</span>
            </div>
          </aside>
        </div>
      </div>
    `,sa(p),(N=p.querySelector("#btn-rep-pdf-renta"))==null||N.addEventListener("click",()=>{ma(v),H("PDF de Renta generado","success")}),(P=p.querySelector("#btn-rep-xls-renta"))==null||P.addEventListener("click",()=>{xa(v),H("Excel de Renta generado","success")})}function Na(p){const v=[{type:"balance",tone:"navy",title:"Balance General",desc:"Fotografía financiera de activos, pasivos y patrimonio.",icon:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6l3 1m0 0l-3 9a5 5 0 006 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5 5 0 006 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"/></svg>',formats:["pdf","excel"]},{type:"resultados",tone:"green",title:"Estado de Resultados",desc:"Pérdidas, ganancias y utilidad neta del período elegido.",icon:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',formats:["pdf","excel"]},{type:"iva",tone:"teal",title:"Reporte IVA Mensual (D-150)",desc:"Débito fiscal, crédito deducible y desglose por tarifa.",icon:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11m16-11v11"/></svg>',formats:["pdf","excel"]},{type:"renta",tone:"amber",title:"Reporte Renta Anual (D-101)",desc:"Tramos progresivos, deducciones aplicadas e impuesto neto.",icon:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>',formats:["pdf","excel"]},{type:"libro",tone:"green",title:"Libro de Ingresos y Egresos",desc:"Detalle completo en hoja de cálculo de todos los comprobantes.",icon:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path stroke-linecap="round" stroke-linejoin="round" d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',formats:["excel"]}];p.innerHTML=`
      <div class="fx-reports-bar">
        <div>
          <strong style="font-size:14px;color:var(--heading-color);">Centro de Reportes Contables</strong>
          <div style="font-size:12px;color:var(--text-soft);">Elegí el período y descargá en PDF listo para presentar o en Excel editable.</div>
        </div>
        <div class="fx-ctrl-group">
          <select id="rep-mes" class="fx-select" aria-label="Mes del reporte">
            <option value="0">Anual completo</option>
            ${Q.map((x,A)=>`<option value="${A+1}" ${A+1===t?"selected":""}>${x}</option>`).join("")}
          </select>
          <select id="rep-anio" class="fx-select" aria-label="Año del reporte">
            ${[e-2,e-1,e,e+1].map(x=>`<option value="${x}" ${x===e?"selected":""}>${x}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="fx-reports-grid">
        ${v.map(x=>`
          <article class="fx-report-card">
            <div class="fx-report-left">
              <div class="fx-report-icon ${x.tone}">${x.icon}</div>
              <div class="fx-report-info">
                <h4>${x.title}</h4>
                <p>${x.desc}</p>
              </div>
            </div>
            <div class="fx-report-actions">
              ${x.formats.includes("pdf")?`<button type="button" class="fx-btn fx-btn-outline fx-btn-sm btn-report" data-type="${x.type}" data-format="pdf">${Z} PDF</button>`:""}
              ${x.formats.includes("excel")?`<button type="button" class="fx-btn fx-btn-outline fx-btn-sm btn-report" data-type="${x.type}" data-format="excel">${aa} Excel</button>`:""}
            </div>
          </article>
        `).join("")}
      </div>
    `,p.querySelectorAll(".btn-report").forEach(x=>{x.addEventListener("click",async()=>{var k,E;const A=x.dataset.type,b=x.dataset.format,N=Number(((k=p.querySelector("#rep-mes"))==null?void 0:k.value)||0),P=Number(((E=p.querySelector("#rep-anio"))==null?void 0:E.value)||e),_=N>0?`${Q[N-1]} ${P}`:`Año ${P}`,y=x.innerHTML;x.disabled=!0,x.textContent="Generando…";try{const S=await ua(P,N,!1),D=N>0?S.ingresosMes:S.ingresosAnio,F=N>0?S.gastosMes:S.gastosAnio;if(A==="balance"){const V=za({ingresos:D,gastos:F,periodo:_});b==="pdf"?await Ya(V):await Wa(V)}else if(A==="resultados"){const V=Ha(D,F,_);b==="pdf"?await Ja(V):await Ka(V)}else if(A==="iva"){const V=Sa(D,F);b==="pdf"?await ba(V,{mes:N||1,anio:P},D,F):await ga(V,{mes:N||1,anio:P},D,F)}else if(A==="renta"){const V=D.reduce((o,R)=>o+Number(R.monto_bruto||0)-Number(R.monto_iva||0),0),Y=F.filter(o=>o.deducible!==!1).reduce((o,R)=>o+Number(R.monto_bruto||0)-Number(R.monto_iva||0),0),j=fa({year:P,ingresosBrutos:V,gastosDeducibles:Y,hijos:0,tieneConyuge:!1});b==="pdf"?await ma(j):await xa(j)}else A==="libro"&&await Qa(D,F,_);H(`Reporte ${A.toUpperCase()} (${b.toUpperCase()}) descargado`,"success")}catch(S){H("Error al generar reporte: "+S.message,"error")}finally{x.disabled=!1,x.innerHTML=y}})})}ya()}export{oe as impuestosDeclaracionesView};
