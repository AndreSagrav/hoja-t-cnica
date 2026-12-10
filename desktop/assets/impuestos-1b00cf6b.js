import{e as aa}from"./index-0eb53978.js";import{m as sa,g as U,t as ta,f as ea,c as ia,a as oa,M as x,b as o,r as na,d as $}from"./tax-data-e6c2dc64.js";function K(v){const i=Number(v||0);return i>=1e6?`₡${(i/1e6).toFixed(1).replace(/\.0$/,"")}M`:i>=1e3?`₡${Math.round(i/1e3)}k`:`₡${Math.round(i)}`}function la(v,i){const n=new Date,r=[];for(let t=v;t<=Math.min(v+3,12);t++){const e=new Date(i,t-1,15),c=t===1?12:t-1,d=t===1?i-1:i,u=n>e,h=Math.ceil((e-n)/(1e3*60*60*24));r.push({date:e,day:15,monthLabel:x[t-1].substring(0,3).toUpperCase(),label:`IVA ${x[c-1]}`,sub:u?`Form. D-150 · ${d} · Al día`:`Form. D-150 · Período ${d}`,status:u?"completed":"upcoming",chipTone:u?"ok":h<=10?"warn":"info",chipText:u?"Al día":h<=0?"Hoy":`En ${h}d`,tab:"iva",targetMes:c,targetAnio:d})}for(const t of[6,9,12])if(t>=v){const e=new Date(i,t-1,15),c=n>e,d=Math.ceil((e-n)/(1e3*60*60*24));r.push({date:e,day:15,monthLabel:x[t-1].substring(0,3).toUpperCase(),label:"Pago Parcial Renta",sub:c?"Cubierto con saldo a favor":"25% del ISR período anterior",status:c?"completed":"upcoming",chipTone:c?"ok":d<=10?"warn":"info",chipText:c?"Cubierto":`En ${d}d`,tab:"renta",targetAnio:i-1})}return v>=10&&r.push({date:new Date(i+1,2,15),day:15,monthLabel:"MAR",label:"Declaración Renta Anual",sub:`Form. D-101 · Período fiscal ${i}`,status:"upcoming",chipTone:"info",chipText:"Próximo año",tab:"renta",targetAnio:i}),r.sort((t,e)=>t.date-e.date).slice(0,5)}async function da(){const v=aa("/impuestos");v.setTitle("Panel Fiscal"),v.setActions("");const i=window.location.hash,n=v.content(),r=sa();let t=r.mes,e=r.anio,c=[],d=[],u=[],h=[],T=await U(e,t),w=t;async function y(M=!1){try{const[p,A]=await Promise.all([ea(e,t,M),U(e,t)]);if(window.location.hash!==i)return;c=p.ingresosMes||[],d=p.gastosMes||[],u=p.ingresosAnio||[],h=p.gastosAnio||[],T=A,w=t,S()}catch(p){console.warn("Error cargando datos fiscales:",p)}}function S(){var j,q,z,H,G;if(window.location.hash!==i)return;const M=`saldo_anterior_${e}_${t}`,p=localStorage.getItem(M),A=p!==null?Number(p):T,l=ia(c,d,A),O=l.totalVentasNeto+l.debitoFiscal,X=l.totalComprasNeto+l.creditoFiscal,m=u.reduce((a,s)=>a+Number(s.monto_bruto||0),0),E=h.reduce((a,s)=>a+Number(s.monto_bruto||0),0),P=m-E,R=m>0?P/m*100:0,J=u.reduce((a,s)=>a+Number(s.monto_neto??Number(s.monto_bruto||0)-Number(s.monto_iva||0)),0),Q=h.filter(a=>a.deducible!==!1).reduce((a,s)=>a+Number(s.monto_neto??Number(s.monto_bruto||0)-Number(s.monto_iva||0)),0),W=oa({year:e,ingresosBrutos:J,gastosDeducibles:Q,hijos:0,tieneConyuge:!1}),b=[];for(let a=1;a<=12;a++){const s=u.filter(g=>g.periodo_mes===a).reduce((g,N)=>g+Number(N.monto_bruto||0),0),f=h.filter(g=>g.periodo_mes===a).reduce((g,N)=>g+Number(N.monto_bruto||0),0);b.push({mes:a,short:x[a-1].substring(0,3),full:x[a-1],ingresos:s,gastos:f})}const C=Math.max(...b.map(a=>Math.max(a.ingresos,a.gastos)),1),k=b.find(a=>a.mes===w)||b[t-1],Z=la(t,e),D=m+E,F=D>0?Math.round(m/D*100):50,L=D>0?100-F:50,Y=l.ivaPagar>0?`<span class="fx-status-chip warn">IVA por declarar: ${o(l.ivaPagar)}</span>`:'<span class="fx-status-chip ok">Al día · ₡0 a pagar en banco</span>';n.innerHTML=`
      <div class="fx-page">
        ${na("resumen")}

        <!-- Cabecera Ejecutiva con Selector de Período -->
        <section class="fx-hero">
          <div class="fx-hero-left">
            <div class="fx-eyebrow">
              <span class="fx-eyebrow-dot"></span>
              Tributación Costa Rica · TRIBU-CR
            </div>
            <div class="fx-hero-title-row">
              <h2 class="fx-hero-title">Panel Fiscal</h2>
              ${Y}
            </div>
            <p class="fx-hero-sub">Control mensual de IVA (D-150), proyección de Renta (D-101) y saldos de Cuenta Tributaria.</p>
          </div>
          <div class="fx-hero-controls">
            <select id="fx-dash-mes" class="fx-select" aria-label="Mes fiscal">
              ${x.map((a,s)=>`<option value="${s+1}" ${s+1===t?"selected":""}>${a}</option>`).join("")}
            </select>
            <select id="fx-dash-anio" class="fx-select" aria-label="Año fiscal">
              ${[r.anio-3,r.anio-2,r.anio-1,r.anio,r.anio+1].map(a=>`<option value="${a}" ${a===e?"selected":""}>${a}</option>`).join("")}
            </select>
            <button type="button" class="fx-btn fx-btn-primary" id="fx-btn-go-decl">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Declarar
            </button>
          </div>
        </section>

        <!-- 4 KPIs Principales -->
        <section class="fx-kpi-grid">
          <div class="fx-kpi-card tone-income clickable" data-go-route="#/impuestos/ingresos">
            <div class="fx-kpi-top">
              <span class="fx-kpi-label">Ingresos · ${x[t-1].substring(0,3)}</span>
              <span class="fx-kpi-icon">
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
              </span>
            </div>
            <div class="fx-kpi-value ok">${o(O)}</div>
            <div class="fx-kpi-sub">${c.length} factura${c.length!==1?"s":""} · IVA ${o(l.debitoFiscal)}</div>
          </div>

          <div class="fx-kpi-card tone-expense clickable" data-go-route="#/impuestos/gastos">
            <div class="fx-kpi-top">
              <span class="fx-kpi-label">Gastos · ${x[t-1].substring(0,3)}</span>
              <span class="fx-kpi-icon">
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"/></svg>
              </span>
            </div>
            <div class="fx-kpi-value err">${o(X)}</div>
            <div class="fx-kpi-sub">${d.length} comprobante${d.length!==1?"s":""} · Crédito ${o(l.creditoFiscal)}</div>
          </div>

          <div class="fx-kpi-card tone-iva clickable" id="fx-card-iva-open">
            <div class="fx-kpi-top">
              <span class="fx-kpi-label">IVA a Pagar (D-150)</span>
              <span class="fx-kpi-icon">
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11m16-11v11M8 14v3m4-3v3m4-3v3"/></svg>
              </span>
            </div>
            <div class="fx-kpi-value ${l.ivaPagar>0?"err":"ok"}">${o(l.ivaPagar)}</div>
            <div class="fx-kpi-sub">${l.saldoFavor>0?"Remanente a favor: "+o(l.saldoFavor):"100% compensado en el período"}</div>
          </div>

          <div class="fx-kpi-card tone-credit">
            <div class="fx-kpi-top">
              <span class="fx-kpi-label">Crédito Fiscal Total</span>
              <span class="fx-kpi-icon">
                <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </span>
            </div>
            <div class="fx-kpi-value teal">${o(l.creditoTotal)}</div>
            <div class="fx-saldo-editor" title="Saldo a favor previo en Cuenta Tributaria (Tribu-CR)">
              <span class="fx-saldo-editor-lbl">Tribu-CR ant.</span>
              <div class="fx-saldo-editor-field">
                <span>₡</span>
                <input type="number" id="input-saldo-anterior" value="${A}" min="0" step="1" aria-label="Saldo a favor anterior Tribu-CR">
              </div>
            </div>
          </div>
        </section>

        <!-- Fila Principal: Gráfico Anual + Calendario Fiscal -->
        <section class="fx-grid-main">
          <div class="fx-card">
            <div class="fx-card-head">
              <div class="fx-card-title-group">
                <span class="fx-card-title-icon">
                  <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                </span>
                <div>
                  <h3 class="fx-card-title">Flujo Fiscal Anual · ${e}</h3>
                  <div class="fx-card-sub">Tocá o pasá por un mes para ver el detalle exacto</div>
                </div>
              </div>
            </div>
            <div class="fx-card-body">
              <div class="fx-chart-readout" id="fx-chart-readout">
                <span class="fx-chart-readout-month">${k.full}</span>
                <span class="fx-chart-readout-pill inc">+ ${o(k.ingresos)}</span>
                <span class="fx-chart-readout-pill exp">− ${o(k.gastos)}</span>
                <span class="fx-chart-readout-pill net">Neto: ${o(k.ingresos-k.gastos)}</span>
              </div>

              <div class="fx-chart-frame">
                <div class="fx-chart-yaxis">
                  <span>${K(C)}</span>
                  <span>${K(C*.5)}</span>
                  <span>₡0</span>
                </div>
                <div class="fx-chart-plot">
                  <div class="fx-chart-gridlines"><span></span><span></span><span></span></div>
                  ${b.map(a=>{const s=Math.max(a.ingresos>0?5:2,Math.round(a.ingresos/C*100)),f=Math.max(a.gastos>0?5:2,Math.round(a.gastos/C*100));return`
                      <div class="fx-chart-col ${a.mes===w?"active":""}" data-month="${a.mes}">
                        <div class="fx-chart-bars">
                          <div class="fx-bar inc" style="height:${s}%"></div>
                          <div class="fx-bar exp" style="height:${f}%"></div>
                        </div>
                        <span class="fx-chart-lbl">${a.short}</span>
                      </div>
                    `}).join("")}
                </div>
              </div>

              <div class="fx-chart-legend">
                <span><i class="fx-legend-swatch inc"></i> Ingresos</span>
                <span><i class="fx-legend-swatch exp"></i> Gastos</span>
              </div>
            </div>
          </div>

          <div class="fx-card">
            <div class="fx-card-head">
              <div class="fx-card-title-group">
                <span class="fx-card-title-icon">
                  <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                </span>
                <div>
                  <h3 class="fx-card-title">Calendario de Obligaciones</h3>
                  <div class="fx-card-sub">Fechas límite en TRIBU-CR (Hacienda)</div>
                </div>
              </div>
            </div>
            <div class="fx-card-body">
              <div class="fx-cal-list">
                ${Z.map(a=>`
                  <div class="fx-cal-row ${a.status}" data-decl-tab="${a.tab}" data-decl-mes="${a.targetMes||""}" data-decl-anio="${a.targetAnio||""}">
                    <div class="fx-cal-date">
                      <span class="day">${a.day}</span>
                      <span class="mon">${a.monthLabel}</span>
                    </div>
                    <div class="fx-cal-meta">
                      <div class="fx-cal-title">${a.label}</div>
                      <div class="fx-cal-sub">${a.sub}</div>
                    </div>
                    <div class="fx-cal-right">
                      <span class="fx-status-chip ${a.chipTone}">${a.chipText}</span>
                      <svg class="fx-cal-chev" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- Fila Secundaria: Resumen Anual + Accesos Directos -->
        <section class="fx-grid-secondary">
          <div class="fx-card">
            <div class="fx-card-head">
              <div class="fx-card-title-group">
                <span class="fx-card-title-icon">
                  <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                </span>
                <div>
                  <h3 class="fx-card-title">Resumen Anual · ${e}</h3>
                  <div class="fx-card-sub">Acumulado del ejercicio fiscal vigente</div>
                </div>
              </div>
              <span class="fx-status-chip ${R>=0?"ok":"err"}">Margen ${R.toFixed(1)}%</span>
            </div>
            <div class="fx-card-body">
              <div class="fx-ratio-bar" title="Proporción Ingresos (${F}%) vs Gastos (${L}%)">
                <div class="fx-ratio-inc" style="width:${F}%"></div>
                <div class="fx-ratio-exp" style="width:${L}%"></div>
              </div>
              <div class="fx-kv-list">
                <div class="fx-kv-row">
                  <span class="k">Ingresos brutos acumulados</span>
                  <span class="v ok">${o(m)}</span>
                </div>
                <div class="fx-kv-row">
                  <span class="k">Gastos acumulados</span>
                  <span class="v err">${o(E)}</span>
                </div>
                <div class="fx-kv-row">
                  <span class="k">Utilidad bruta estimada</span>
                  <span class="v">${o(P)}</span>
                </div>
              </div>
              <div class="fx-renta-foot">
                <div>
                  <div class="fx-renta-foot-lbl">Renta Anual Estimada (D-101)</div>
                  <div class="fx-renta-foot-val">${o(W.impuestoNeto)}</div>
                </div>
                <button type="button" class="fx-btn fx-btn-outline fx-btn-sm" id="fx-btn-sim-renta">
                  Ver D-101 →
                </button>
              </div>
            </div>
          </div>

          <div class="fx-card">
            <div class="fx-card-head">
              <div class="fx-card-title-group">
                <span class="fx-card-title-icon">
                  <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </span>
                <div>
                  <h3 class="fx-card-title">Accesos Directos</h3>
                  <div class="fx-card-sub">Elegí qué tarea fiscal querés completar</div>
                </div>
              </div>
            </div>
            <div class="fx-card-body">
              <div class="fx-shortcuts-grid">
                <button type="button" class="fx-shortcut-tile t-iva" data-shortcut-tab="iva">
                  <span class="fx-shortcut-icon">
                    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11m16-11v11"/></svg>
                  </span>
                  <div>
                    <div class="fx-shortcut-title">Declarar IVA (D-150)</div>
                    <div class="fx-shortcut-desc">Cálculo guiado y réplica oficial lista para copiar</div>
                  </div>
                </button>

                <button type="button" class="fx-shortcut-tile t-renta" data-shortcut-tab="renta">
                  <span class="fx-shortcut-icon">
                    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                  </span>
                  <div>
                    <div class="fx-shortcut-title">Renta Anual (D-101)</div>
                    <div class="fx-shortcut-desc">Tramos progresivos, deducción 25% y pagos parciales</div>
                  </div>
                </button>

                <a href="#/impuestos/correo" class="fx-shortcut-tile t-mail">
                  <span class="fx-shortcut-icon">
                    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </span>
                  <div>
                    <div class="fx-shortcut-title">Bandeja de Facturas</div>
                    <div class="fx-shortcut-desc">Sincronizá correo o importá XML de compras y ventas</div>
                  </div>
                </a>

                <button type="button" class="fx-shortcut-tile t-rep" data-shortcut-tab="reportes">
                  <span class="fx-shortcut-icon">
                    <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                  </span>
                  <div>
                    <div class="fx-shortcut-title">Reportes PDF y Excel</div>
                    <div class="fx-shortcut-desc">Balance, resultados, IVA, Renta y libros contables</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    `,(j=n.querySelector("#fx-dash-mes"))==null||j.addEventListener("change",a=>{t=Number(a.target.value),y(!1)}),(q=n.querySelector("#fx-dash-anio"))==null||q.addEventListener("change",a=>{e=Number(a.target.value),y(!1)}),(z=n.querySelector("#fx-btn-go-decl"))==null||z.addEventListener("click",()=>{$("iva",{mes:t,anio:e})}),(H=n.querySelector("#fx-card-iva-open"))==null||H.addEventListener("click",()=>{$("iva",{mes:t,anio:e})}),(G=n.querySelector("#fx-btn-sim-renta"))==null||G.addEventListener("click",()=>{$("renta",{anio:e})}),n.querySelectorAll("[data-go-route]").forEach(a=>{a.addEventListener("click",()=>{window.location.hash=a.dataset.goRoute})}),n.querySelectorAll("[data-shortcut-tab]").forEach(a=>{a.addEventListener("click",()=>{$(a.dataset.shortcutTab,{mes:t,anio:e})})}),n.querySelectorAll(".fx-cal-row[data-decl-tab]").forEach(a=>{a.addEventListener("click",()=>{$(a.dataset.declTab,{mes:a.dataset.declMes?Number(a.dataset.declMes):void 0,anio:a.dataset.declAnio?Number(a.dataset.declAnio):void 0})})});const I=n.querySelector("#fx-chart-readout"),B=n.querySelectorAll(".fx-chart-col"),_=a=>{const s=b.find(f=>f.mes===a);!s||!I||(w=a,B.forEach(f=>f.classList.toggle("active",Number(f.dataset.month)===a)),I.innerHTML=`
        <span class="fx-chart-readout-month">${s.full}</span>
        <span class="fx-chart-readout-pill inc">+ ${o(s.ingresos)}</span>
        <span class="fx-chart-readout-pill exp">− ${o(s.gastos)}</span>
        <span class="fx-chart-readout-pill net">Neto: ${o(s.ingresos-s.gastos)}</span>
      `)};B.forEach(a=>{const s=Number(a.dataset.month);a.addEventListener("mouseenter",()=>_(s)),a.addEventListener("click",()=>_(s))});const V=n.querySelector("#input-saldo-anterior");V&&V.addEventListener("change",a=>{let s=Number(a.target.value)||0;s<0&&(s=0),localStorage.setItem(M,s.toString()),T=s,S()})}S(),y(!1),ta(()=>{window.location.hash===i&&y(!0)})}export{da as impuestosDashboardView};
