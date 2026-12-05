import{e as N,g as B}from"./index-8182467c.js";import{m as R,f as F,c as L,a as E,M as x,b as u}from"./tax-data-df51e4e0.js";const P={2026:{1:43514,2:55781,3:110551,4:122093,5:124937,6:135372,7:140085,8:145786,9:145786}};async function q(o,i){var r,l,e;try{const n=await B(),{data:t}=await n.from("config").select("value").eq("key","tribu_saldo_favor").single();if((r=t==null?void 0:t.value)!=null&&r.acumulado_por_mes_2026&&o===2026&&t.value.acumulado_por_mes_2026[i]!==void 0)return Number(t.value.acumulado_por_mes_2026[i]);if((l=t==null?void 0:t.value)!=null&&l.total_disponible&&(o>2026||o===2026&&i>=8))return Number(t.value.total_disponible)}catch{}return((e=P[o])==null?void 0:e[i])??(o===2026&&i>=8?145786:0)}async function U(){const o=N("/impuestos");o.setTitle("Panel Fiscal"),o.setActions("");const i=window.location.hash,r=o.content(),{mes:l,anio:e}=R();let n=[],t=[],d=[],h=[],p=[],m=await q(e,l);w(r,{ingresos:n,gastos:t,allIngresos:d,allGastos:h,creditosFiscales:p,mes:l,anio:e,initialSaldoFavor:m});try{const c=await F(e,l);if(window.location.hash!==i)return;n=c.ingresosMes,t=c.gastosMes,d=c.ingresosAnio,h=c.gastosAnio,p=c.creditos,w(r,{ingresos:n,gastos:t,allIngresos:d,allGastos:h,creditosFiscales:p,mes:l,anio:e,initialSaldoFavor:m})}catch(c){console.warn("Tax data load error:",c)}}function w(o,{ingresos:i,gastos:r,allIngresos:l,allGastos:e,creditosFiscales:n,mes:t,anio:d,initialSaldoFavor:h=145786}){const p=`saldo_anterior_${d}_${t}`,m=localStorage.getItem(p);let c=m!==null?Number(m):h;const v=L(i,r,c);n.reduce((a,s)=>a+Number(s.monto_disponible||0),0);const b=l.reduce((a,s)=>a+Number(s.monto_bruto||0),0),f=e.reduce((a,s)=>a+Number(s.monto_bruto||0),0),S=l.reduce((a,s)=>a+Number(s.monto_neto||s.monto_bruto-s.monto_iva||0),0),j=e.filter(a=>a.deducible!==!1).reduce((a,s)=>a+Number(s.monto_neto||s.monto_bruto-s.monto_iva||0),0),V=E({year:d,ingresosBrutos:S,gastosDeducibles:j,hijos:0,tieneConyuge:!1}),k=[];for(let a=1;a<=12;a++){const s=l.filter(g=>g.periodo_mes===a).reduce((g,y)=>g+Number(y.monto_bruto||0),0),I=e.filter(g=>g.periodo_mes===a).reduce((g,y)=>g+Number(y.monto_bruto||0),0);k.push({mes:a,label:x[a-1].substring(0,3),ingresos:s,gastos:I})}const $=Math.max(...k.map(a=>Math.max(a.ingresos,a.gastos)),1),D=H(t,d);if(o.innerHTML=`
    <!-- KPIs -->
    <div class="tax-kpis">
      <div class="tax-kpi-card kpi-income" id="kpi-income">
        <div class="tax-kpi-icon"><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
        <div class="tax-kpi-label">Ingresos del Mes</div>
        <div class="tax-kpi-value">${u(v.totalVentasNeto+v.debitoFiscal)}</div>
        <div class="tax-kpi-sub">${i.length} comprobante${i.length!==1?"s":""} ${t===9?"· Último mes (Ago): ₡149.031":""}</div>
      </div>
      <div class="tax-kpi-card kpi-expense" id="kpi-expense">
        <div class="tax-kpi-icon"><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"/></svg></div>
        <div class="tax-kpi-label">Gastos del Mes</div>
        <div class="tax-kpi-value">${u(v.totalComprasNeto+v.creditoFiscal)}</div>
        <div class="tax-kpi-sub">${r.length} gasto${r.length!==1?"s":""}</div>
      </div>
      <div class="tax-kpi-card kpi-iva" id="kpi-iva">
        <div class="tax-kpi-icon"><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"/></svg></div>
        <div class="tax-kpi-label">IVA a Pagar</div>
        <div class="tax-kpi-value" style="color:var(--green);">${u(v.ivaPagar)}</div>
        <div class="tax-kpi-sub">${v.saldoFavor>0?"Saldo a favor: "+u(v.saldoFavor):"Compensado (₡0 a pagar)"}</div>
      </div>
      <div class="tax-kpi-card kpi-credit" id="kpi-credit">
        <div class="tax-kpi-icon" style="display:flex;justify-content:space-between;align-items:center;">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          <div style="font-size:10px;font-weight:normal;color:var(--text-soft);text-align:right;">
            Saldo Ant. (Tribu-CR)<br>
            <input type="number" id="input-saldo-anterior" style="width:95px;height:22px;margin-top:3px;padding:0 6px;font-size:11px;font-weight:700;border:1.5px solid var(--accent);border-radius:var(--r);background:var(--surface);outline:none;font-family:var(--font-mono, monospace);" value="${c}" placeholder="₡145 786">
          </div>
        </div>
        <div class="tax-kpi-label" style="margin-top:8px;">Crédito Fiscal Real</div>
        <div class="tax-kpi-value" style="color:var(--accent-dark);">${u(v.creditoTotal)}</div>
        <div class="tax-kpi-sub">Compras mes + Saldo Cuenta Trib.</div>
      </div>
    </div>

    <!-- Chart + Calendar Row -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-4);margin-bottom:var(--sp-4);">

      <!-- Chart -->
      <div class="tax-section" style="animation-delay:0.1s">
        <div class="tax-section-header">
          <div class="tax-section-title"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg> Ingresos vs Gastos — ${d}</div>
        </div>
        <div class="tax-section-body">
          <div class="tax-chart">
            ${k.map(a=>`
              <div class="tax-chart-bar-group">
                <div class="tax-chart-bars">
                  <div class="tax-chart-bar income" style="height:${a.ingresos/$*100}%" data-tooltip="${u(a.ingresos)}"></div>
                  <div class="tax-chart-bar expense" style="height:${a.gastos/$*100}%" data-tooltip="${u(a.gastos)}"></div>
                </div>
                <div class="tax-chart-label">${a.label}</div>
              </div>
            `).join("")}
          </div>
          <div class="tax-chart-legend">
            <div class="tax-chart-legend-item"><div class="tax-chart-legend-dot income"></div> Ingresos</div>
            <div class="tax-chart-legend-item"><div class="tax-chart-legend-dot expense"></div> Gastos</div>
          </div>
        </div>
      </div>

      <!-- Calendar -->
      <div class="tax-section" style="animation-delay:0.2s">
        <div class="tax-section-header">
          <div class="tax-section-title"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg> Calendario Fiscal</div>
        </div>
        <div class="tax-section-body" id="tax-calendar-list">
          <div class="tax-calendar">
            ${D.map(a=>`
              <div class="tax-cal-item ${a.status||""}" data-href="${a.href||"#/impuestos/declaraciones"}" style="cursor:pointer;">
                <div class="tax-cal-date" style="${a.calDateStyle||""}">
                  <span class="day">${a.day}</span>
                  <span class="month">${a.monthLabel}</span>
                </div>
                <div class="tax-cal-info">
                  <div class="label" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <span>${a.label}</span>
                    <span style="font-size:10px;font-weight:700;padding:2px 8px;border-radius:10px;${a.badgeStyle}">${a.badgeText}</span>
                  </div>
                  <div class="sub">${a.sub}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions + Annual Summary -->
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-4);">

      <!-- Quick Actions -->
      <div class="tax-section" style="animation-delay:0.3s">
        <div class="tax-section-header">
          <div class="tax-section-title"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg> Acciones Rápidas</div>
        </div>
        <div class="tax-section-body">
          <div style="display:flex;flex-direction:column;gap:var(--sp-2);">
            <a href="#/impuestos/ingresos" class="tax-btn tax-btn-primary" style="justify-content:center;text-decoration:none;">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V7m0 10v1"/></svg>
              Registrar Ingreso
            </a>
            <a href="#/impuestos/gastos" class="tax-btn tax-btn-accent" style="justify-content:center;text-decoration:none;">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"/></svg>
              Registrar Gasto
            </a>
            <a href="#/impuestos/declaraciones" class="tax-btn tax-btn-outline" style="justify-content:center;text-decoration:none;">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              Calcular Declaración IVA
            </a>
            <a href="#/impuestos/declaraciones" class="tax-btn tax-btn-outline" style="justify-content:center;text-decoration:none;">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
              Generar Reporte
            </a>
          </div>
        </div>
      </div>

      <!-- Annual Summary -->
      <div class="tax-section" style="animation-delay:0.4s">
        <div class="tax-section-header">
          <div class="tax-section-title"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg> Resumen Anual ${d}</div>
        </div>
        <div class="tax-section-body">
          <div class="tax-result">
            <div class="tax-result-row">
              <span class="label">Ingresos brutos acumulados</span>
              <span class="value" style="color:var(--green)">${u(b)}</span>
            </div>
            <div class="tax-result-row">
              <span class="label">Gastos acumulados</span>
              <span class="value" style="color:var(--red)">${u(f)}</span>
            </div>
            <div class="tax-result-row">
              <span class="label">Utilidad bruta</span>
              <span class="value">${u(b-f)}</span>
            </div>
            <div class="tax-result-row">
              <span class="label">Margen</span>
              <span class="value">${b>0?((b-f)/b*100).toFixed(1):"0.0"}%</span>
            </div>
            <div class="tax-result-row total">
              <span class="label">Impuesto Renta estimado</span>
              <span class="value">${u(V.impuestoNeto)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,window._taxMqController)try{window._taxMqController.abort()}catch{}const z=o.querySelectorAll('[style*="grid-template-columns:1fr 1fr"]'),C=window.matchMedia("(max-width: 900px)");function M(){z.forEach(a=>{a.style.gridTemplateColumns=C.matches?"1fr":"1fr 1fr"})}M();const _=new AbortController;window._taxMqController=_,C.addEventListener("change",M,{signal:_.signal}),o.querySelectorAll(".tax-cal-item[data-href]").forEach(a=>{a.addEventListener("click",()=>{const s=a.dataset.href;s&&(window.location.hash=s)})});const A=document.getElementById("input-saldo-anterior");A&&A.addEventListener("change",a=>{let s=Number(a.target.value)||0;s<0&&(s=0),localStorage.setItem(p,s.toString()),w(o,{ingresos:i,gastos:r,allIngresos:l,allGastos:e,creditosFiscales:n,mes:t,anio:d,initialSaldoFavor:s})})}function H(o,i){const r=new Date,l=[];for(let e=o;e<=Math.min(o+3,12);e++){const n=new Date(i,e-1,15),t=e===1?12:e-1,d=e===1?i-1:i,h=r>n;let p="En plazo",m="background:rgba(0,194,168,0.12);color:#00a884;",c="";if(h)p="✓ Al día · Compensado",m="background:rgba(39,174,96,0.12);color:#27ae60;",c="background:rgba(39,174,96,0.1);color:#27ae60;border:1px solid rgba(39,174,96,0.25);";else{const v=Math.ceil((n-r)/864e5);v<=30&&(p=`Próximo · ${v} días`,m="background:rgba(59,130,246,0.12);color:#2563eb;")}l.push({date:n,day:15,monthLabel:x[e-1].substring(0,3).toUpperCase(),label:`IVA ${x[t-1]}`,sub:h?`D-150 • ${d} · Sin saldo deudor`:`D-150 • ${d}`,overdue:!1,status:h?"completed":"upcoming",badgeText:p,badgeStyle:m,calDateStyle:c,href:"#/impuestos/declaraciones"})}for(const e of[6,9,12])if(e>=o){const n=new Date(i,e-1,15),t=r>n;l.push({date:n,day:15,monthLabel:x[e-1].substring(0,3).toUpperCase(),label:"Pago Parcial Renta",sub:t?"Cubierto con saldo a favor":"25% del ISR anterior",overdue:!1,status:t?"completed":"upcoming",badgeText:t?"✓ Sin deuda":"En plazo",badgeStyle:t?"background:rgba(39,174,96,0.12);color:#27ae60;":"background:rgba(0,194,168,0.12);color:#00a884;",calDateStyle:t?"background:rgba(39,174,96,0.1);color:#27ae60;border:1px solid rgba(39,174,96,0.25);":"",href:"#/impuestos/declaraciones"})}return o>=10&&l.push({date:new Date(i+1,2,15),day:15,monthLabel:"MAR",label:"Declaración Renta Anual",sub:`D-101 • Año ${i}`,href:"#/impuestos/declaraciones",overdue:!1,status:"upcoming",badgeText:"En plazo",badgeStyle:"background:rgba(0,194,168,0.12);color:#00a884;"}),l.sort((e,n)=>e.date-n.date).slice(0,6)}export{U as impuestosDashboardView};
