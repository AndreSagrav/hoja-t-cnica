import{D as G,e as ma,t as L,g as ea}from"./index-8182467c.js";import{M as U,m as ba,f as ta,g as fa,d as ha,c as ra,a as sa,b as u,e as xa}from"./tax-data-df51e4e0.js";async function K(){return window.jspdf||(await oa("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js"),await oa("https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.4/jspdf.plugin.autotable.min.js")),window.jspdf}async function J(){return window.XLSX||await oa("https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js"),window.XLSX}function oa(a){return new Promise((d,i)=>{if(document.querySelector(`script[src="${a}"]`)){d();return}const e=document.createElement("script");e.src=a,e.onload=d,e.onerror=()=>i(new Error("Failed to load: "+a)),document.head.appendChild(e)})}const $={navy:[13,50,112],navyDeep:[7,31,80],blue:[26,79,160],accent:[0,194,168],green:[27,94,32],red:[192,57,43],gold:[240,180,41],textDark:[15,23,42],textMid:[71,85,105],textSoft:[148,163,184],white:[255,255,255],bgLight:[244,246,251],border:[226,230,240]};async function na(a,d,i,e){const{jsPDF:o}=await K(),s=new o,l=U[d.mes-1],y=`Reporte IVA — ${l} ${d.anio}`;Q(s,y);let S=58;s.setFontSize(11),s.setFont("helvetica","bold"),s.setTextColor(...$.navy),s.text("Resumen del Período",14,S),S+=8;const B=[["Total Ingresos (sin IVA)",n(a.totalVentasNeto)],["Débito Fiscal (IVA cobrado)",n(a.debitoFiscal)],["Total Gastos Deducibles (sin IVA)",n(a.totalComprasNeto)],["Crédito Fiscal (IVA pagado)",n(a.creditoFiscal)],["Saldo a favor anterior",n(a.saldoFavorAnterior)],["",""],["IVA A PAGAR",n(a.ivaPagar)],["Saldo a favor (si aplica)",n(a.saldoFavor)]];if(s.autoTable({startY:S,head:[["Concepto","Monto (₡)"]],body:B,theme:"grid",headStyles:{fillColor:$.navy,textColor:$.white,fontStyle:"bold",fontSize:10},styles:{fontSize:10,cellPadding:5,lineColor:$.border,lineWidth:.3},alternateRowStyles:{fillColor:[248,249,252]},columnStyles:{1:{halign:"right",fontStyle:"bold"}},didParseCell:m=>{m.row.index===6&&(m.cell.styles.fontStyle="bold",m.cell.styles.fillColor=[232,245,233])}}),S=s.lastAutoTable.finalY+12,Object.keys(a.ventasPorTarifa).length>0){s.setFont("helvetica","bold"),s.setTextColor(...$.navy),s.text("Desglose de Ventas por Tarifa IVA",14,S),S+=6;const m=Object.entries(a.ventasPorTarifa).map(([g,j])=>[`${g}%`,String(j.count),n(j.base),n(j.iva),n(j.total)]);s.autoTable({startY:S,head:[["Tarifa","Cant.","Base","IVA","Total"]],body:m,theme:"grid",headStyles:{fillColor:$.blue,textColor:$.white},styles:{fontSize:9},columnStyles:{2:{halign:"right"},3:{halign:"right"},4:{halign:"right"}}}),S=s.lastAutoTable.finalY+12}if(i.length>0&&S<240){s.setFont("helvetica","bold"),s.setTextColor(...$.navy),s.text("Detalle de Ingresos",14,S),S+=6;const m=i.map(g=>{var j;return[W(g.fecha),((j=g.descripcion)==null?void 0:j.slice(0,30))||"",g.cliente||"",`${g.tarifa_iva}%`,n(g.monto_iva),n(g.monto_bruto)]});s.autoTable({startY:S,head:[["Fecha","Descripción","Cliente","IVA%","IVA","Total"]],body:m,theme:"striped",headStyles:{fillColor:$.green,textColor:$.white},styles:{fontSize:8},columnStyles:{4:{halign:"right"},5:{halign:"right"}}})}Z(s),s.save(`IVA_${l}_${d.anio}.pdf`)}async function la(a){const{jsPDF:d}=await K(),i=new d,e=`Impuesto sobre la Renta — Año ${a.year}`;Q(i,e);let o=58;const s=[["Ingresos Brutos Anuales",n(a.ingresosBrutos)],[a.usarDeduccionUnica?"Deducción Única (25%)":"Gastos Deducibles",n(a.deduccionAplicada)],["Renta Neta Gravable",n(a.rentaNeta)],["",""],["Impuesto Bruto (por tramos)",n(a.impuestoBruto)],["(-) Crédito por cónyuge",n(a.creditoConyuge)],["(-) Crédito por hijos",n(a.creditoHijos)],["(-) Pagos parciales realizados",n(a.pagosParcialesRealizados)],["(-) Retenciones aplicadas",n(a.retencionesAplicadas)],["",""],["IMPUESTO NETO A PAGAR",n(a.impuestoNeto)],["Tasa efectiva",`${a.tasaEfectiva.toFixed(2)}%`]];if(i.autoTable({startY:o,head:[["Concepto","Monto (₡)"]],body:s,theme:"grid",headStyles:{fillColor:$.navy,textColor:$.white,fontStyle:"bold"},styles:{fontSize:10,cellPadding:4},columnStyles:{1:{halign:"right"}},didParseCell:l=>{l.row.index===10&&(l.cell.styles.fontStyle="bold",l.cell.styles.fillColor=[232,245,233])}}),o=i.lastAutoTable.finalY+12,a.desgloseTrmos.length>0){i.setFont("helvetica","bold"),i.setTextColor(...$.navy),i.text("Desglose por Tramos de Renta",14,o),o+=6;const l=a.desgloseTrmos.map(y=>[`${y.tasa}%`,n(y.desde),y.hasta===1/0?"En adelante":n(y.hasta),n(y.baseGravable),n(y.impuesto)]);i.autoTable({startY:o,head:[["Tasa","Desde","Hasta","Base Gravable","Impuesto"]],body:l,theme:"grid",headStyles:{fillColor:$.blue,textColor:$.white},styles:{fontSize:9},columnStyles:{1:{halign:"right"},2:{halign:"right"},3:{halign:"right"},4:{halign:"right"}}})}Z(i,{anio:a.year}),i.save(`Renta_${a.year}.pdf`)}async function ya(a){const{jsPDF:d}=await K(),i=new d;Q(i,`Balance General — ${a.periodo}`);let e=55;const o=[["ACTIVO CORRIENTE","",""],["  Efectivo y equivalentes","",n(a.activos.corriente.efectivo)],["  Cuentas por cobrar","",n(a.activos.corriente.cuentasPorCobrar)],["  Créditos fiscales","",n(a.activos.corriente.creditosFiscales)],["  Total Activo Corriente","",n(a.activos.corriente.total)],["","",""],["ACTIVO NO CORRIENTE","",""],["  Activos fijos","",n(a.activos.noCorriente.activosFijos)],["  (-) Depreciación acumulada","",n(a.activos.noCorriente.depreciacionAcumulada)],["  Total Activo No Corriente","",n(a.activos.noCorriente.total)],["","",""],["TOTAL ACTIVOS","",n(a.activos.total)],["","",""],["PASIVOS","",""],["  Cuentas por pagar","",n(a.pasivos.corriente.cuentasPorPagar)],["  Total Pasivos","",n(a.pasivos.total)],["","",""],["PATRIMONIO","",""],["  Capital","",n(a.patrimonio.capital)],["  Utilidad neta del período","",n(a.patrimonio.utilidadNeta)],["","",""],["TOTAL PASIVO + PATRIMONIO","",n(a.pasivos.total+a.patrimonio.capital)]];i.autoTable({startY:e,head:[["Cuenta","","Monto (₡)"]],body:o,theme:"plain",headStyles:{fillColor:$.navy,textColor:$.white,fontStyle:"bold"},styles:{fontSize:10,cellPadding:3},columnStyles:{2:{halign:"right"}},didParseCell:s=>{const l=s.cell.raw||"";l===l.toUpperCase()&&l.length>2&&(s.cell.styles.fontStyle="bold"),l.includes("TOTAL")&&(s.cell.styles.fontStyle="bold",s.cell.styles.fillColor=$.bgLight)}}),Z(i),i.save(`Balance_General_${a.periodo.replace(/\s/g,"_")}.pdf`)}async function wa(a){const{jsPDF:d}=await K(),i=new d;Q(i,`Estado de Resultados — ${a.periodo}`);let e=55;const o=[["INGRESOS","",""]];for(const[s,l]of Object.entries(a.ingresos.porCategoria))o.push(["  "+s,"",n(l)]);o.push(["  Total Ingresos Netos","",n(a.ingresos.totalNeto)]),o.push(["","",""]),o.push(["GASTOS OPERATIVOS","",""]);for(const[s,l]of Object.entries(a.gastos.porCategoria))o.push(["  "+s,"",n(l)]);o.push(["  Total Gastos","",n(a.gastos.totalNeto)]),o.push(["    De los cuales, deducibles:","",n(a.gastos.deducibles)]),o.push(["    De los cuales, no deducibles:","",n(a.gastos.noDeducibles)]),o.push(["","",""]),o.push(["UTILIDAD BRUTA","",n(a.utilidadBruta)]),o.push(["Margen bruto","",`${a.margenBruto.toFixed(1)}%`]),i.autoTable({startY:e,head:[["Concepto","","Monto (₡)"]],body:o,theme:"plain",headStyles:{fillColor:$.navy,textColor:$.white,fontStyle:"bold"},styles:{fontSize:10,cellPadding:3},columnStyles:{2:{halign:"right"}},didParseCell:s=>{const l=s.cell.raw||"";l===l.toUpperCase()&&l.length>2&&(s.cell.styles.fontStyle="bold")}}),Z(i),i.save(`Estado_Resultados_${a.periodo.replace(/\s/g,"_")}.pdf`)}async function da(a,d,i,e){const o=await J(),s=o.utils.book_new(),l=U[d.mes-1],y=[[`Reporte IVA — ${l} ${d.anio}`],[],["Concepto","Monto (₡)"],["Total Ingresos (sin IVA)",a.totalVentasNeto],["Débito Fiscal (IVA cobrado)",a.debitoFiscal],["Total Gastos Deducibles (sin IVA)",a.totalComprasNeto],["Crédito Fiscal (IVA pagado)",a.creditoFiscal],["Saldo a favor anterior",a.saldoFavorAnterior],[],["IVA A PAGAR",a.ivaPagar],["Saldo a favor",a.saldoFavor]],S=o.utils.aoa_to_sheet(y);if(o.utils.book_append_sheet(s,S,"Resumen"),i.length>0){const B=[["Fecha","Descripción","Cliente","Monto Neto","IVA%","IVA","Total"]];for(const g of i)B.push([W(g.fecha),g.descripcion,g.cliente,Number(g.monto_neto),Number(g.tarifa_iva),Number(g.monto_iva),Number(g.monto_bruto)]);const m=o.utils.aoa_to_sheet(B);o.utils.book_append_sheet(s,m,"Ingresos")}if(e.length>0){const B=[["Fecha","Descripción","Proveedor","Monto Neto","IVA%","IVA","Total","Deducible"]];for(const g of e)B.push([W(g.fecha),g.descripcion,g.proveedor,Number(g.monto_neto),Number(g.tarifa_iva),Number(g.monto_iva),Number(g.monto_bruto),g.deducible?"Sí":"No"]);const m=o.utils.aoa_to_sheet(B);o.utils.book_append_sheet(s,m,"Gastos")}o.writeFile(s,`IVA_${l}_${d.anio}.xlsx`)}async function ca(a){const d=await J(),i=d.utils.book_new(),e=[[`Impuesto sobre la Renta — Año ${a.year}`],[],["Concepto","Monto (₡)"],["Ingresos Brutos Anuales",a.ingresosBrutos],[a.usarDeduccionUnica?"Deducción Única (25%)":"Gastos Deducibles",a.deduccionAplicada],["Renta Neta Gravable",a.rentaNeta],[],["Impuesto Bruto",a.impuestoBruto],["(-) Crédito por cónyuge",a.creditoConyuge],["(-) Crédito por hijos",a.creditoHijos],["(-) Pagos parciales",a.pagosParcialesRealizados],["(-) Retenciones",a.retencionesAplicadas],[],["IMPUESTO NETO A PAGAR",a.impuestoNeto],["Tasa efectiva",`${a.tasaEfectiva.toFixed(2)}%`]],o=d.utils.aoa_to_sheet(e);if(d.utils.book_append_sheet(i,o,"Renta"),a.desgloseTrmos.length>0){const s=[["Tasa","Desde","Hasta","Base Gravable","Impuesto"]];for(const y of a.desgloseTrmos)s.push([`${y.tasa}%`,y.desde,y.hasta===1/0?"En adelante":y.hasta,y.baseGravable,y.impuesto]);const l=d.utils.aoa_to_sheet(s);d.utils.book_append_sheet(i,l,"Tramos")}d.writeFile(i,`Renta_${a.year}.xlsx`)}async function $a(a){const d=await J(),i=d.utils.book_new(),e=[[`Balance General — ${a.periodo}`],[],["ACTIVOS",""],["Activo Corriente",""],["  Efectivo y equivalentes",a.activos.corriente.efectivo],["  Cuentas por cobrar",a.activos.corriente.cuentasPorCobrar],["  Créditos fiscales",a.activos.corriente.creditosFiscales],["  Total Activo Corriente",a.activos.corriente.total],[],["Activo No Corriente",""],["  Activos fijos",a.activos.noCorriente.activosFijos],["  (-) Depreciación",a.activos.noCorriente.depreciacionAcumulada],["  Total Activo No Corriente",a.activos.noCorriente.total],[],["TOTAL ACTIVOS",a.activos.total],[],["PASIVOS",""],["  Cuentas por pagar",a.pasivos.corriente.cuentasPorPagar],["  Total Pasivos",a.pasivos.total],[],["PATRIMONIO",""],["  Capital",a.patrimonio.capital],["  Utilidad neta",a.patrimonio.utilidadNeta],[],["TOTAL PASIVO + PATRIMONIO",a.pasivos.total+a.patrimonio.capital]],o=d.utils.aoa_to_sheet(e);d.utils.book_append_sheet(i,o,"Balance"),d.writeFile(i,`Balance_General_${a.periodo.replace(/\s/g,"_")}.xlsx`)}async function Ca(a){const d=await J(),i=d.utils.book_new(),e=[[`Estado de Resultados — ${a.periodo}`],[],["INGRESOS",""]];for(const[s,l]of Object.entries(a.ingresos.porCategoria))e.push(["  "+s,l]);e.push(["Total Ingresos Netos",a.ingresos.totalNeto]),e.push([]),e.push(["GASTOS",""]);for(const[s,l]of Object.entries(a.gastos.porCategoria))e.push(["  "+s,l]);e.push(["Total Gastos",a.gastos.totalNeto]),e.push(["  Deducibles",a.gastos.deducibles]),e.push(["  No deducibles",a.gastos.noDeducibles]),e.push([]),e.push(["UTILIDAD BRUTA",a.utilidadBruta]),e.push(["Margen bruto",`${a.margenBruto.toFixed(1)}%`]);const o=d.utils.aoa_to_sheet(e);d.utils.book_append_sheet(i,o,"Resultados"),d.writeFile(i,`Estado_Resultados_${a.periodo.replace(/\s/g,"_")}.xlsx`)}async function Ta(a,d,i){const e=await J(),o=e.utils.book_new(),s=[...a.map(m=>({...m,tipo:"Ingreso"})),...d.map(m=>({...m,tipo:"Gasto"}))].sort((m,g)=>new Date(m.fecha)-new Date(g.fecha)),l=[[`Libro de Ingresos y Egresos — ${i}`],[],["Fecha","Tipo","Descripción","Detalle","Monto Neto","IVA","Total","Deducible"]];let y=0,S=0;for(const m of s){const g=Number(m.monto_bruto||0);l.push([W(m.fecha),m.tipo,m.descripcion,m.cliente||m.proveedor||"",Number(m.monto_neto||0),Number(m.monto_iva||0),g,m.tipo==="Gasto"?m.deducible!==!1?"Sí":"No":"N/A"]),m.tipo==="Ingreso"?y+=g:S+=g}l.push([]),l.push(["","","","Total Ingresos:",y,"","",""]),l.push(["","","","Total Gastos:",S,"","",""]),l.push(["","","","Utilidad:",y-S,"","",""]);const B=e.utils.aoa_to_sheet(l);e.utils.book_append_sheet(o,B,"Libro"),e.writeFile(o,`Libro_Ingresos_Egresos_${i.replace(/\s/g,"_")}.xlsx`)}function Q(a,d){a.setFillColor(7,31,80),a.rect(0,0,210,42,"F"),a.setFillColor(13,50,112),a.rect(105,0,105,42,"F"),a.setFillColor(...$.accent),a.rect(0,42,210,2.5,"F"),a.setFillColor(...$.accent),a.rect(14,10,3,18,"F"),a.setFont("helvetica","bold"),a.setFontSize(18),a.setTextColor(...$.white),a.text(d,22,20);let i=G.nombreComercial||"TakTica",e=G.cedulaJuridica||"";try{const o=JSON.parse(localStorage.getItem("innovio_branding_v1")||"null");o!=null&&o.nombreComercial&&(i=String(o.nombreComercial).trim()),o!=null&&o.cedulaJuridica&&(e=String(o.cedulaJuridica).trim())}catch{}a.setFontSize(9),a.setFont("helvetica","normal"),a.setTextColor(200,210,230),a.text(`${i} — Sistema de Gestión Tributaria`,22,28),a.setFontSize(8),a.text(`Cédula: ${e}  |  Generado: ${new Date().toLocaleDateString("es-CR",{day:"2-digit",month:"long",year:"numeric"})}`,22,35),a.setFontSize(10),a.setFont("helvetica","bold"),a.setTextColor(255,255,255),a.text(i,196,15,{align:"right"}),a.setFontSize(7),a.setFont("helvetica","normal"),a.setTextColor(200,210,230),a.text("v2.0",196,20,{align:"right"})}function Z(a,d){const i=a.internal.getNumberOfPages();for(let e=1;e<=i;e++){a.setPage(e),a.setDrawColor(...$.border),a.setLineWidth(.3),a.line(14,285,196,285),a.setFontSize(7),a.setTextColor(...$.textSoft),a.text("Este documento es informativo y no sustituye la declaración oficial ante Hacienda (TRIBU-CR)",14,289);let o="TakTica";try{const s=JSON.parse(localStorage.getItem("innovio_branding_v1")||"null");s!=null&&s.nombreComercial&&(o=String(s.nombreComercial).trim())}catch{}a.setFontSize(7),a.setTextColor(...$.textMid),a.text(`Generado por ${o}`,105,293,{align:"center"}),a.setFontSize(8),a.setFont("helvetica","bold"),a.setTextColor(...$.navy),a.text(`${e} / ${i}`,196,289,{align:"right"}),a.setFillColor(...$.accent),a.rect(0,295,210,1.5,"F")}}function n(a){return"₡"+Number(a||0).toLocaleString("es-CR",{minimumFractionDigits:2,maximumFractionDigits:2})}function W(a){return a?new Date(a).toLocaleDateString("es-CR"):""}async function ka(){const a=ma("/impuestos/declaraciones");a.setTitle("Declaraciones y Reportes"),a.setActions("");const d=a.content(),{mes:i,anio:e}=ba(),o=window.location.hash;let s="iva",l="calc",y="calc";function S(){if(window.location.hash!==o)return;d.innerHTML=`
      <div class="tax-tabs">
        <button class="tax-tab ${s==="iva"?"active":""}" data-tab="iva"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"/></svg> IVA Mensual <span style="opacity:.5;font-weight:400;font-size:var(--fs-2xs);">(D-150)</span></button>
        <button class="tax-tab ${s==="renta"?"active":""}" data-tab="renta"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg> Renta Anual <span style="opacity:.5;font-weight:400;font-size:var(--fs-2xs);">(D-101)</span></button>
        <button class="tax-tab ${s==="reportes"?"active":""}" data-tab="reportes"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg> Reportes</button>
      </div>
      <div id="tab-content"></div>
    `,d.querySelectorAll(".tax-tab").forEach(t=>{t.addEventListener("click",()=>{s=t.dataset.tab,S()})});const x=d.querySelector("#tab-content");s==="iva"?g(x):s==="renta"?j(x):va(x)}S();const B={2026:{1:43514,2:55781,3:110551,4:122093,5:124937,6:135372,7:140085,8:145786,9:134529}};async function m(x,t){var b,I,C;try{const A=await ea(),{data:f}=await A.from("config").select("value").eq("key","tribu_saldo_favor").single();if((b=f==null?void 0:f.value)!=null&&b.acumulado_por_mes_2026&&x===2026&&f.value.acumulado_por_mes_2026[t]!==void 0)return Number(f.value.acumulado_por_mes_2026[t]);if((I=f==null?void 0:f.value)!=null&&I.total_disponible&&(x>2026||x===2026&&t>=8))return Number(f.value.total_disponible)}catch(A){console.warn("Fallback a saldos locales Tribu-CR:",A)}return((C=B[x])==null?void 0:C[t])??(x===2026&&t>=8?145786:0)}async function g(x){var f,F,c,N,w;let t=i===9&&e===2026?8:i,b=e;const I=await m(b,t);x.innerHTML=`
      <div class="tax-section" style="animation-delay:0.1s">
        <div class="tax-section-header">
          <div class="tax-section-title">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"/></svg>
            ${l==="replica"?"Réplica D-150 — Declaración de IVA":"Calculadora IVA Mensual"}
          </div>
          <div style="display:flex;gap:var(--sp-2);align-items:center;flex-wrap:wrap;">
            <select id="iva-mes" class="tax-select">
              ${U.map((_,R)=>`<option value="${R+1}" ${R+1===t?"selected":""}>${_}</option>`).join("")}
            </select>
            <select id="iva-anio" class="tax-select">
              ${[e-4,e-3,e-2,e-1,e].map(_=>`<option value="${_}" ${_===b?"selected":""}>${_}</option>`).join("")}
            </select>
            <div style="display:flex;align-items:center;background:rgba(255,255,255,0.7);border:1px solid rgba(0,194,168,0.3);border-radius:var(--r);padding:0 var(--sp-2);" title="Saldo a favor oficial registrado en la Cuenta Tributaria de Hacienda (Tribu-CR)">
              <span style="font-size:var(--fs-xs);color:var(--text-mid);margin-right:var(--sp-2);display:inline-flex;align-items:center;gap:4px;">
                + Saldo a favor (Cuenta Trib.) ₡
                <span style="font-size:10px;background:#e8f8f5;color:#00a884;padding:1px 5px;border-radius:6px;font-weight:700;">Tribu-CR</span>
              </span>
              <input type="number" id="iva-saldo-favor-previo" value="${I}" style="width:115px;border:none;background:transparent;padding:var(--sp-2) 0;box-shadow:none;outline:none;font-weight:700;color:var(--text);font-family:var(--font-mono, monospace);" placeholder="0" min="0">
            </div>
            <button class="tax-btn tax-btn-primary" id="btn-calc-iva">Calcular</button>
            <button class="tax-btn ${l==="replica"?"tax-btn-primary":"tax-btn-outline"}" id="btn-toggle-d150" style="font-size:var(--fs-xs);">
              ${l==="replica"?"📊 Calculadora":"📋 Réplica D-150"}
            </button>
          </div>
        </div>
        <div class="tax-section-body" id="iva-result">
          <div class="tax-empty" style="padding:var(--sp-6);">
            <div class="tax-empty-icon">
              <svg width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 24 24" style="opacity:.5;"><path stroke-linecap="round" stroke-linejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"/></svg>
            </div>
            <h3>Seleccioná el período</h3>
            <p>Elegí el mes y año, luego hacé clic en "Calcular" para ver el desglose del IVA.</p>
          </div>
        </div>
      </div>
    `;async function C(){var R,k,E,H,h;t=Number(((R=document.getElementById("iva-mes"))==null?void 0:R.value)||t),b=Number(((k=document.getElementById("iva-anio"))==null?void 0:k.value)||b);const _=document.getElementById("iva-result");_.innerHTML='<div style="text-align:center;padding:40px;"><div class="boot-spinner" style="width:30px;height:30px;border-width:3px;display:inline-block;"></div></div>';try{const M=await ta(b,t,!1),p=M.ingresosMes,D=M.gastosMes,V=document.getElementById("iva-saldo-favor-previo");let P=0;V&&V.value!==""?P=Number(V.value)||0:(P=await m(b,t),V&&(V.value=P));const r=ra(p,D,P),Y=U[t-1];if(l==="replica"){pa(_,r,{mes:t,anio:b,mesNombre:Y,saldoAnterior:P});return}_.innerHTML=`
          <div style="margin-bottom:var(--sp-3);">
            <div style="display:flex;align-items:center;gap:var(--sp-2);margin-bottom:var(--sp-2);">
              <span style="font-size:var(--fs-sm);color:var(--text-mid);font-weight:var(--fw-medium);">
                ${r.cantidadIngresos} ingresos · ${r.cantidadGastos} gastos · <span style="color:var(--text);">${Y} ${b}</span>
              </span>
            </div>

            <div class="tax-result">
              <div class="tax-result-row" style="background:linear-gradient(90deg, rgba(27,94,32,0.08), transparent);margin:calc(-1 * var(--sp-4)) calc(-1 * var(--sp-5)) var(--sp-2) calc(-1 * (var(--sp-5) + 4px));padding:var(--sp-3) var(--sp-5);border-radius:var(--r-xl) var(--r-xl) 0 0;border-bottom:1px solid rgba(27,94,32,0.1);">
                <span class="label" style="font-weight:var(--fw-bold);color:var(--green);display:flex;align-items:center;gap:var(--sp-2);"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"/></svg> VENTAS (Débito Fiscal)</span>
                <span class="value" style="color:var(--green);font-size:var(--fs-lg);">${u(r.debitoFiscal)}</span>
              </div>
              <div class="tax-result-row">
                <span class="label">Total ventas netas (sin IVA)</span>
                <span class="value">${u(r.totalVentasNeto)}</span>
              </div>
              <div class="tax-result-row">
                <span class="label">IVA cobrado (débito fiscal)</span>
                <span class="value">${u(r.debitoFiscal)}</span>
              </div>

              <div style="height:1px;background:rgba(13,50,112,0.06);margin:var(--sp-2) 0;"></div>

              <div class="tax-result-row" style="background:linear-gradient(90deg, rgba(192,57,43,0.06), transparent);margin:0 calc(-1 * var(--sp-5)) 0 calc(-1 * (var(--sp-5) + 4px));padding:var(--sp-2) var(--sp-5);border-top:1px solid rgba(192,57,43,0.05);">
                <span class="label" style="font-weight:var(--fw-bold);color:var(--red);display:flex;align-items:center;gap:var(--sp-2);"><svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20 12H4"/></svg> COMPRAS (Crédito Fiscal)</span>
                <span class="value" style="color:var(--red);font-size:var(--fs-lg);">${u(r.creditoFiscal)}</span>
              </div>
              <div class="tax-result-row">
                <span class="label">Total compras netas (sin IVA)</span>
                <span class="value">${u(r.totalComprasNeto)}</span>
              </div>
              <div class="tax-result-row">
                <span class="label">IVA pagado en compras deducibles</span>
                <span class="value">${u(r.creditoFiscal)}</span>
              </div>

              <div class="tax-result-row" style="background:rgba(44,44,84,0.04);margin:0 -var(--sp-5);padding:var(--sp-2) var(--sp-5);font-weight:600;">
                <span class="label" style="color:#2c2c54;">Impuesto determinado del período</span>
                <span class="value" style="color:#2c2c54;">${u(Math.max(0,r.debitoFiscal-r.creditoFiscal))}</span>
              </div>

              ${P>0?`
                <div class="tax-result-row" style="background:rgba(0,194,168,0.08);margin:0 -var(--sp-5);padding:var(--sp-2) var(--sp-5);border-left:3px solid var(--accent);">
                  <span class="label" style="color:var(--accent-dark);font-weight:600;">Saldo a favor Cuenta Tributaria (Tribu-CR)</span>
                  <span class="value" style="color:var(--accent-dark);font-weight:700;">+ ${u(P)}</span>
                </div>
                <div class="tax-result-row" style="background:rgba(39,174,96,0.06);margin:0 -var(--sp-5);padding:var(--sp-2) var(--sp-5);">
                  <span class="label" style="color:#27ae60;font-weight:500;">Compensación automática aplicada</span>
                  <span class="value" style="color:#27ae60;font-weight:600;">- ${u(Math.min(P,Math.max(0,r.debitoFiscal-r.creditoFiscal)))}</span>
                </div>
              `:""}
              ${r.factorProporcionalidad<1?`
                <div class="tax-result-row">
                  <span class="label">Factor de proporcionalidad</span>
                  <span class="value">${(r.factorProporcionalidad*100).toFixed(2)}%</span>
                </div>
              `:""}
              ${r.totalGastosNoDeducibles>0?`
                <div class="tax-result-row">
                  <span class="label" style="opacity:0.8;">Gastos no deducibles (sin crédito)</span>
                  <span class="value" style="color:var(--text-soft);">${u(r.totalGastosNoDeducibles)}</span>
                </div>
              `:""}

              <div style="height:1px;background:rgba(13,50,112,0.06);margin:var(--sp-2) 0;"></div>

              <div class="tax-result-row total ${r.ivaPagar>0?"pagar":"favor"}">
                <span class="label">${r.ivaPagar>0?"IVA A PAGAR EN BANCO":"TOTAL A PAGAR EN BANCO"}</span>
                <span class="value">${u(r.ivaPagar)}</span>
              </div>

              ${r.saldoFavor>0?`
                <div class="tax-result-row" style="background:rgba(0,194,168,0.1);margin:var(--sp-2) -var(--sp-5) 0;padding:var(--sp-3) var(--sp-5);border-radius:0 0 var(--r-xl) var(--r-xl);">
                  <span class="label" style="color:#00a884;font-weight:700;">SALDO A FAVOR REMANENTE EN CUENTA TRIB.</span>
                  <span class="value" style="color:#00a884;font-weight:800;font-size:var(--fs-base);">${u(r.saldoFavor)}</span>
                </div>
              `:""}
            </div>
          </div>

          <!-- Desglose por tarifa -->
          ${Object.keys(r.ventasPorTarifa).length>0||Object.keys(r.comprasPorTarifa).length>0?`
            <div style="margin-top:var(--sp-3);">
              <h4 style="font-size:var(--fs-sm);font-weight:var(--fw-semibold);color:var(--text-mid);margin-bottom:var(--sp-2);">Desglose por Tarifa IVA</h4>
              <div class="tax-table-wrap">
                <table class="tax-table">
                  <thead>
                    <tr><th>Tarifa</th><th>Tipo</th><th class="col-money">Base</th><th class="col-money">IVA</th><th class="col-money">Total</th><th>Cant.</th></tr>
                  </thead>
                  <tbody>
                    ${Object.entries(r.ventasPorTarifa).map(([z,O])=>`
                      <tr>
                        <td>${z}%</td><td><span class="tax-badge tax-badge-deducible">Ventas</span></td>
                        <td class="col-money">${u(O.base)}</td>
                        <td class="col-money">${u(O.iva)}</td>
                        <td class="col-money">${u(O.total)}</td>
                        <td>${O.count}</td>
                      </tr>
                    `).join("")}
                    ${Object.entries(r.comprasPorTarifa).map(([z,O])=>`
                      <tr>
                        <td>${z}%</td><td><span class="tax-badge tax-badge-correo">Compras</span></td>
                        <td class="col-money">${u(O.base)}</td>
                        <td class="col-money">${u(O.iva)}</td>
                        <td class="col-money">${u(O.total)}</td>
                        <td>${O.count}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
            </div>
          `:""}

          <!-- Actions -->
          <div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-3);flex-wrap:wrap;">
            <button class="tax-btn tax-btn-primary" id="btn-save-iva">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/></svg>
              Guardar Declaración
            </button>
            <button class="tax-btn tax-btn-outline" id="btn-pdf-iva">📄 Descargar PDF</button>
            <button class="tax-btn tax-btn-outline" id="btn-excel-iva">📊 Descargar Excel</button>
          </div>

          <div style="margin-top:var(--sp-4);padding:var(--sp-3) var(--sp-4);background:linear-gradient(135deg,rgba(0,194,168,0.08),rgba(0,194,168,0.03));border-radius:var(--r-md);font-size:var(--fs-sm);color:var(--text);border-left:4px solid var(--accent);display:flex;align-items:flex-start;gap:var(--sp-2);box-shadow:var(--shadow-xs);">
            <div style="background:var(--accent);color:white;width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
            <div><strong style="color:var(--accent-dark);font-size:var(--fs-sm);">Para TRIBU-CR (D-150):</strong> Ingresá los montos de Débito Fiscal (<strong style="font-weight:700;">${u(r.debitoFiscal)}</strong>) y Crédito Fiscal (<strong style="font-weight:700;">${u(r.creditoFiscal)}</strong>) en los campos correspondientes del formulario D-150. Fecha límite: 15 de ${U[t%12]}.</div>
          </div>
        `,(E=_.querySelector("#btn-save-iva"))==null||E.addEventListener("click",async()=>{try{const z=await ea();await z.from("tax_iva_declarations").upsert({periodo_mes:t,periodo_anio:b,total_ingresos:r.totalVentasNeto+r.debitoFiscal,debito_fiscal:r.debitoFiscal,total_gastos:r.totalComprasNeto+r.creditoFiscal,credito_fiscal:r.creditoFiscal,iva_a_pagar:r.ivaPagar,saldo_favor:r.saldoFavor,desglose:{ventasPorTarifa:r.ventasPorTarifa,comprasPorTarifa:r.comprasPorTarifa},estado:"guardado"},{onConflict:"periodo_mes,periodo_anio"}),r.saldoFavor>0&&await z.from("tax_fiscal_credits").insert({tipo:"iva_saldo_favor",periodo_origen:`${Y} ${b}`,monto:r.saldoFavor,monto_disponible:r.saldoFavor,estado:"disponible"}),L("Declaración IVA guardada ✓","success")}catch(z){L("Error: "+z.message,"error")}}),(H=_.querySelector("#btn-pdf-iva"))==null||H.addEventListener("click",()=>{na(r,{mes:t,anio:b},p,D),L("PDF generado ✓","success")}),(h=_.querySelector("#btn-excel-iva"))==null||h.addEventListener("click",()=>{da(r,{mes:t,anio:b},p,D),L("Excel generado ✓","success")})}catch(M){_.innerHTML=`<div class="tax-empty"><div class="tax-empty-icon">⚠️</div><h3>Error</h3><p>${M.message}</p></div>`}}(f=x.querySelector("#btn-calc-iva"))==null||f.addEventListener("click",C),(F=x.querySelector("#btn-toggle-d150"))==null||F.addEventListener("click",()=>{l=l==="replica"?"calc":"replica",g(x)});const A=async()=>{var k,E;t=Number(((k=x.querySelector("#iva-mes"))==null?void 0:k.value)||t),b=Number(((E=x.querySelector("#iva-anio"))==null?void 0:E.value)||b);const _=await m(b,t),R=x.querySelector("#iva-saldo-favor-previo");R&&(R.value=_),C()};(c=x.querySelector("#iva-mes"))==null||c.addEventListener("change",A),(N=x.querySelector("#iva-anio"))==null||N.addEventListener("change",A),(w=x.querySelector("#iva-saldo-favor-previo"))==null||w.addEventListener("change",C),C()}async function j(x){var I,C;let t=e-1;x.innerHTML=`
      <div class="tax-section" style="animation-delay:0.1s">
        <div class="tax-section-header">
          <div class="tax-section-title">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            ${y==="replica"?"Réplica D-101 — Declaración de Renta":"Calculadora Renta Anual"}
          </div>
          <div style="display:flex;gap:var(--sp-2);align-items:center;flex-wrap:wrap;">
            <span style="font-size:var(--fs-sm);color:var(--text-mid);font-weight:var(--fw-medium);">Año fiscal:</span>
            <select id="renta-anio" class="tax-select">
              ${[e-4,e-3,e-2,e-1,e].map(A=>`<option value="${A}" ${A===t?"selected":""}>${A}</option>`).join("")}
            </select>
            <label class="tax-toggle" style="margin-left:var(--sp-2);">
              <input type="checkbox" id="renta-deduccion-unica">
              <div class="tax-toggle-track"></div>
              <span class="tax-toggle-label" style="font-size:var(--fs-sm);color:var(--text-mid);font-weight:var(--fw-medium);">Deducción única 25%</span>
            </label>
            <button class="tax-btn tax-btn-primary" id="btn-calc-renta">Calcular</button>
            <button class="tax-btn ${y==="replica"?"tax-btn-primary":"tax-btn-outline"}" id="btn-toggle-d101" style="font-size:var(--fs-xs);">
              ${y==="replica"?"📊 Calculadora":"📋 Réplica D-101"}
            </button>
          </div>
        </div>
        <div class="tax-section-body" id="renta-result">
          <div class="tax-empty" style="padding:var(--sp-6);">
            <div class="tax-empty-icon">
              <svg width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.2" viewBox="0 0 24 24" style="opacity:.5;"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            </div>
            <h3>Seleccioná el año</h3>
            <p>Elegí el año fiscal y hacé clic en "Calcular". Actividad: 9511.0 — Reparación de computadoras y equipo periférico.</p>
          </div>
        </div>
      </div>
    `;async function b(){var F,c,N;t=Number(document.getElementById("renta-anio").value);const A=document.getElementById("renta-deduccion-unica").checked,f=document.getElementById("renta-result");f.innerHTML='<div style="text-align:center;padding:40px;"><div class="boot-spinner" style="width:30px;height:30px;border-width:3px;display:inline-block;"></div></div>';try{const w=await ta(t,i,!1),_=w.ingresosAnio,R=w.gastosAnio,k=_.reduce((p,D)=>p+(Number(D.monto_bruto||0)-Number(D.monto_iva||0)),0),E=R.filter(p=>p.deducible!==!1).reduce((p,D)=>p+(Number(D.monto_bruto||0)-Number(D.monto_iva||0)),0),H=R.filter(p=>p.deducible===!1).reduce((p,D)=>p+(Number(D.monto_bruto||0)-Number(D.monto_iva||0)),0),h=sa({year:t,ingresosBrutos:k,gastosDeducibles:E,usarDeduccionUnica:A,hijos:0,tieneConyuge:!1}),M=xa(h.impuestoNeto,t+1);if(y==="replica"){renderD101Replica(f,h,{selAnio:t,usarDeduccionUnica:A});return}f.innerHTML=`
          <div class="tax-result">
            <div class="tax-result-row">
              <span class="label">Ingresos brutos anuales (netos de IVA)</span>
              <span class="value" style="color:var(--green);">${u(h.ingresosBrutos)}</span>
            </div>
            <div class="tax-result-row">
              <span class="label">${h.usarDeduccionUnica?"Deducción única (25%)":"Gastos deducibles"}</span>
              <span class="value" style="color:var(--red);">- ${u(h.deduccionAplicada)}</span>
            </div>
            <div class="tax-result-row" style="font-weight:600;">
              <span class="label">Renta neta gravable</span>
              <span class="value">${u(h.rentaNeta)}</span>
            </div>

            <div style="height:1px;background:var(--border);margin:var(--sp-2) 0;"></div>

            ${h.desgloseTrmos.map(p=>`
              <div class="tax-result-row">
                <span class="label">Tramo ${p.tasa}% (${u(p.desde)} — ${p.hasta===1/0?"en adelante":u(p.hasta)})</span>
                <span class="value">${u(p.impuesto)}</span>
              </div>
            `).join("")}

            <div class="tax-result-row" style="font-weight:600;">
              <span class="label">Impuesto bruto</span>
              <span class="value">${u(h.impuestoBruto)}</span>
            </div>

            ${h.totalCreditos>0?`
              <div style="height:1px;background:var(--border);margin:var(--sp-2) 0;"></div>
              <div class="tax-result-row">
                <span class="label">(-) Créditos fiscales</span>
                <span class="value">- ${u(h.totalCreditos)}</span>
              </div>
            `:""}

            <div class="tax-result-row total ${h.impuestoNeto>0?"pagar":"favor"}">
              <span class="label">IMPUESTO NETO A PAGAR</span>
              <span class="value">${u(h.impuestoNeto)}</span>
            </div>

            <div class="tax-result-row">
              <span class="label">Tasa efectiva</span>
              <span class="value">${h.tasaEfectiva.toFixed(2)}%</span>
            </div>
          </div>

          <!-- Pagos parciales -->
          ${M.totalPagos>0?`
            <div style="margin-top:var(--sp-5);">
              <h4 style="font-size:var(--fs-sm);font-weight:var(--fw-semibold);color:var(--text-mid);margin-bottom:var(--sp-3);">
                📅 Pagos Parciales de Renta ${t+1}
              </h4>
              <div class="tax-calendar">
                ${M.pagos.map(p=>`
                  <div class="tax-cal-item">
                    <div class="tax-cal-date">
                      <span class="day">${p.fecha_limite.split("/")[0]}</span>
                      <span class="month">${p.mesNombre.substring(0,3).toUpperCase()}</span>
                    </div>
                    <div class="tax-cal-info">
                      <div class="label">${u(p.monto)}</div>
                      <div class="sub">Pago parcial (25%)</div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          `:""}

          <!-- Comparison -->
          ${A?"":`
            <div style="margin-top:var(--sp-3);padding:var(--sp-3);background:rgba(240,180,41,0.08);border-radius:var(--r);border:1px solid rgba(240,180,41,0.2);">
              <div style="font-size:var(--fs-sm);font-weight:var(--fw-semibold);color:#b8860b;margin-bottom:var(--sp-1);">
                💡 ¿Te conviene la deducción única del 25%?
              </div>
              <div style="font-size:var(--fs-xs);color:var(--text-mid);">
                ${(()=>{const p=sa({year:t,ingresosBrutos:k,gastosDeducibles:E,usarDeduccionUnica:!0,hijos:0,tieneConyuge:!1}),D=h.impuestoNeto-p.impuestoNeto;return D>0?`Con deducción única pagarías <strong>${u(p.impuestoNeto)}</strong> — te ahorrás <strong style="color:var(--green)">${u(D)}</strong>. ¡Activá el switch!`:D<0?`Con deducción única pagarías <strong>${u(p.impuestoNeto)}</strong> — pagarías <strong style="color:var(--red)">${u(Math.abs(D))} más</strong>. Mejor dejalo con gastos reales.`:"Ambas opciones dan el mismo resultado."})()}
              </div>
            </div>
          `}

          <!-- Actions -->
          <div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-3);flex-wrap:wrap;">
            <button class="tax-btn tax-btn-primary" id="btn-save-renta">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"/></svg>
              Guardar Declaración
            </button>
            <button class="tax-btn tax-btn-outline" id="btn-pdf-renta">📄 Descargar PDF</button>
            <button class="tax-btn tax-btn-outline" id="btn-excel-renta">📊 Descargar Excel</button>
          </div>

          <div style="margin-top:var(--sp-4);padding:var(--sp-3) var(--sp-4);background:linear-gradient(135deg,rgba(0,194,168,0.08),rgba(0,194,168,0.03));border-radius:var(--r-md);font-size:var(--fs-sm);color:var(--text);border-left:4px solid var(--accent);display:flex;align-items:flex-start;gap:var(--sp-2);box-shadow:var(--shadow-xs);">
            <div style="background:var(--accent);color:white;width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
              <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
            <div><strong style="color:var(--accent-dark);font-size:var(--fs-sm);">Para TRIBU-CR (D-101):</strong> Ingresá <strong style="font-weight:700;">${u(h.ingresosBrutos)}</strong> en Ingresos Brutos. Si elegís Deducción Única (25%), marcá la casilla; sino, ingresá <strong style="font-weight:700;">${u(h.gastosDeducibles)}</strong> en Gastos Deducibles. Fecha límite: 15 de Marzo de ${t+1}.</div>
          </div>
        `,(F=f.querySelector("#btn-save-renta"))==null||F.addEventListener("click",async()=>{try{await(await ea()).from("tax_renta_declarations").upsert({periodo_anio:t,ingresos_brutos:h.ingresosBrutos,gastos_deducibles:h.deduccionAplicada,renta_neta:h.rentaNeta,impuesto_bruto:h.impuestoBruto,impuesto_neto:h.impuestoNeto,usa_deduccion_unica:h.usarDeduccionUnica,desglose:h,estado:"guardado"},{onConflict:"periodo_anio"}),L("Declaración Renta guardada ✓","success")}catch(p){L("Error: "+p.message,"error")}}),(c=f.querySelector("#btn-pdf-renta"))==null||c.addEventListener("click",()=>{la(h),L("PDF generado ✓","success")}),(N=f.querySelector("#btn-excel-renta"))==null||N.addEventListener("click",()=>{ca(h),L("Excel generado ✓","success")})}catch(w){f.innerHTML=`<div class="tax-empty"><div class="tax-empty-icon">⚠️</div><h3>Error</h3><p>${w.message}</p></div>`}}(I=x.querySelector("#btn-calc-renta"))==null||I.addEventListener("click",b),(C=x.querySelector("#btn-toggle-d101"))==null||C.addEventListener("click",()=>{y=y==="replica"?"calc":"replica",j(x)}),b()}function pa(x,t,b){var ia;const{mes:I,anio:C,mesNombre:A,saldoAnterior:f=0}=b,F=v=>{const T=Number(v||0).toFixed(2),[q,X]=T.split(".");return`${q.replace(/\B(?=(\d{3})+(?!\d))/g,".")},${X}`},c=v=>"₡"+F(v),N=t.ventasPorTarifa||{},w=t.comprasPorTarifa||{},_=t.totalVentasNeto+t.debitoFiscal,R=t.totalVentasNeto,k=t.debitoFiscal,E=Object.values(w).reduce((v,T)=>v+(T.total||0),0),H=Object.values(w).reduce((v,T)=>v+(T.iva||0),0),h=Object.entries(w).filter(([v])=>Number(v)>0).reduce((v,[,T])=>v+(T.total||0),0),M=((ia=w[0]||w[0])==null?void 0:ia.total)||0,p=t.creditoFiscal||0,D=Math.max(0,H-p),V=t.ivaPagar||0,P=t.saldoFavor||0;function r(v){return v===0?"0%":v===.5?"0,5%":v===4.1?"4% (Servicios aéreos internacionales exclusivos)":`${v}%`}const z=Object.keys(N).map(Number).filter(v=>{var T;return(((T=N[v])==null?void 0:T.total)||0)>0}).sort((v,T)=>T-v).map(v=>{const T=r(v),q=N[v].total,X=N[v].iva,aa=v>0?`<div class="d150-field"><label>Monto del impuesto a ${T}</label><div class="d150-input">${c(X)}</div></div>`:"";return`<div class="d150-accordion open"><div class="d150-accordion-head" onclick="this.parentElement.classList.toggle('open')"><span>Tarifa ${T}</span><svg class="d150-chevron" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg></div><div class="d150-accordion-body" style="display:block"><div class="d150-field"><label>Total ventas a ${T}</label><div class="d150-input">${c(q)}</div></div>${aa}</div></div>`}).join(""),ua=Object.keys(w).map(Number).filter(v=>{var T;return(((T=w[v])==null?void 0:T.total)||0)>0}).sort((v,T)=>T-v).map(v=>{const T=r(v),q=w[v].total,X=w[v].iva,aa=v>0?`<div class="d150-field"><label>Impuesto soportado a ${T}</label><div class="d150-input">${c(X)}</div></div>`:"";return`<div class="d150-accordion open"><div class="d150-accordion-head" onclick="this.parentElement.classList.toggle('open')"><span>Compras a ${T}</span><svg class="d150-chevron" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg></div><div class="d150-accordion-body" style="display:block"><div class="d150-field"><label>Total importe compras a ${T}</label><div class="d150-input">${c(q)}</div></div>${aa}</div></div>`}).join(""),ga=M>0?`
      <div class="d150-accordion open"><div class="d150-accordion-head" onclick="this.parentElement.classList.toggle('open')"><span>Compras sin IVA soportado o no acreditable</span><svg class="d150-chevron" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg></div><div class="d150-accordion-body" style="display:block"><div class="d150-field"><label>Total importe compras sin IVA soportado o no acreditable</label><div class="d150-input">${c(M)}</div></div></div></div>`:"";x.innerHTML=`<style>
      .d150-tribu{font-family:'Inter',-apple-system,system-ui,sans-serif;color:#1a1a2e;background:#f7f8fb}
      .d150-breadcrumb{font-size:12px;color:#555;margin-bottom:12px}
      .d150-breadcrumb a{color:#555;text-decoration:none}
      .d150-breadcrumb strong{color:#1a1a2e}
      .d150-title{font-size:22px;font-weight:700;color:#2c2c54;margin:0 0 16px}
      .d150-layout{display:flex;gap:18px;align-items:flex-start}
      .d150-main{flex:1;min-width:0}
      .d150-card{background:#fff;border-radius:12px;padding:22px;margin-bottom:16px;box-shadow:0 1px 3px rgba(0,0,0,.05)}
      .d150-card h3{font-size:16px;font-weight:700;color:#2c2c54;margin:0 0 12px}
      .d150-card .dotted{border-top:1px dashed #cbd5e1;margin:14px 0}
      .d150-accordion{border:1px solid #e2e8f0;border-radius:8px;margin-bottom:8px;overflow:hidden}
      .d150-accordion-head{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:#fff;cursor:pointer;font-size:13px;font-weight:600;color:#2c2c54}
      .d150-accordion-head:hover{background:#f8fafc}
      .d150-accordion-body{display:none;padding:14px;background:#fff;border-top:1px solid #f1f5f9}
      .d150-accordion.open .d150-accordion-body{display:block}
      .d150-accordion.open .d150-chevron{transform:rotate(180deg)}
      .d150-chevron{transition:transform .2s;color:#64748b}
      .d150-field{margin-bottom:12px}
      .d150-field:last-child{margin-bottom:0}
      .d150-field label{display:block;font-size:12px;color:#555;margin-bottom:5px}
      .d150-input{background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:9px 12px;font-size:13px;font-family:'JetBrains Mono',Consolas,monospace;color:#1a1a2e;text-align:right;min-width:180px;display:inline-block}
      .d150-row{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #f1f5f9;font-size:13px}
      .d150-row:last-child{border-bottom:none}
      .d150-row .value{font-family:'JetBrains Mono',Consolas,monospace;font-weight:600;color:#1a1a2e}
      .d150-row.total{font-weight:700;font-size:14px;padding-top:14px}
      .d150-resumen{width:280px;flex-shrink:0;background:#fff;border-radius:12px;padding:18px;box-shadow:0 1px 3px rgba(0,0,0,.05)}
      .d150-resumen h4{font-size:14px;font-weight:700;color:#2c2c54;margin:0 0 14px}
      .d150-resumen-row{display:flex;justify-content:space-between;margin-bottom:10px;font-size:12px;color:#555}
      .d150-resumen-row span:first-child{font-weight:500}
      .d150-resumen-row span:last-child{color:#1a1a2e;font-weight:600;text-align:right}
      .d150-resumen-divider{border-top:1px solid #e2e8f0;margin:12px 0}
      .d150-resumen-total{font-size:13px;font-weight:700}
      .d150-nota{font-size:11px;color:#888;margin-top:10px;line-height:1.5}
      @media(max-width:1024px){.d150-layout{flex-direction:column}.d150-resumen{width:100%}}
    </style>
    <div class="d150-tribu">
      <div class="d150-breadcrumb"><a href="#/dashboard">Inicio</a> / <a href="#/impuestos">Declaraciones</a> / <strong>150 - Impuesto al valor agregado</strong></div>
      <h2 class="d150-title">150 - Impuesto al valor agregado</h2>
      <div class="d150-layout">
        <div class="d150-main">

          <!-- VENTAS GENERALES -->
          <div class="d150-card">
            <h3>Ventas generales</h3>
            ${z||'<p style="color:#888;font-size:13px">Sin ventas en este período</p>'}
            <div class="dotted"></div>
            <div class="d150-row total"><span>Total ventas generales</span><span class="value">${c(_)}</span></div>
            <div class="d150-row total"><span>Total ventas generales gravadas</span><span class="value">${c(R)}</span></div>
            <div class="d150-row total"><span>Monto del impuesto ventas generales</span><span class="value">${c(k)}</span></div>
          </div>

          <!-- COMPRAS TOTALES -->
          <div class="d150-card">
            <h3>Compras totales</h3>
            ${ua||'<p style="color:#888;font-size:13px">Sin compras en este período</p>'}
            ${ga}
            <div class="dotted"></div>
            <div class="d150-row total"><span>Total importe compras</span><span class="value">${c(E)}</span></div>
            ${M>0?`<div class="d150-row"><span>Total importe compras sin IVA soportado o no acreditable</span><span class="value">${c(M)}</span></div>`:""}
            ${h>0?`<div class="d150-row"><span>Total importe de compras con IVA soportado</span><span class="value">${c(h)}</span></div>`:""}
            <div class="d150-row"><span>Total impuesto soportado</span><span class="value">${c(H)}</span></div>
            <div class="d150-row total"><span>Total crédito fiscal del período</span><span class="value">${c(p)}</span></div>
            <div class="d150-row total"><span>Total importe de gasto para utilidades</span><span class="value">${c(D)}</span></div>
          </div>

          <!-- RESULTADO -->
          <div class="d150-card">
            <h3>Cálculo del impuesto y Cuenta Tributaria</h3>
            <div class="d150-row"><span>Débito fiscal (ventas del período)</span><span class="value">${c(k)}</span></div>
            <div class="d150-row"><span>Crédito fiscal (compras del período)</span><span class="value">${c(p)}</span></div>
            <div class="dotted"></div>
            <div class="d150-row" style="font-weight:600;color:#2c2c54;">
              <span>Impuesto determinado del período (D-150 Casilla 59)</span>
              <span class="value">${c(Math.max(0,k-p))}</span>
            </div>
            ${f>0?`
              <div class="dotted"></div>
              <div class="d150-row" style="color:#00a884;font-weight:600;">
                <span>Créditos disponibles en Cuenta Tributaria (Tribu-CR)</span>
                <span class="value">+ ${c(f)}</span>
              </div>
              <div class="d150-row" style="color:#27ae60;">
                <span>Compensación automática contra impuesto determinado</span>
                <span class="value">- ${c(Math.min(f,Math.max(0,k-p)))}</span>
              </div>
            `:""}
            <div class="dotted"></div>
            <div class="d150-row total" style="color:${V>0?"#c0392b":"#27ae60"};font-size:16px">
              <span>${V>0?"Total neto a pagar en banco":"Monto a pagar en banco (100% Compensado)"}</span>
              <span class="value">${c(V)}</span>
            </div>
            ${P>0?`
              <div class="d150-row total" style="color:#00a884;font-size:15px;padding-top:6px;">
                <span>Nuevo saldo a favor remanente en Cuenta Tributaria</span>
                <span class="value">${c(P)}</span>
              </div>
            `:""}
          </div>

          <div style="background:#e8f8f5;border:1px solid #a3e4d7;border-radius:10px;padding:14px 18px;margin-bottom:16px;font-size:12px;color:#0e6251;line-height:1.6;">
            <strong style="display:flex;align-items:center;gap:6px;font-size:13px;margin-bottom:4px;color:#0b5345;">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Liquidación y Compensación Oficial en TRIBU-CR:
            </strong>
            El formulario D-150 autoliquida únicamente las operaciones del período corriente (₡${F(Math.max(0,k-p))}). Dado que en su Cuenta Tributaria oficial cuenta con <strong>₡${F(f)}</strong> de créditos a favor acumulados, el sistema de Hacienda compensa automáticamente dicho saldo. <strong>No debe transferir ni pagar nada en el banco (₡0 a pagar)</strong>. Su nuevo saldo a favor remanente para los siguientes meses queda en <strong>₡${F(P)}</strong>.
          </div>

          <p class="d150-nota">Réplica visual para referencia. Período: ${A} ${C}. Completá estos valores en TRIBU-CR antes del 15 de ${U[I%12]} ${I===12?C+1:C}.</p>
        </div>

        <!-- RESUMEN -->
        <div class="d150-resumen">
          <h4>Resumen</h4>
          <div class="d150-resumen-row"><span>Identificación</span><span>${(()=>{try{return JSON.parse(localStorage.getItem("innovio_branding_v1")||"{}").cedulaJuridica||G.cedulaJuridica||"—"}catch{return G.cedulaJuridica||"—"}})()}</span></div>
          <div class="d150-resumen-row"><span>Nombre</span><span>${(()=>{try{const v=JSON.parse(localStorage.getItem("innovio_branding_v1")||"{}");return(v.razonSocial||v.nombreComercial||G.razonSocial||G.nombreComercial||"").toUpperCase()}catch{return(G.razonSocial||G.nombreComercial||"").toUpperCase()}})()}</span></div>
          <div class="d150-resumen-divider"></div>
          <div class="d150-resumen-row"><span>Período</span><span>${I.toString().padStart(2,"0")}/${C}</span></div>
          <div class="d150-resumen-row"><span>Declaración</span><span>150 - Impuesto al valor agregado</span></div>
          <div class="d150-resumen-row"><span>Fecha inicio</span><span>01/${I.toString().padStart(2,"0")}/${C}</span></div>
          <div class="d150-resumen-row"><span>Fecha fin</span><span>${new Date(C,I,0).getDate()}/${I.toString().padStart(2,"0")}/${C}</span></div>
          <div class="d150-resumen-divider"></div>
          <div class="d150-resumen-row d150-resumen-total"><span>Total monto del impuesto</span><span>${c(k)}</span></div>
          <div class="d150-resumen-row d150-resumen-total"><span>Total crédito fiscal</span><span>${c(p)}</span></div>
          <div class="d150-resumen-row d150-resumen-total"><span>Total gasto para utilidades</span><span>${c(D)}</span></div>
          <div class="d150-resumen-row" style="color:#2c2c54;font-weight:600;"><span>Impuesto del período</span><span>${c(Math.max(0,k-p))}</span></div>
          ${f>0?`
            <div class="d150-resumen-row" style="color:#00a884;font-weight:600;"><span>Saldo favor Cuenta Trib.</span><span>+ ${c(f)}</span></div>
          `:""}
          <div class="d150-resumen-divider"></div>
          <div class="d150-resumen-row d150-resumen-total" style="color:${V>0?"#c0392b":"#27ae60"}">
            <span>${V>0?"Monto a pagar":"Saldo remanente"}</span>
            <span>${c(V>0?V:P)}</span>
          </div>
          <div class="d150-resumen-divider"></div>
          <div class="d150-resumen-row" style="font-size:11px;color:${V>0?"#c0392b":"#27ae60"};font-weight:700;">
            <span>Estado de pago</span><span>${V>0?"Pendiente pago":"✓ Compensado (₡0 a pagar)"}</span>
          </div>
        </div>
      </div>
    </div>`}function va(x){x.innerHTML=`
      <div style="display:flex;gap:var(--sp-2);margin-bottom:var(--sp-3);align-items:center;">
        <span style="font-size:var(--fs-sm);color:var(--text-mid);">Período:</span>
        <select id="rep-mes" style="padding:var(--sp-2) var(--sp-3);border:1.5px solid var(--border);border-radius:var(--r);font-size:var(--fs-sm);font-family:var(--font);background:var(--surface);">
          <option value="0">Anual completo</option>
          ${U.map((t,b)=>`<option value="${b+1}" ${b+1===i?"selected":""}>${t}</option>`).join("")}
        </select>
        <select id="rep-anio" style="padding:var(--sp-2) var(--sp-3);border:1.5px solid var(--border);border-radius:var(--r);font-size:var(--fs-sm);font-family:var(--font);background:var(--surface);">
          ${[e-1,e].map(t=>`<option value="${t}" ${t===e?"selected":""}>${t}</option>`).join("")}
        </select>
      </div>

      <div class="tax-reports-grid">
        <!-- Balance General -->
        <div class="tax-report-card">
          <div class="tax-report-icon pdf">📊</div>
          <div class="tax-report-info">
            <h4>Balance General</h4>
            <p>Activos, pasivos y patrimonio</p>
          </div>
          <div class="tax-report-actions">
            <button class="tax-btn tax-btn-sm tax-btn-outline btn-report" data-type="balance" data-format="pdf" title="PDF">📄</button>
            <button class="tax-btn tax-btn-sm tax-btn-outline btn-report" data-type="balance" data-format="excel" title="Excel">📊</button>
          </div>
        </div>

        <!-- Estado de Resultados -->
        <div class="tax-report-card">
          <div class="tax-report-icon excel">📈</div>
          <div class="tax-report-info">
            <h4>Estado de Resultados</h4>
            <p>Pérdidas y ganancias del período</p>
          </div>
          <div class="tax-report-actions">
            <button class="tax-btn tax-btn-sm tax-btn-outline btn-report" data-type="resultados" data-format="pdf">📄</button>
            <button class="tax-btn tax-btn-sm tax-btn-outline btn-report" data-type="resultados" data-format="excel">📊</button>
          </div>
        </div>

        <!-- Reporte IVA -->
        <div class="tax-report-card">
          <div class="tax-report-icon pdf">🏛️</div>
          <div class="tax-report-info">
            <h4>Reporte IVA Mensual</h4>
            <p>Débito, crédito y desglose por tarifa</p>
          </div>
          <div class="tax-report-actions">
            <button class="tax-btn tax-btn-sm tax-btn-outline btn-report" data-type="iva" data-format="pdf">📄</button>
            <button class="tax-btn tax-btn-sm tax-btn-outline btn-report" data-type="iva" data-format="excel">📊</button>
          </div>
        </div>

        <!-- Reporte Renta -->
        <div class="tax-report-card">
          <div class="tax-report-icon excel">📋</div>
          <div class="tax-report-info">
            <h4>Reporte Renta Anual</h4>
            <p>Tramos, créditos e impuesto neto</p>
          </div>
          <div class="tax-report-actions">
            <button class="tax-btn tax-btn-sm tax-btn-outline btn-report" data-type="renta" data-format="pdf">📄</button>
            <button class="tax-btn tax-btn-sm tax-btn-outline btn-report" data-type="renta" data-format="excel">📊</button>
          </div>
        </div>

        <!-- Libro de Ingresos y Egresos -->
        <div class="tax-report-card">
          <div class="tax-report-icon excel">📒</div>
          <div class="tax-report-info">
            <h4>Libro de Ingresos y Egresos</h4>
            <p>Todos los movimientos del período</p>
          </div>
          <div class="tax-report-actions">
            <button class="tax-btn tax-btn-sm tax-btn-outline btn-report" data-type="libro" data-format="excel">📊</button>
          </div>
        </div>
      </div>
    `,x.querySelectorAll(".btn-report").forEach(t=>{t.addEventListener("click",async()=>{const b=t.dataset.type,I=t.dataset.format,C=Number(document.getElementById("rep-mes").value),A=Number(document.getElementById("rep-anio").value),f=C>0?`${U[C-1]} ${A}`:`Año ${A}`;t.disabled=!0,t.textContent="⏳";try{const F=await ta(A,C,!1),c=C>0?F.ingresosMes:F.ingresosAnio,N=C>0?F.gastosMes:F.gastosAnio;if(b==="balance"){const w=fa({ingresos:c,gastos:N,periodo:f});I==="pdf"?await ya(w):await $a(w)}else if(b==="resultados"){const w=ha(c,N,f);I==="pdf"?await wa(w):await Ca(w)}else if(b==="iva"){const w=ra(c,N);I==="pdf"?await na(w,{mes:C||1,anio:A},c,N):await da(w,{mes:C||1,anio:A},c,N)}else if(b==="renta"){const w=c.reduce((k,E)=>k+Number(E.monto_bruto||0)-Number(E.monto_iva||0),0),_=N.filter(k=>k.deducible!==!1).reduce((k,E)=>k+Number(E.monto_bruto||0)-Number(E.monto_iva||0),0),R=sa({year:A,ingresosBrutos:w,gastosDeducibles:_,hijos:0,tieneConyuge:!1});I==="pdf"?await la(R):await ca(R)}else b==="libro"&&await Ta(c,N,f);L(`${b.toUpperCase()} ${I.toUpperCase()} generado ✓`,"success")}catch(F){L("Error: "+F.message,"error")}finally{t.disabled=!1,t.textContent=I==="pdf"?"📄":"📊"}})})}S()}export{ka as impuestosDeclaracionesView};
