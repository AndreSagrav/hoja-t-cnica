import{D as $a,e as Va,t as z,g as wa}from"./index-1a5beece.js";import{M as W,m as Ra,h as Ea,r as Ma,g as da,f as ca,j as La,k as Ba,c as Ca,a as pa,b as l,l as Ta,n as ja,o as Ga}from"./tax-data-4b3cb137.js";async function sa(){return window.jspdf||(await ma("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js"),await ma("https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.4/jspdf.plugin.autotable.min.js")),window.jspdf}async function Z(){return window.XLSX||await ma("https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js"),window.XLSX}function ma(a){return new Promise((d,i)=>{if(document.querySelector(`script[src="${a}"]`)){d();return}const e=document.createElement("script");e.src=a,e.onload=d,e.onerror=()=>i(new Error("Failed to load: "+a)),document.head.appendChild(e)})}const C={navy:[13,50,112],navyDeep:[7,31,80],blue:[26,79,160],accent:[0,194,168],green:[27,94,32],red:[192,57,43],gold:[240,180,41],textDark:[15,23,42],textMid:[71,85,105],textSoft:[148,163,184],white:[255,255,255],bgLight:[244,246,251],border:[226,230,240]};async function va(a,d,i,e){const{jsPDF:o}=await sa(),t=new o,v=W[d.mes-1],T=`Reporte IVA — ${v} ${d.anio}`;ta(t,T);let I=58;t.setFontSize(11),t.setFont("helvetica","bold"),t.setTextColor(...C.navy),t.text("Resumen del Período",14,I),I+=8;const $=[["Total Ingresos (sin IVA)",p(a.totalVentasNeto)],["Débito Fiscal (IVA cobrado)",p(a.debitoFiscal)],["Total Gastos Deducibles (sin IVA)",p(a.totalComprasNeto)],["Crédito Fiscal (IVA pagado)",p(a.creditoFiscal)],["Saldo a favor anterior",p(a.saldoFavorAnterior)],["",""],["IVA A PAGAR",p(a.ivaPagar)],["Saldo a favor (si aplica)",p(a.saldoFavor)]];if(t.autoTable({startY:I,head:[["Concepto","Monto (₡)"]],body:$,theme:"grid",headStyles:{fillColor:C.navy,textColor:C.white,fontStyle:"bold",fontSize:10},styles:{fontSize:10,cellPadding:5,lineColor:C.border,lineWidth:.3},alternateRowStyles:{fillColor:[248,249,252]},columnStyles:{1:{halign:"right",fontStyle:"bold"}},didParseCell:r=>{r.row.index===6&&(r.cell.styles.fontStyle="bold",r.cell.styles.fillColor=[232,245,233])}}),I=t.lastAutoTable.finalY+12,Object.keys(a.ventasPorTarifa).length>0){t.setFont("helvetica","bold"),t.setTextColor(...C.navy),t.text("Desglose de Ventas por Tarifa IVA",14,I),I+=6;const r=Object.entries(a.ventasPorTarifa).map(([c,P])=>[`${c}%`,String(P.count),p(P.base),p(P.iva),p(P.total)]);t.autoTable({startY:I,head:[["Tarifa","Cant.","Base","IVA","Total"]],body:r,theme:"grid",headStyles:{fillColor:C.blue,textColor:C.white},styles:{fontSize:9},columnStyles:{2:{halign:"right"},3:{halign:"right"},4:{halign:"right"}}}),I=t.lastAutoTable.finalY+12}if(i.length>0&&I<240){t.setFont("helvetica","bold"),t.setTextColor(...C.navy),t.text("Detalle de Ingresos",14,I),I+=6;const r=i.map(c=>{var P;return[ea(c.fecha),((P=c.descripcion)==null?void 0:P.slice(0,30))||"",c.cliente||"",`${c.tarifa_iva}%`,p(c.monto_iva),p(c.monto_bruto)]});t.autoTable({startY:I,head:[["Fecha","Descripción","Cliente","IVA%","IVA","Total"]],body:r,theme:"striped",headStyles:{fillColor:C.green,textColor:C.white},styles:{fontSize:8},columnStyles:{4:{halign:"right"},5:{halign:"right"}}})}oa(t),t.save(`IVA_${v}_${d.anio}.pdf`)}async function ua(a){const{jsPDF:d}=await sa(),i=new d,e=`Impuesto sobre la Renta — Año ${a.year}`;ta(i,e);let o=58;const t=[["Ingresos Brutos Anuales",p(a.ingresosBrutos)],[a.usarDeduccionUnica?"Deducción Única (25%)":"Gastos Deducibles",p(a.deduccionAplicada)],["Renta Neta Gravable",p(a.rentaNeta)],["",""],["Impuesto Bruto (por tramos)",p(a.impuestoBruto)],["(-) Crédito por cónyuge",p(a.creditoConyuge)],["(-) Crédito por hijos",p(a.creditoHijos)],["(-) Pagos parciales realizados",p(a.pagosParcialesRealizados)],["(-) Retenciones aplicadas",p(a.retencionesAplicadas)],["",""],["IMPUESTO NETO A PAGAR",p(a.impuestoNeto)],["Tasa efectiva",`${a.tasaEfectiva.toFixed(2)}%`]];if(i.autoTable({startY:o,head:[["Concepto","Monto (₡)"]],body:t,theme:"grid",headStyles:{fillColor:C.navy,textColor:C.white,fontStyle:"bold"},styles:{fontSize:10,cellPadding:4},columnStyles:{1:{halign:"right"}},didParseCell:v=>{v.row.index===10&&(v.cell.styles.fontStyle="bold",v.cell.styles.fillColor=[232,245,233])}}),o=i.lastAutoTable.finalY+12,a.desgloseTrmos.length>0){i.setFont("helvetica","bold"),i.setTextColor(...C.navy),i.text("Desglose por Tramos de Renta",14,o),o+=6;const v=a.desgloseTrmos.map(T=>[`${T.tasa}%`,p(T.desde),T.hasta===1/0?"En adelante":p(T.hasta),p(T.baseGravable),p(T.impuesto)]);i.autoTable({startY:o,head:[["Tasa","Desde","Hasta","Base Gravable","Impuesto"]],body:v,theme:"grid",headStyles:{fillColor:C.blue,textColor:C.white},styles:{fontSize:9},columnStyles:{1:{halign:"right"},2:{halign:"right"},3:{halign:"right"},4:{halign:"right"}}})}oa(i,{anio:a.year}),i.save(`Renta_${a.year}.pdf`)}async function Oa(a){const{jsPDF:d}=await sa(),i=new d;ta(i,`Balance General — ${a.periodo}`);let e=55;const o=[["ACTIVO CORRIENTE","",""],["  Efectivo y equivalentes","",p(a.activos.corriente.efectivo)],["  Cuentas por cobrar","",p(a.activos.corriente.cuentasPorCobrar)],["  Créditos fiscales","",p(a.activos.corriente.creditosFiscales)],["  Total Activo Corriente","",p(a.activos.corriente.total)],["","",""],["ACTIVO NO CORRIENTE","",""],["  Activos fijos","",p(a.activos.noCorriente.activosFijos)],["  (-) Depreciación acumulada","",p(a.activos.noCorriente.depreciacionAcumulada)],["  Total Activo No Corriente","",p(a.activos.noCorriente.total)],["","",""],["TOTAL ACTIVOS","",p(a.activos.total)],["","",""],["PASIVOS","",""],["  Cuentas por pagar","",p(a.pasivos.corriente.cuentasPorPagar)],["  Total Pasivos","",p(a.pasivos.total)],["","",""],["PATRIMONIO","",""],["  Capital","",p(a.patrimonio.capital)],["  Utilidad neta del período","",p(a.patrimonio.utilidadNeta)],["","",""],["TOTAL PASIVO + PATRIMONIO","",p(a.pasivos.total+a.patrimonio.capital)]];i.autoTable({startY:e,head:[["Cuenta","","Monto (₡)"]],body:o,theme:"plain",headStyles:{fillColor:C.navy,textColor:C.white,fontStyle:"bold"},styles:{fontSize:10,cellPadding:3},columnStyles:{2:{halign:"right"}},didParseCell:t=>{const v=t.cell.raw||"";v===v.toUpperCase()&&v.length>2&&(t.cell.styles.fontStyle="bold"),v.includes("TOTAL")&&(t.cell.styles.fontStyle="bold",t.cell.styles.fillColor=C.bgLight)}}),oa(i),i.save(`Balance_General_${a.periodo.replace(/\s/g,"_")}.pdf`)}async function qa(a){const{jsPDF:d}=await sa(),i=new d;ta(i,`Estado de Resultados — ${a.periodo}`);let e=55;const o=[["INGRESOS","",""]];for(const[t,v]of Object.entries(a.ingresos.porCategoria))o.push(["  "+t,"",p(v)]);o.push(["  Total Ingresos Netos","",p(a.ingresos.totalNeto)]),o.push(["","",""]),o.push(["GASTOS OPERATIVOS","",""]);for(const[t,v]of Object.entries(a.gastos.porCategoria))o.push(["  "+t,"",p(v)]);o.push(["  Total Gastos","",p(a.gastos.totalNeto)]),o.push(["    De los cuales, deducibles:","",p(a.gastos.deducibles)]),o.push(["    De los cuales, no deducibles:","",p(a.gastos.noDeducibles)]),o.push(["","",""]),o.push(["UTILIDAD BRUTA","",p(a.utilidadBruta)]),o.push(["Margen bruto","",`${a.margenBruto.toFixed(1)}%`]),i.autoTable({startY:e,head:[["Concepto","","Monto (₡)"]],body:o,theme:"plain",headStyles:{fillColor:C.navy,textColor:C.white,fontStyle:"bold"},styles:{fontSize:10,cellPadding:3},columnStyles:{2:{halign:"right"}},didParseCell:t=>{const v=t.cell.raw||"";v===v.toUpperCase()&&v.length>2&&(t.cell.styles.fontStyle="bold")}}),oa(i),i.save(`Estado_Resultados_${a.periodo.replace(/\s/g,"_")}.pdf`)}async function fa(a,d,i,e){const o=await Z(),t=o.utils.book_new(),v=W[d.mes-1],T=[[`Reporte IVA — ${v} ${d.anio}`],[],["Concepto","Monto (₡)"],["Total Ingresos (sin IVA)",a.totalVentasNeto],["Débito Fiscal (IVA cobrado)",a.debitoFiscal],["Total Gastos Deducibles (sin IVA)",a.totalComprasNeto],["Crédito Fiscal (IVA pagado)",a.creditoFiscal],["Saldo a favor anterior",a.saldoFavorAnterior],[],["IVA A PAGAR",a.ivaPagar],["Saldo a favor",a.saldoFavor]],I=o.utils.aoa_to_sheet(T);if(o.utils.book_append_sheet(t,I,"Resumen"),i.length>0){const $=[["Fecha","Descripción","Cliente","Monto Neto","IVA%","IVA","Total"]];for(const c of i)$.push([ea(c.fecha),c.descripcion,c.cliente,Number(c.monto_neto),Number(c.tarifa_iva),Number(c.monto_iva),Number(c.monto_bruto)]);const r=o.utils.aoa_to_sheet($);o.utils.book_append_sheet(t,r,"Ingresos")}if(e.length>0){const $=[["Fecha","Descripción","Proveedor","Monto Neto","IVA%","IVA","Total","Deducible"]];for(const c of e)$.push([ea(c.fecha),c.descripcion,c.proveedor,Number(c.monto_neto),Number(c.tarifa_iva),Number(c.monto_iva),Number(c.monto_bruto),c.deducible?"Sí":"No"]);const r=o.utils.aoa_to_sheet($);o.utils.book_append_sheet(t,r,"Gastos")}o.writeFile(t,`IVA_${v}_${d.anio}.xlsx`)}async function ba(a){const d=await Z(),i=d.utils.book_new(),e=[[`Impuesto sobre la Renta — Año ${a.year}`],[],["Concepto","Monto (₡)"],["Ingresos Brutos Anuales",a.ingresosBrutos],[a.usarDeduccionUnica?"Deducción Única (25%)":"Gastos Deducibles",a.deduccionAplicada],["Renta Neta Gravable",a.rentaNeta],[],["Impuesto Bruto",a.impuestoBruto],["(-) Crédito por cónyuge",a.creditoConyuge],["(-) Crédito por hijos",a.creditoHijos],["(-) Pagos parciales",a.pagosParcialesRealizados],["(-) Retenciones",a.retencionesAplicadas],[],["IMPUESTO NETO A PAGAR",a.impuestoNeto],["Tasa efectiva",`${a.tasaEfectiva.toFixed(2)}%`]],o=d.utils.aoa_to_sheet(e);if(d.utils.book_append_sheet(i,o,"Renta"),a.desgloseTrmos.length>0){const t=[["Tasa","Desde","Hasta","Base Gravable","Impuesto"]];for(const T of a.desgloseTrmos)t.push([`${T.tasa}%`,T.desde,T.hasta===1/0?"En adelante":T.hasta,T.baseGravable,T.impuesto]);const v=d.utils.aoa_to_sheet(t);d.utils.book_append_sheet(i,v,"Tramos")}d.writeFile(i,`Renta_${a.year}.xlsx`)}async function za(a){const d=await Z(),i=d.utils.book_new(),e=[[`Balance General — ${a.periodo}`],[],["ACTIVOS",""],["Activo Corriente",""],["  Efectivo y equivalentes",a.activos.corriente.efectivo],["  Cuentas por cobrar",a.activos.corriente.cuentasPorCobrar],["  Créditos fiscales",a.activos.corriente.creditosFiscales],["  Total Activo Corriente",a.activos.corriente.total],[],["Activo No Corriente",""],["  Activos fijos",a.activos.noCorriente.activosFijos],["  (-) Depreciación",a.activos.noCorriente.depreciacionAcumulada],["  Total Activo No Corriente",a.activos.noCorriente.total],[],["TOTAL ACTIVOS",a.activos.total],[],["PASIVOS",""],["  Cuentas por pagar",a.pasivos.corriente.cuentasPorPagar],["  Total Pasivos",a.pasivos.total],[],["PATRIMONIO",""],["  Capital",a.patrimonio.capital],["  Utilidad neta",a.patrimonio.utilidadNeta],[],["TOTAL PASIVO + PATRIMONIO",a.pasivos.total+a.patrimonio.capital]],o=d.utils.aoa_to_sheet(e);d.utils.book_append_sheet(i,o,"Balance"),d.writeFile(i,`Balance_General_${a.periodo.replace(/\s/g,"_")}.xlsx`)}async function Ha(a){const d=await Z(),i=d.utils.book_new(),e=[[`Estado de Resultados — ${a.periodo}`],[],["INGRESOS",""]];for(const[t,v]of Object.entries(a.ingresos.porCategoria))e.push(["  "+t,v]);e.push(["Total Ingresos Netos",a.ingresos.totalNeto]),e.push([]),e.push(["GASTOS",""]);for(const[t,v]of Object.entries(a.gastos.porCategoria))e.push(["  "+t,v]);e.push(["Total Gastos",a.gastos.totalNeto]),e.push(["  Deducibles",a.gastos.deducibles]),e.push(["  No deducibles",a.gastos.noDeducibles]),e.push([]),e.push(["UTILIDAD BRUTA",a.utilidadBruta]),e.push(["Margen bruto",`${a.margenBruto.toFixed(1)}%`]);const o=d.utils.aoa_to_sheet(e);d.utils.book_append_sheet(i,o,"Resultados"),d.writeFile(i,`Estado_Resultados_${a.periodo.replace(/\s/g,"_")}.xlsx`)}async function Ua(a,d,i){const e=await Z(),o=e.utils.book_new(),t=[...a.map(r=>({...r,tipo:"Ingreso"})),...d.map(r=>({...r,tipo:"Gasto"}))].sort((r,c)=>new Date(r.fecha)-new Date(c.fecha)),v=[[`Libro de Ingresos y Egresos — ${i}`],[],["Fecha","Tipo","Descripción","Detalle","Monto Neto","IVA","Total","Deducible"]];let T=0,I=0;for(const r of t){const c=Number(r.monto_bruto||0);v.push([ea(r.fecha),r.tipo,r.descripcion,r.cliente||r.proveedor||"",Number(r.monto_neto||0),Number(r.monto_iva||0),c,r.tipo==="Gasto"?r.deducible!==!1?"Sí":"No":"N/A"]),r.tipo==="Ingreso"?T+=c:I+=c}v.push([]),v.push(["","","","Total Ingresos:",T,"","",""]),v.push(["","","","Total Gastos:",I,"","",""]),v.push(["","","","Utilidad:",T-I,"","",""]);const $=e.utils.aoa_to_sheet(v);e.utils.book_append_sheet(o,$,"Libro"),e.writeFile(o,`Libro_Ingresos_Egresos_${i.replace(/\s/g,"_")}.xlsx`)}function ta(a,d){a.setFillColor(7,31,80),a.rect(0,0,210,42,"F"),a.setFillColor(13,50,112),a.rect(105,0,105,42,"F"),a.setFillColor(...C.accent),a.rect(0,42,210,2.5,"F"),a.setFillColor(...C.accent),a.rect(14,10,3,18,"F"),a.setFont("helvetica","bold"),a.setFontSize(18),a.setTextColor(...C.white),a.text(d,22,20);let i=$a.nombreComercial||"TakTica",e=$a.cedulaJuridica||"";try{const o=JSON.parse(localStorage.getItem("innovio_branding_v1")||"null");o!=null&&o.nombreComercial&&(i=String(o.nombreComercial).trim()),o!=null&&o.cedulaJuridica&&(e=String(o.cedulaJuridica).trim())}catch{}a.setFontSize(9),a.setFont("helvetica","normal"),a.setTextColor(200,210,230),a.text(`${i} — Sistema de Gestión Tributaria`,22,28),a.setFontSize(8),a.text(`Cédula: ${e}  |  Generado: ${new Date().toLocaleDateString("es-CR",{day:"2-digit",month:"long",year:"numeric"})}`,22,35),a.setFontSize(10),a.setFont("helvetica","bold"),a.setTextColor(255,255,255),a.text(i,196,15,{align:"right"}),a.setFontSize(7),a.setFont("helvetica","normal"),a.setTextColor(200,210,230),a.text("v2.0",196,20,{align:"right"})}function oa(a,d){const i=a.internal.getNumberOfPages();for(let e=1;e<=i;e++){a.setPage(e),a.setDrawColor(...C.border),a.setLineWidth(.3),a.line(14,285,196,285),a.setFontSize(7),a.setTextColor(...C.textSoft),a.text("Este documento es informativo y no sustituye la declaración oficial ante Hacienda (TRIBU-CR)",14,289);let o="TakTica";try{const t=JSON.parse(localStorage.getItem("innovio_branding_v1")||"null");t!=null&&t.nombreComercial&&(o=String(t.nombreComercial).trim())}catch{}a.setFontSize(7),a.setTextColor(...C.textMid),a.text(`Generado por ${o}`,105,293,{align:"center"}),a.setFontSize(8),a.setFont("helvetica","bold"),a.setTextColor(...C.navy),a.text(`${e} / ${i}`,196,289,{align:"right"}),a.setFillColor(...C.accent),a.rect(0,295,210,1.5,"F")}}function p(a){return"₡"+Number(a||0).toLocaleString("es-CR",{minimumFractionDigits:2,maximumFractionDigits:2})}function ea(a){return a?new Date(a).toLocaleDateString("es-CR"):""}const Y='<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>',Aa='<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/></svg>',K='<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',Q='<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></svg>';function Xa(a){const d=Number(a||0).toFixed(2),[i,e]=d.split(".");return`${i.replace(/\B(?=(\d{3})+(?!\d))/g,".")},${e}`}function b(a){return"₡"+Xa(a)}function aa(a){a.querySelectorAll("[data-copy-val]").forEach(d=>{d.addEventListener("click",()=>{Ga(d.dataset.copyVal,d.dataset.copyLabel||"Monto")})})}async function Qa(){const a=Va("/impuestos/declaraciones");a.setTitle("Declaraciones y Reportes"),a.setActions("");const d=a.content(),{mes:i,anio:e}=Ra(),o=window.location.hash,t=Ea();let v=t.tab||"iva",T="calc",I="calc",$=t.mes||(i===9&&e===2026?8:i),r=t.anio||e,c=t.tab==="renta"&&t.anio?t.anio:e-1,P=!1;function ga(){if(window.location.hash!==o)return;d.innerHTML=`
      <div class="fx-page">
        ${Ma("declaraciones")}

        <!-- Pestañas Principales de Declaraciones -->
        <div class="fx-decl-tabs" role="tablist" aria-label="Tipo de declaración">
          <button type="button" role="tab" class="fx-decl-tab ${v==="iva"?"active":""}" data-tab="iva">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11m16-11v11M8 14v3m4-3v3m4-3v3"/></svg>
            <span>IVA Mensual</span>
            <span class="fx-decl-tab-code">D-150</span>
          </button>
          <button type="button" role="tab" class="fx-decl-tab ${v==="renta"?"active":""}" data-tab="renta">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            <span>Renta Anual</span>
            <span class="fx-decl-tab-code">D-101</span>
          </button>
          <button type="button" role="tab" class="fx-decl-tab ${v==="reportes"?"active":""}" data-tab="reportes">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            <span>Reportes</span>
            <span class="fx-decl-tab-code">PDF · XLS</span>
          </button>
        </div>

        <div id="tab-content" style="display:flex;flex-direction:column;gap:14px;"></div>
      </div>
    `,d.querySelectorAll(".fx-decl-tab").forEach(f=>{f.addEventListener("click",()=>{v=f.dataset.tab,ga()})});const u=d.querySelector("#tab-content");v==="iva"?ia(u):v==="renta"?na(u):Da(u)}async function ia(u){var N,V,_;const f=localStorage.getItem(`saldo_anterior_${r}_${$}`),x=f!==null?Number(f):await da(r,$);u.innerHTML=`
      <div class="fx-ctrl-bar">
        <div class="fx-ctrl-group">
          <select id="iva-mes" class="fx-select" aria-label="Mes IVA">
            ${W.map((y,F)=>`<option value="${F+1}" ${F+1===$?"selected":""}>${y}</option>`).join("")}
          </select>
          <select id="iva-anio" class="fx-select" aria-label="Año IVA">
            ${[e-4,e-3,e-2,e-1,e,e+1].map(y=>`<option value="${y}" ${y===r?"selected":""}>${y}</option>`).join("")}
          </select>
          <div class="fx-saldo-chip" title="Saldo a favor disponible en Cuenta Tributaria (Tribu-CR)">
            <span class="fx-saldo-chip-lbl">Saldo ant. ₡</span>
            <span class="fx-saldo-chip-tag">Tribu-CR</span>
            <input type="number" id="iva-saldo-favor-previo" value="${x}" min="0" step="1" placeholder="0" aria-label="Saldo a favor previo">
          </div>
        </div>

        <div class="fx-view-switch" role="group" aria-label="Modo de visualización IVA">
          <button type="button" class="fx-view-switch-btn ${T==="calc"?"active":""}" data-iva-mode="calc">
            Resumen Guiado
          </button>
          <button type="button" class="fx-view-switch-btn ${T==="replica"?"active":""}" data-iva-mode="replica">
            Formulario D-150
          </button>
        </div>
      </div>

      <div id="iva-result" style="display:flex;flex-direction:column;gap:14px;"></div>
    `;async function A(){var D,k,R,X;const y=u.querySelector("#iva-mes"),F=u.querySelector("#iva-anio"),M=u.querySelector("#iva-saldo-favor-previo");$=Number((y==null?void 0:y.value)||$),r=Number((F==null?void 0:F.value)||r);const S=u.querySelector("#iva-result");if(S){S.innerHTML='<div style="text-align:center;padding:36px;"><div class="boot-spinner" style="width:28px;height:28px;border-width:3px;display:inline-block;"></div></div>';try{const B=await ca(r,$,!1);if(window.location.hash!==o)return;const n=B.ingresosMes||[],E=B.gastosMes||[];let j=0;M&&M.value!==""?j=Math.max(0,Number(M.value)||0):(j=await da(r,$),M&&(M.value=j));const s=Ca(n,E,j),L=W[$-1],J=W[$%12],g=$===12?r+1:r,O=Math.max(0,s.debitoFiscal-s.creditoFiscal),q=Math.min(j,O);if(T==="replica"){Sa(S,s,{mes:$,anio:r,mesNombre:L,nextMes:J,nextAnio:g,saldoAnterior:j,ingresos:n,gastos:E});return}const H=s.ivaPagar>0;S.innerHTML=`
          <!-- Veredicto Principal -->
          <section class="fx-verdict ${H?"is-pay":"is-ok"}">
            <div class="fx-verdict-top">
              <div>
                <div class="fx-verdict-eyebrow">
                  <span class="fx-status-chip ${H?"err":"ok"}">
                    ${H?"Pago requerido en banco":"100% Compensado · ₡0 a pagar"}
                  </span>
                  <span class="fx-status-chip info">${L} ${r} · Vence 15 ${J.substring(0,3)}</span>
                </div>
                <div class="fx-verdict-amount">${l(s.ivaPagar)}</div>
                <div class="fx-verdict-caption">
                  ${H?`Total neto a transferir en banco tras descontar tu crédito fiscal (${s.cantidadIngresos} ventas · ${s.cantidadGastos} compras).`:`No debés transferir dinero al banco. Te queda un saldo a favor de <strong>${l(s.saldoFavor)}</strong> en Cuenta Tributaria.`}
                </div>
              </div>

              <div class="fx-verdict-actions">
                <button type="button" class="fx-btn fx-btn-primary" id="btn-save-iva">${Aa} Guardar</button>
                <button type="button" class="fx-btn fx-btn-outline" id="btn-pdf-iva">${K} PDF</button>
                <button type="button" class="fx-btn fx-btn-outline" id="btn-excel-iva">${Q} Excel</button>
              </div>
            </div>

            <div class="fx-verdict-pillars">
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">IVA Cobrado (Débito)</div>
                <div class="fx-pillar-val ok">${l(s.debitoFiscal)}</div>
              </div>
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">IVA Compras (Crédito)</div>
                <div class="fx-pillar-val err">${l(s.creditoFiscal)}</div>
              </div>
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">Saldo Remanente</div>
                <div class="fx-pillar-val teal">${l(s.saldoFavor)}</div>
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
                  <span class="fx-step-badge">+ ${l(s.debitoFiscal)}</span>
                </div>
                <div class="fx-step-body">
                  <div class="fx-line">
                    <span class="fx-line-lbl">Ventas netas gravadas (base sin IVA)</span>
                    <span class="fx-line-val">${l(s.totalVentasNeto)}</span>
                  </div>
                  <div class="fx-line">
                    <span class="fx-line-lbl">IVA cobrado a clientes (Débito fiscal)</span>
                    <span class="fx-line-val">${l(s.debitoFiscal)}</span>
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
                  <span class="fx-step-badge">− ${l(s.creditoFiscal)}</span>
                </div>
                <div class="fx-step-body">
                  <div class="fx-line">
                    <span class="fx-line-lbl">Compras netas registradas (sin IVA)</span>
                    <span class="fx-line-val">${l(s.totalComprasNeto)}</span>
                  </div>
                  <div class="fx-line">
                    <span class="fx-line-lbl">IVA acreditable en compras deducibles</span>
                    <span class="fx-line-val">${l(s.creditoFiscal)}</span>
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
                      <span class="fx-line-val">${l(s.totalGastosNoDeducibles)}</span>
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
                  <span class="fx-step-badge">${l(s.ivaPagar)}</span>
                </div>
                <div class="fx-step-body">
                  <div class="fx-line">
                    <span class="fx-line-lbl">Impuesto determinado del mes (Casilla 59)</span>
                    <span class="fx-line-val">${l(O)}</span>
                  </div>
                  ${j>0?`
                    <div class="fx-line accent">
                      <span class="fx-line-lbl">Saldo a favor disponible en Tribu-CR</span>
                      <span class="fx-line-val">+ ${l(j)}</span>
                    </div>
                    <div class="fx-line">
                      <span class="fx-line-lbl">Compensación automática aplicada</span>
                      <span class="fx-line-val">− ${l(q)}</span>
                    </div>
                  `:""}
                  <div class="fx-line total ${H?"err":"ok"}">
                    <span class="fx-line-lbl">${H?"Total neto a pagar en banco":"Total a pagar en banco"}</span>
                    <span class="fx-line-val">${l(s.ivaPagar)}</span>
                  </div>
                  ${s.saldoFavor>0?`
                    <div class="fx-line accent">
                      <span class="fx-line-lbl">Nuevo saldo a favor remanente</span>
                      <span class="fx-line-val">${l(s.saldoFavor)}</span>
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
                          ${Object.entries(s.ventasPorTarifa).map(([U,G])=>`
                            <tr>
                              <td><strong>${U}%</strong></td>
                              <td><span class="tax-badge tax-badge-deducible">Ventas</span></td>
                              <td class="col-money">${l(G.base)}</td>
                              <td class="col-money">${l(G.iva)}</td>
                              <td class="col-money">${l(G.total)}</td>
                              <td>${G.count}</td>
                            </tr>
                          `).join("")}
                          ${Object.entries(s.comprasPorTarifa).map(([U,G])=>`
                            <tr>
                              <td><strong>${U}%</strong></td>
                              <td><span class="tax-badge tax-badge-correo">Compras</span></td>
                              <td class="col-money">${l(G.base)}</td>
                              <td class="col-money">${l(G.iva)}</td>
                              <td class="col-money">${l(G.total)}</td>
                              <td>${G.count}</td>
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
                Presentá estos valores en el formulario <strong>D-150</strong> antes del <strong>15 de ${J} ${g}</strong>. Tocá cualquier botón para copiar el monto exacto sin símbolos.
              </p>

              <div class="fx-copy-list">
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Ventas netas gravadas</div>
                    <div class="fx-copy-row-val">${l(s.totalVentasNeto)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${s.totalVentasNeto}" data-copy-label="Ventas netas">${Y} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Débito fiscal (IVA cobrado)</div>
                    <div class="fx-copy-row-val">${l(s.debitoFiscal)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${s.debitoFiscal}" data-copy-label="Débito fiscal">${Y} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Crédito fiscal del período</div>
                    <div class="fx-copy-row-val">${l(s.creditoFiscal)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${s.creditoFiscal}" data-copy-label="Crédito fiscal">${Y} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Impuesto determinado (Casilla 59)</div>
                    <div class="fx-copy-row-val">${l(O)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${O}" data-copy-label="Casilla 59">${Y} Copiar</button>
                </div>
              </div>

              <button type="button" class="fx-btn fx-btn-outline" id="btn-open-d150-replica" style="width:100%;">
                Abrir vista casilla por casilla (D-150) →
              </button>
            </aside>
          </section>
        `,aa(S),(D=S.querySelector("#btn-open-d150-replica"))==null||D.addEventListener("click",()=>{T="replica",ia(u)}),(k=S.querySelector("#btn-save-iva"))==null||k.addEventListener("click",async()=>{try{const U=await wa();await U.from("tax_iva_declarations").upsert({periodo_mes:$,periodo_anio:r,total_ingresos:s.totalVentasNeto+s.debitoFiscal,debito_fiscal:s.debitoFiscal,total_gastos:s.totalComprasNeto+s.creditoFiscal,credito_fiscal:s.creditoFiscal,iva_a_pagar:s.ivaPagar,saldo_favor:s.saldoFavor,desglose:{ventasPorTarifa:s.ventasPorTarifa,comprasPorTarifa:s.comprasPorTarifa},estado:"guardado"},{onConflict:"periodo_mes,periodo_anio"}),s.saldoFavor>0&&await U.from("tax_fiscal_credits").insert({tipo:"iva_saldo_favor",periodo_origen:`${L} ${r}`,monto:s.saldoFavor,monto_disponible:s.saldoFavor,estado:"disponible"}),z("Declaración IVA guardada correctamente","success")}catch(U){z("Error al guardar: "+U.message,"error")}}),(R=S.querySelector("#btn-pdf-iva"))==null||R.addEventListener("click",()=>{va(s,{mes:$,anio:r},n,E),z("PDF de IVA generado","success")}),(X=S.querySelector("#btn-excel-iva"))==null||X.addEventListener("click",()=>{fa(s,{mes:$,anio:r},n,E),z("Excel de IVA generado","success")})}catch(B){S.innerHTML=`<div class="tax-empty"><h3>Error al calcular</h3><p>${B.message}</p></div>`}}}u.querySelectorAll("[data-iva-mode]").forEach(y=>{y.addEventListener("click",()=>{T=y.dataset.ivaMode,ia(u)})});const m=async()=>{var S,D;$=Number(((S=u.querySelector("#iva-mes"))==null?void 0:S.value)||$),r=Number(((D=u.querySelector("#iva-anio"))==null?void 0:D.value)||r);const y=localStorage.getItem(`saldo_anterior_${r}_${$}`),F=y!==null?Number(y):await da(r,$),M=u.querySelector("#iva-saldo-favor-previo");M&&(M.value=F),A()};(N=u.querySelector("#iva-mes"))==null||N.addEventListener("change",m),(V=u.querySelector("#iva-anio"))==null||V.addEventListener("change",m),(_=u.querySelector("#iva-saldo-favor-previo"))==null||_.addEventListener("change",y=>{const F=Math.max(0,Number(y.target.value)||0);localStorage.setItem(`saldo_anterior_${r}_${$}`,String(F)),A()}),A()}function Sa(u,f,x){var xa,ha,ya;const{mes:A,anio:m,mesNombre:N,nextMes:V,nextAnio:_,saldoAnterior:y=0,ingresos:F=[],gastos:M=[]}=x,S=Ta(),D=f.ventasPorTarifa||{},k=f.comprasPorTarifa||{},R=f.totalVentasNeto+f.debitoFiscal,X=f.totalVentasNeto,B=f.debitoFiscal,n=Object.values(k).reduce((h,w)=>h+(w.total||0),0),E=Object.values(k).reduce((h,w)=>h+(w.iva||0),0),j=Object.entries(k).filter(([h])=>Number(h)>0).reduce((h,[,w])=>h+(w.total||0),0),s=((xa=k[0]||k[0])==null?void 0:xa.total)||0,L=f.creditoFiscal||0,J=Math.max(0,E-L),g=Math.max(0,B-L),O=Math.min(y,g),q=f.ivaPagar||0,H=f.saldoFavor||0;function U(h){return h===0?"0%":h===.5?"0,5%":h===4.1?"4% (Servicios aéreos internacionales)":`${h}%`}const G=(h,w)=>`
      <div class="d150-input" data-copy-val="${Number(h||0)}" data-copy-label="${w}" title="Clic para copiar valor numérico">
        <span>${b(h)}</span>
        ${Y}
      </div>
    `,ka=Object.keys(D).map(Number).filter(h=>{var w;return(((w=D[h])==null?void 0:w.total)||0)>0}).sort((h,w)=>w-h).map(h=>{const w=U(h),la=D[h].total,ra=D[h].iva;return`
        <div class="d150-accordion open">
          <div class="d150-accordion-head" onclick="this.parentElement.classList.toggle('open')">
            <span>Tarifa ${w}</span>
            <svg class="d150-chevron" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg>
          </div>
          <div class="d150-accordion-body">
            <div class="d150-field"><label>Total ventas a ${w}</label>${G(la,`Ventas ${w}`)}</div>
            ${h>0?`<div class="d150-field"><label>Monto del impuesto a ${w}</label>${G(ra,`IVA Ventas ${w}`)}</div>`:""}
          </div>
        </div>
      `}).join(""),Fa=Object.keys(k).map(Number).filter(h=>{var w;return(((w=k[h])==null?void 0:w.total)||0)>0}).sort((h,w)=>w-h).map(h=>{const w=U(h),la=k[h].total,ra=k[h].iva;return`
        <div class="d150-accordion open">
          <div class="d150-accordion-head" onclick="this.parentElement.classList.toggle('open')">
            <span>Compras a ${w}</span>
            <svg class="d150-chevron" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg>
          </div>
          <div class="d150-accordion-body">
            <div class="d150-field"><label>Total importe compras a ${w}</label>${G(la,`Compras ${w}`)}</div>
            ${h>0?`<div class="d150-field"><label>Impuesto soportado a ${w}</label>${G(ra,`IVA Compras ${w}`)}</div>`:""}
          </div>
        </div>
      `}).join(""),Na=s>0?`
      <div class="d150-accordion open">
        <div class="d150-accordion-head" onclick="this.parentElement.classList.toggle('open')">
          <span>Compras sin IVA soportado o no acreditable</span>
          <svg class="d150-chevron" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg>
        </div>
        <div class="d150-accordion-body">
          <div class="d150-field"><label>Total importe compras sin IVA soportado</label>${G(s,"Compras sin IVA")}</div>
        </div>
      </div>`:"",_a=q>0?"err":"ok",Pa=q>0?`El formulario D-150 determina <strong>${b(g)}</strong> en el período corriente. Tras aplicar tu saldo previo de <strong>${b(y)}</strong>, debés cancelar <strong>${b(q)}</strong> en banco antes del <strong>15 de ${V} ${_}</strong>.`:`El formulario D-150 determina <strong>${b(g)}</strong> en el período corriente. Con tu saldo a favor de <strong>${b(y)}</strong> en Cuenta Tributaria, Hacienda compensa el monto automáticamente: <strong>₡0,00 a pagar en banco</strong> y te queda un remanente de <strong>${b(H)}</strong>.`;u.innerHTML=`
      <div class="d150-tribu">
        <div class="d150-banner">
          <div>
            <div class="d150-breadcrumb"><a href="#/impuestos">Panel Fiscal</a> / <strong>Formulario 150 — Impuesto al Valor Agregado</strong></div>
            <h3 class="d150-title">Réplica D-150 · ${N} ${m}</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="fx-btn fx-btn-outline fx-btn-sm" id="btn-rep-pdf-iva">${K} PDF</button>
            <button type="button" class="fx-btn fx-btn-outline fx-btn-sm" id="btn-rep-xls-iva">${Q} Excel</button>
          </div>
        </div>

        <div class="d150-layout">
          <div class="d150-main">
            <div class="d150-card">
              <h3>1. Ventas generales (tocá cualquier casilla para copiar)</h3>
              ${ka||'<p class="d150-nota">Sin ventas registradas en este período.</p>'}
              <div class="dotted"></div>
              <div class="d150-row total"><span>Total ventas generales</span><span class="value">${b(R)}</span></div>
              <div class="d150-row total"><span>Total ventas generales gravadas</span><span class="value">${b(X)}</span></div>
              <div class="d150-row total"><span>Monto del impuesto ventas generales</span><span class="value">${b(B)}</span></div>
            </div>

            <div class="d150-card">
              <h3>2. Compras totales</h3>
              ${Fa||'<p class="d150-nota">Sin compras registradas en este período.</p>'}
              ${Na}
              <div class="dotted"></div>
              <div class="d150-row total"><span>Total importe compras</span><span class="value">${b(n)}</span></div>
              ${s>0?`<div class="d150-row"><span>Compras sin IVA soportado o no acreditable</span><span class="value">${b(s)}</span></div>`:""}
              ${j>0?`<div class="d150-row"><span>Compras con IVA soportado</span><span class="value">${b(j)}</span></div>`:""}
              <div class="d150-row"><span>Total impuesto soportado</span><span class="value">${b(E)}</span></div>
              <div class="d150-row total"><span>Total crédito fiscal del período</span><span class="value">${b(L)}</span></div>
              <div class="d150-row total"><span>Total importe de gasto para utilidades</span><span class="value">${b(J)}</span></div>
            </div>

            <div class="d150-card">
              <h3>3. Cálculo del impuesto y Cuenta Tributaria</h3>
              <div class="d150-row"><span>Débito fiscal (ventas del período)</span><span class="value">${b(B)}</span></div>
              <div class="d150-row"><span>Crédito fiscal (compras del período)</span><span class="value">${b(L)}</span></div>
              <div class="dotted"></div>
              <div class="d150-row total"><span>Impuesto determinado del período (Casilla 59)</span><span class="value">${b(g)}</span></div>
              ${y>0?`
                <div class="d150-row" style="color:var(--accent-dark);font-weight:600;"><span>Créditos disponibles Cuenta Tributaria</span><span class="value">+ ${b(y)}</span></div>
                <div class="d150-row" style="color:var(--status-ok-fg);"><span>Compensación automática aplicada</span><span class="value">− ${b(O)}</span></div>
              `:""}
              <div class="dotted"></div>
              <div class="d150-row total" style="color:${q>0?"var(--status-err-fg)":"var(--status-ok-fg)"};font-size:15px;">
                <span>${q>0?"Total neto a pagar en banco":"Monto a pagar en banco (100% Compensado)"}</span>
                <span class="value">${b(q)}</span>
              </div>
              ${H>0?`
                <div class="d150-row total" style="color:var(--accent-dark);">
                  <span>Nuevo saldo a favor remanente</span>
                  <span class="value">${b(H)}</span>
                </div>
              `:""}
            </div>

            <div class="fx-advisor ${_a==="ok"?"saving":""}">
              <div>
                <div class="fx-advisor-title">Liquidación en TRIBU-CR (D-150)</div>
                <div class="fx-advisor-desc">${Pa}</div>
              </div>
            </div>
          </div>

          <aside class="d150-resumen">
            <h4>Resumen Contribuyente</h4>
            <div class="d150-resumen-row"><span>Identificación</span><span>${S.cedula}</span></div>
            <div class="d150-resumen-row"><span>Nombre</span><span style="font-family:var(--font);">${S.nombre}</span></div>
            <div class="d150-resumen-divider"></div>
            <div class="d150-resumen-row"><span>Período</span><span>${String(A).padStart(2,"0")}/${m}</span></div>
            <div class="d150-resumen-row"><span>Formulario</span><span>D-150 IVA</span></div>
            <div class="d150-resumen-row"><span>Vigencia</span><span>01/${String(A).padStart(2,"0")} – ${new Date(m,A,0).getDate()}/${String(A).padStart(2,"0")}</span></div>
            <div class="d150-resumen-divider"></div>
            <div class="d150-resumen-row d150-resumen-total"><span>Débito fiscal</span><span>${b(B)}</span></div>
            <div class="d150-resumen-row d150-resumen-total"><span>Crédito fiscal</span><span>${b(L)}</span></div>
            <div class="d150-resumen-row"><span>Impuesto período</span><span>${b(g)}</span></div>
            ${y>0?`<div class="d150-resumen-row"><span>Saldo Tribu-CR</span><span>+ ${b(y)}</span></div>`:""}
            <div class="d150-resumen-divider"></div>
            <div class="d150-resumen-row d150-resumen-total" style="color:${q>0?"var(--status-err-fg)":"var(--status-ok-fg)"}">
              <span>${q>0?"A pagar":"Remanente"}</span>
              <span>${b(q>0?q:H)}</span>
            </div>
            <div style="margin-top:10px;">
              <span class="fx-status-chip ${q>0?"err":"ok"}" style="width:100%;justify-content:center;">
                ${q>0?"Pendiente de pago":"Compensado (₡0 a pagar)"}
              </span>
            </div>
          </aside>
        </div>
      </div>
    `,aa(u),(ha=u.querySelector("#btn-rep-pdf-iva"))==null||ha.addEventListener("click",()=>{va(f,{mes:A,anio:m},F),z("PDF de IVA generado","success")}),(ya=u.querySelector("#btn-rep-xls-iva"))==null||ya.addEventListener("click",()=>{fa(f,{mes:A,anio:m},F,M),z("Excel de IVA generado","success")})}async function na(u){var x,A;u.innerHTML=`
      <div class="fx-ctrl-bar">
        <div class="fx-ctrl-group">
          <select id="renta-anio" class="fx-select" aria-label="Año fiscal Renta">
            ${[e-4,e-3,e-2,e-1,e].map(m=>`<option value="${m}" ${m===c?"selected":""}>Año fiscal ${m}</option>`).join("")}
          </select>
          <label class="tax-toggle" title="Permite deducir automáticamente el 25% de los ingresos brutos sin respaldar gastos">
            <input type="checkbox" id="renta-deduccion-unica" ${P?"checked":""}>
            <div class="tax-toggle-track"></div>
            <span class="tax-toggle-label">Deducción única 25%</span>
          </label>
        </div>

        <div class="fx-view-switch" role="group" aria-label="Modo de visualización Renta">
          <button type="button" class="fx-view-switch-btn ${I==="calc"?"active":""}" data-renta-mode="calc">
            Resumen Guiado
          </button>
          <button type="button" class="fx-view-switch-btn ${I==="replica"?"active":""}" data-renta-mode="replica">
            Formulario D-101
          </button>
        </div>
      </div>

      <div id="renta-result" style="display:flex;flex-direction:column;gap:14px;"></div>
    `;async function f(){var N,V,_,y,F,M,S;c=Number(((N=u.querySelector("#renta-anio"))==null?void 0:N.value)||c),P=!!((V=u.querySelector("#renta-deduccion-unica"))!=null&&V.checked);const m=u.querySelector("#renta-result");if(m){m.innerHTML='<div style="text-align:center;padding:36px;"><div class="boot-spinner" style="width:28px;height:28px;border-width:3px;display:inline-block;"></div></div>';try{const D=await ca(c,i,!1);if(window.location.hash!==o)return;const k=D.ingresosAnio||[],R=D.gastosAnio||[],X=k.reduce((g,O)=>g+(Number(O.monto_bruto||0)-Number(O.monto_iva||0)),0),B=R.filter(g=>g.deducible!==!1).reduce((g,O)=>g+(Number(O.monto_bruto||0)-Number(O.monto_iva||0)),0),n=pa({year:c,ingresosBrutos:X,gastosDeducibles:B,usarDeduccionUnica:P,hijos:0,tieneConyuge:!1}),E=pa({year:c,ingresosBrutos:X,gastosDeducibles:B,usarDeduccionUnica:!P,hijos:0,tieneConyuge:!1}),j=ja(n.impuestoNeto,c+1);if(I==="replica"){Ia(m,n,{selAnio:c,parciales:j});return}const s=n.impuestoNeto>0,L=n.impuestoNeto-E.impuestoNeto,J=Math.max(...n.desgloseTrmos.map(g=>g.baseGravable||0),1);m.innerHTML=`
          <!-- Veredicto Renta -->
          <section class="fx-verdict ${s?"is-pay":"is-ok"}">
            <div class="fx-verdict-top">
              <div>
                <div class="fx-verdict-eyebrow">
                  <span class="fx-status-chip ${s?"warn":"ok"}">
                    ${s?"Impuesto estimado sobre utilidades":"Exento · ₡0 a pagar"}
                  </span>
                  <span class="fx-status-chip info">Período ${c} · Vence 15 Mar ${c+1}</span>
                </div>
                <div class="fx-verdict-amount">${l(n.impuestoNeto)}</div>
                <div class="fx-verdict-caption">
                  Tasa efectiva del <strong>${n.tasaEfectiva.toFixed(2)}%</strong> aplicando ${n.usarDeduccionUnica?"Deducción Única del 25%":"Gastos Deducibles Reales"}.
                </div>
              </div>

              <div class="fx-verdict-actions">
                <button type="button" class="fx-btn fx-btn-primary" id="btn-save-renta">${Aa} Guardar</button>
                <button type="button" class="fx-btn fx-btn-outline" id="btn-pdf-renta">${K} PDF</button>
                <button type="button" class="fx-btn fx-btn-outline" id="btn-excel-renta">${Q} Excel</button>
              </div>
            </div>

            <div class="fx-verdict-pillars">
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">Ingresos Netos Año</div>
                <div class="fx-pillar-val ok">${l(n.ingresosBrutos)}</div>
              </div>
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">${n.usarDeduccionUnica?"Deducción 25%":"Gastos Deducibles"}</div>
                <div class="fx-pillar-val err">${l(n.deduccionAplicada)}</div>
              </div>
              <div class="fx-pillar">
                <div class="fx-pillar-lbl">Renta Neta Gravable</div>
                <div class="fx-pillar-val teal">${l(n.rentaNeta)}</div>
              </div>
            </div>
          </section>

          <!-- Asesor Inteligente: Gastos Reales vs Deducción 25% -->
          ${X>0?`
            <div class="fx-advisor ${L>0?"saving":""}">
              <div>
                <div class="fx-advisor-title">
                  ${L>0?`Podés ahorrar ${l(L)} cambiando de método`:L<0?`Estás usando la opción más favorable (ahorrándote ${l(Math.abs(L))})`:"Ambos métodos generan exactamente el mismo impuesto"}
                </div>
                <div class="fx-advisor-desc">
                  ${P?`Con gastos reales pagarías <strong>${l(E.impuestoNeto)}</strong> frente a <strong>${l(n.impuestoNeto)}</strong> con deducción única 25%.`:`Con deducción única 25% pagarías <strong>${l(E.impuestoNeto)}</strong> frente a <strong>${l(n.impuestoNeto)}</strong> con gastos reales.`}
                </div>
              </div>
              ${L>0?`
                <button type="button" class="fx-btn fx-btn-accent fx-btn-sm" id="btn-switch-deduccion">
                  ${P?"Usar Gastos Reales":"Activar Deducción 25%"}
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
                  <span class="fx-step-badge">${l(n.rentaNeta)}</span>
                </div>
                <div class="fx-step-body">
                  <div class="fx-line">
                    <span class="fx-line-lbl">Ingresos brutos anuales (netos de IVA)</span>
                    <span class="fx-line-val">${l(n.ingresosBrutos)}</span>
                  </div>
                  <div class="fx-line">
                    <span class="fx-line-lbl">${n.usarDeduccionUnica?"Deducción única legal (25%)":"Costos y gastos deducibles"}</span>
                    <span class="fx-line-val">− ${l(n.deduccionAplicada)}</span>
                  </div>
                  <div class="fx-line total">
                    <span class="fx-line-lbl">Renta neta gravable</span>
                    <span class="fx-line-val">${l(n.rentaNeta)}</span>
                  </div>
                </div>
              </div>

              <!-- Escala progresiva visual -->
              <div class="fx-step-card s-final">
                <div class="fx-step-head">
                  <div class="fx-step-head-left">
                    <span class="fx-step-num">2</span>
                    <span class="fx-step-title">Escala Progresiva DGT · ${c}</span>
                  </div>
                  <span class="fx-step-badge">${l(n.impuestoBruto)}</span>
                </div>
                <div class="fx-step-body" style="padding-top:12px;">
                  ${n.desgloseTrmos.length===0?`
                    <p class="fx-guide-text">Sin renta gravable registrada para ${c}.</p>
                  `:`
                    <div class="fx-bracket-list">
                      ${n.desgloseTrmos.map(g=>{const O=Math.max(6,Math.round(g.baseGravable/J*100));return`
                          <div class="fx-bracket-item">
                            <div class="fx-bracket-top">
                              <span class="fx-bracket-rate">
                                <span class="fx-rate-pill ${g.tasa===0?"zero":""}">${g.tasa===0?"0% Exento":`${g.tasa}%`}</span>
                                Base ${l(g.baseGravable)}
                              </span>
                              <span class="fx-bracket-tax">${l(g.impuesto)}</span>
                            </div>
                            <div class="fx-bracket-bar"><div class="fx-bracket-fill" style="width:${O}%"></div></div>
                            <div class="fx-bracket-meta">
                              <span>Desde ${l(g.desde)}</span>
                              <span>Hasta ${g.hasta===1/0?"en adelante":l(g.hasta)}</span>
                            </div>
                          </div>
                        `}).join("")}
                    </div>
                  `}
                </div>
              </div>

              <!-- Pagos Parciales -->
              ${j.totalPagos>0?`
                <div class="fx-card">
                  <div class="fx-card-head">
                    <div>
                      <h4 class="fx-card-title">Pagos Parciales Proyectados · ${c+1}</h4>
                      <div class="fx-card-sub">Adelantos trimestrales del 25% sobre el impuesto del período anterior</div>
                    </div>
                  </div>
                  <div class="fx-card-body">
                    <div class="fx-parciales-grid">
                      ${j.pagos.map(g=>`
                        <div class="fx-cal-row" style="cursor:default;">
                          <div class="fx-cal-date">
                            <span class="day">${g.fecha_limite.split("/")[0]}</span>
                            <span class="mon">${g.mesNombre.substring(0,3).toUpperCase()}</span>
                          </div>
                          <div class="fx-cal-meta">
                            <div class="fx-cal-title">${l(g.monto)}</div>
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
                Presentá la declaración anual de utilidades antes del <strong>15 de marzo de ${c+1}</strong>. Copiá cada casilla con un clic:
              </p>

              <div class="fx-copy-list">
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Ingresos brutos anuales</div>
                    <div class="fx-copy-row-val">${l(n.ingresosBrutos)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${n.ingresosBrutos}" data-copy-label="Ingresos brutos">${Y} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">${n.usarDeduccionUnica?"Deducción única 25%":"Gastos deducibles"}</div>
                    <div class="fx-copy-row-val">${l(n.deduccionAplicada)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${n.deduccionAplicada}" data-copy-label="Deducción">${Y} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Renta neta gravable</div>
                    <div class="fx-copy-row-val">${l(n.rentaNeta)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${n.rentaNeta}" data-copy-label="Renta neta">${Y} Copiar</button>
                </div>
                <div class="fx-copy-row">
                  <div class="fx-copy-row-info">
                    <div class="fx-copy-row-lbl">Impuesto neto a pagar</div>
                    <div class="fx-copy-row-val">${l(n.impuestoNeto)}</div>
                  </div>
                  <button type="button" class="fx-btn-copy" data-copy-val="${n.impuestoNeto}" data-copy-label="Impuesto neto">${Y} Copiar</button>
                </div>
              </div>

              <button type="button" class="fx-btn fx-btn-outline" id="btn-open-d101-replica" style="width:100%;">
                Abrir vista Formulario D-101 →
              </button>
            </aside>
          </section>
        `,aa(m),(_=m.querySelector("#btn-switch-deduccion"))==null||_.addEventListener("click",()=>{P=!P;const g=u.querySelector("#renta-deduccion-unica");g&&(g.checked=P),f()}),(y=m.querySelector("#btn-open-d101-replica"))==null||y.addEventListener("click",()=>{I="replica",na(u)}),(F=m.querySelector("#btn-save-renta"))==null||F.addEventListener("click",async()=>{try{await(await wa()).from("tax_renta_declarations").upsert({periodo_anio:c,ingresos_brutos:n.ingresosBrutos,gastos_deducibles:n.deduccionAplicada,renta_neta:n.rentaNeta,impuesto_bruto:n.impuestoBruto,impuesto_neto:n.impuestoNeto,usa_deduccion_unica:n.usarDeduccionUnica,desglose:n,estado:"guardado"},{onConflict:"periodo_anio"}),z("Declaración de Renta guardada correctamente","success")}catch(g){z("Error al guardar: "+g.message,"error")}}),(M=m.querySelector("#btn-pdf-renta"))==null||M.addEventListener("click",()=>{ua(n),z("PDF de Renta generado","success")}),(S=m.querySelector("#btn-excel-renta"))==null||S.addEventListener("click",()=>{ba(n),z("Excel de Renta generado","success")})}catch(D){m.innerHTML=`<div class="tax-empty"><h3>Error al calcular</h3><p>${D.message}</p></div>`}}}u.querySelectorAll("[data-renta-mode]").forEach(m=>{m.addEventListener("click",()=>{I=m.dataset.rentaMode,na(u)})}),(x=u.querySelector("#renta-anio"))==null||x.addEventListener("change",f),(A=u.querySelector("#renta-deduccion-unica"))==null||A.addEventListener("change",f),f()}function Ia(u,f,{selAnio:x}){var N,V;const A=Ta(),m=(_,y)=>`
      <div class="d150-input" data-copy-val="${Number(_||0)}" data-copy-label="${y}" title="Clic para copiar valor numérico">
        <span>${b(_)}</span>
        ${Y}
      </div>
    `;u.innerHTML=`
      <div class="d150-tribu">
        <div class="d150-banner">
          <div>
            <div class="d150-breadcrumb"><a href="#/impuestos">Panel Fiscal</a> / <strong>Formulario 101 — Impuesto sobre la Renta</strong></div>
            <h3 class="d150-title">Réplica D-101 · Ejercicio Fiscal ${x}</h3>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="fx-btn fx-btn-outline fx-btn-sm" id="btn-rep-pdf-renta">${K} PDF</button>
            <button type="button" class="fx-btn fx-btn-outline fx-btn-sm" id="btn-rep-xls-renta">${Q} Excel</button>
          </div>
        </div>

        <div class="d150-layout">
          <div class="d150-main">
            <div class="d150-card">
              <h3>1. Ingresos y Deducciones (tocá cualquier casilla para copiar)</h3>
              <div class="d150-field"><label>Total ingresos brutos del período fiscal (netos de IVA)</label>${m(f.ingresosBrutos,"Ingresos brutos")}</div>
              <div class="d150-field"><label>${f.usarDeduccionUnica?"Deducción única aplicada (25%)":"Total costos y gastos deducibles"}</label>${m(f.deduccionAplicada,"Deducciones")}</div>
              <div class="dotted"></div>
              <div class="d150-row total"><span>Renta neta gravable del período</span><span class="value">${b(f.rentaNeta)}</span></div>
            </div>

            <div class="d150-card">
              <h3>2. Liquidación por Tramos Progresivos</h3>
              ${f.desgloseTrmos.length===0?'<p class="d150-nota">Sin base gravable sujeta a impuesto.</p>':f.desgloseTrmos.map(_=>`
                <div class="d150-row">
                  <span>Tramo ${_.tasa}% (Base: ${b(_.baseGravable)})</span>
                  <span class="value">${b(_.impuesto)}</span>
                </div>
              `).join("")}
              <div class="dotted"></div>
              <div class="d150-row total"><span>Impuesto determinado (bruto)</span><span class="value">${b(f.impuestoBruto)}</span></div>
              ${f.totalCreditos>0?`<div class="d150-row"><span>(−) Créditos fiscales familiares</span><span class="value">− ${b(f.totalCreditos)}</span></div>`:""}
              <div class="d150-row total" style="color:${f.impuestoNeto>0?"var(--status-err-fg)":"var(--status-ok-fg)"};font-size:15px;">
                <span>Total impuesto neto sobre la renta a pagar</span>
                <span class="value">${b(f.impuestoNeto)}</span>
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
            <div class="d150-resumen-row"><span>Renta neta</span><span>${b(f.rentaNeta)}</span></div>
            <div class="d150-resumen-row"><span>Tasa efectiva</span><span>${f.tasaEfectiva.toFixed(2)}%</span></div>
            <div class="d150-resumen-divider"></div>
            <div class="d150-resumen-row d150-resumen-total" style="color:${f.impuestoNeto>0?"var(--status-err-fg)":"var(--status-ok-fg)"}">
              <span>Impuesto neto</span>
              <span>${b(f.impuestoNeto)}</span>
            </div>
          </aside>
        </div>
      </div>
    `,aa(u),(N=u.querySelector("#btn-rep-pdf-renta"))==null||N.addEventListener("click",()=>{ua(f),z("PDF de Renta generado","success")}),(V=u.querySelector("#btn-rep-xls-renta"))==null||V.addEventListener("click",()=>{ba(f),z("Excel de Renta generado","success")})}function Da(u){const f=[{type:"balance",tone:"navy",title:"Balance General",desc:"Fotografía financiera de activos, pasivos y patrimonio.",icon:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 6l3 1m0 0l-3 9a5 5 0 006 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5 5 0 006 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"/></svg>',formats:["pdf","excel"]},{type:"resultados",tone:"green",title:"Estado de Resultados",desc:"Pérdidas, ganancias y utilidad neta del período elegido.",icon:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',formats:["pdf","excel"]},{type:"iva",tone:"teal",title:"Reporte IVA Mensual (D-150)",desc:"Débito fiscal, crédito deducible y desglose por tarifa.",icon:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11m16-11v11"/></svg>',formats:["pdf","excel"]},{type:"renta",tone:"amber",title:"Reporte Renta Anual (D-101)",desc:"Tramos progresivos, deducciones aplicadas e impuesto neto.",icon:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>',formats:["pdf","excel"]},{type:"libro",tone:"green",title:"Libro de Ingresos y Egresos",desc:"Detalle completo en hoja de cálculo de todos los comprobantes.",icon:'<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path stroke-linecap="round" stroke-linejoin="round" d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',formats:["excel"]}];u.innerHTML=`
      <div class="fx-reports-bar">
        <div>
          <strong style="font-size:14px;color:var(--heading-color);">Centro de Reportes Contables</strong>
          <div style="font-size:12px;color:var(--text-soft);">Elegí el período y descargá en PDF listo para presentar o en Excel editable.</div>
        </div>
        <div class="fx-ctrl-group">
          <select id="rep-mes" class="fx-select" aria-label="Mes del reporte">
            <option value="0">Anual completo</option>
            ${W.map((x,A)=>`<option value="${A+1}" ${A+1===i?"selected":""}>${x}</option>`).join("")}
          </select>
          <select id="rep-anio" class="fx-select" aria-label="Año del reporte">
            ${[e-2,e-1,e,e+1].map(x=>`<option value="${x}" ${x===e?"selected":""}>${x}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="fx-reports-grid">
        ${f.map(x=>`
          <article class="fx-report-card">
            <div class="fx-report-left">
              <div class="fx-report-icon ${x.tone}">${x.icon}</div>
              <div class="fx-report-info">
                <h4>${x.title}</h4>
                <p>${x.desc}</p>
              </div>
            </div>
            <div class="fx-report-actions">
              ${x.formats.includes("pdf")?`<button type="button" class="fx-btn fx-btn-outline fx-btn-sm btn-report" data-type="${x.type}" data-format="pdf">${K} PDF</button>`:""}
              ${x.formats.includes("excel")?`<button type="button" class="fx-btn fx-btn-outline fx-btn-sm btn-report" data-type="${x.type}" data-format="excel">${Q} Excel</button>`:""}
            </div>
          </article>
        `).join("")}
      </div>
    `,u.querySelectorAll(".btn-report").forEach(x=>{x.addEventListener("click",async()=>{var F,M;const A=x.dataset.type,m=x.dataset.format,N=Number(((F=u.querySelector("#rep-mes"))==null?void 0:F.value)||0),V=Number(((M=u.querySelector("#rep-anio"))==null?void 0:M.value)||e),_=N>0?`${W[N-1]} ${V}`:`Año ${V}`,y=x.innerHTML;x.disabled=!0,x.textContent="Generando…";try{const S=await ca(V,N,!1),D=N>0?S.ingresosMes:S.ingresosAnio,k=N>0?S.gastosMes:S.gastosAnio;if(A==="balance"){const R=La({ingresos:D,gastos:k,periodo:_});m==="pdf"?await Oa(R):await za(R)}else if(A==="resultados"){const R=Ba(D,k,_);m==="pdf"?await qa(R):await Ha(R)}else if(A==="iva"){const R=Ca(D,k);m==="pdf"?await va(R,{mes:N||1,anio:V},D,k):await fa(R,{mes:N||1,anio:V},D,k)}else if(A==="renta"){const R=D.reduce((n,E)=>n+Number(E.monto_bruto||0)-Number(E.monto_iva||0),0),X=k.filter(n=>n.deducible!==!1).reduce((n,E)=>n+Number(E.monto_bruto||0)-Number(E.monto_iva||0),0),B=pa({year:V,ingresosBrutos:R,gastosDeducibles:X,hijos:0,tieneConyuge:!1});m==="pdf"?await ua(B):await ba(B)}else A==="libro"&&await Ua(D,k,_);z(`Reporte ${A.toUpperCase()} (${m.toUpperCase()}) descargado`,"success")}catch(S){z("Error al generar reporte: "+S.message,"error")}finally{x.disabled=!1,x.innerHTML=y}})})}ga()}export{Qa as impuestosDeclaracionesView};
