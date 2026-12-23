import{e as D,i as P,a as F,t as B}from"./index-81f33fa8.js";import{r as G,m as H,d as O,b as n,M as x,h as R,u as Y,t as K,f as X,i as J}from"./tax-data-a6ea1c30.js";async function W(){var z;const u=D("/impuestos/gastos");u.setTitle("Gastos y Facturas de Compras"),u.setActions(`
    <button class="bf-btn bf-btn-primary" id="btn-subir-xml-gasto" style="height:36px;padding:0 18px;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:8px;border:none;font-family:var(--font);background:linear-gradient(135deg,#ef4444,#dc2626);color:white;box-shadow:0 3px 12px rgba(239,68,68,0.28);transition:all 0.2s;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
      Subir XML
    </button>
  `);const s=u.content(),y=P(),$=F("fiscalModule");if(!y||!$){u.setActions(""),G(s,{isCR:y,isPro:$});return}const{mes:_,anio:f}=H(),C=window.location.hash;let a=_,r=f,o=[],c=[],k="";v();async function d(i=!1){try{const p=await X(r,a,i);o=p.gastosMes||[],c=p.gastosAnio||[]}catch{o=[]}v()}function v(){var S,E,T,A,M,L;if(window.location.hash!==C)return;const i=o.reduce((t,e)=>t+Number(e.monto_bruto||0),0),p=o.reduce((t,e)=>t+Number(e.monto_iva||0),0),l=o.reduce((t,e)=>t+Number(e.monto_neto||0),0),b=o.filter(t=>t.deducible!==!1),m=b.reduce((t,e)=>t+Number(e.monto_iva||0),0);let w=o;k&&(w=o.filter(t=>[t.descripcion,t.proveedor,String(t.monto_bruto),t.xml_clave].filter(Boolean).join(" ").toLowerCase().includes(k))),s.innerHTML=`
      <style>
        .gst-container { max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 14px; }
        
        /* KPI Cards */
        .gst-kpi-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
        .gst-kpi { 
          background: var(--surface); 
          border: 1px solid var(--border); 
          border-radius: 14px; 
          padding: 15px 16px; 
          position: relative; 
          overflow: hidden; 
          box-shadow: var(--shadow-xs);
          transition: transform 0.2s ease, box-shadow 0.2s ease; 
        }
        .gst-kpi:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
        .gst-kpi::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; }
        .gst-kpi:nth-child(1)::before { background: linear-gradient(90deg, #ef4444, #dc2626); }
        .gst-kpi:nth-child(2)::before { background: linear-gradient(90deg, #f59e0b, #d97706); }
        .gst-kpi:nth-child(3)::before { background: linear-gradient(90deg, #6366f1, #4f46e5); }
        .gst-kpi:nth-child(4)::before { background: linear-gradient(90deg, #10b981, #059669); }
        
        .gst-kpi-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-soft); margin-bottom: 6px; }
        .gst-kpi-value { font-family: 'Outfit', var(--font); font-size: 21px; font-weight: 800; color: var(--text); letter-spacing: -0.03em; line-height: 1.15; font-variant-numeric: tabular-nums; }
        .gst-kpi:nth-child(1) .gst-kpi-value { color: var(--status-err-fg); }
        .gst-kpi:nth-child(4) .gst-kpi-value { color: var(--status-ok-fg); }
        .gst-kpi-sub { font-size: 11.5px; color: var(--text-soft); margin-top: 5px; font-weight: 500; }
        
        /* Toolbar */
        .gst-toolbar { 
          display: flex; 
          align-items: center; 
          gap: 10px; 
          background: var(--surface);
          padding: 10px 14px;
          border-radius: 14px;
          border: 1px solid var(--border);
          box-shadow: var(--shadow-xs);
          flex-wrap: wrap; 
        }
        .gst-select { 
          height: 36px; 
          padding: 0 28px 0 12px; 
          border-radius: 10px; 
          border: 1px solid var(--border); 
          background-color: var(--surface-2); 
          background-image: url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%2394a3b8' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 10px center;
          appearance: none;
          font-size: 12.5px; 
          font-weight: 600;
          font-family: var(--font); 
          color: var(--text); 
          cursor: pointer; 
          outline: none; 
        }
        .gst-select option { background: var(--surface); color: var(--text); }
        .gst-select:focus { border-color: var(--accent); box-shadow: var(--focus); }
        .gst-search-wrap { flex: 1; position: relative; min-width: 200px; }
        .gst-search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-soft); pointer-events: none; display: flex; align-items: center; }
        .gst-search { 
          width: 100%; 
          height: 36px; 
          padding: 0 14px 0 36px; 
          border-radius: 10px; 
          border: 1px solid var(--border); 
          background: var(--surface-2); 
          font-size: 12.5px; 
          font-family: var(--font); 
          color: var(--text); 
          outline: none; 
        }
        .gst-search:focus { border-color: var(--accent); box-shadow: var(--focus); }
        .gst-count { font-size: 12px; color: var(--text-soft); font-weight: 600; white-space: nowrap; padding-right: 4px; }
        
        /* Table Wrap */
        .gst-table-wrap { 
          background: var(--surface, #ffffff); 
          border: 1px solid var(--border, #e5e7eb); 
          border-radius: 12px; 
          overflow-x: auto; 
          box-shadow: 0 1px 3px rgba(0,0,0,0.04);
        }
        .gst-table { width: 100%; border-collapse: separate; border-spacing: 0; }
        .gst-table thead th { 
          padding: 12px 16px; 
          font-size: 11px; 
          font-weight: 700; 
          text-transform: uppercase; 
          letter-spacing: 0.6px; 
          color: var(--text-soft, #4b5563); 
          background: var(--surface-2, #f9fafb); 
          text-align: left; 
          border-bottom: 1px solid var(--border, #e5e7eb); 
          white-space: nowrap; 
        }
        .gst-table thead th.col-r { text-align: right; }
        .gst-table tbody tr { transition: background 0.15s ease; }
        .gst-table tbody tr:hover { background: rgba(239,68,68,0.03); }
        .gst-table tbody tr:not(:last-child) td { border-bottom: 1px solid var(--border-light, #f3f4f6); }
        .gst-table td { padding: 14px 16px; font-size: 13px; color: var(--text, #1f2937); vertical-align: top; }
        .gst-table td.col-r { text-align: right; }
        
        /* Dedicated Columns without text truncation */
        .gst-vendor-cell { font-weight: 600; color: var(--text, #111827); line-height: 1.4; word-break: break-word; min-width: 190px; max-width: 300px; }
        .gst-desc-cell { font-size: 12px; color: var(--text-mid, #4b5563); line-height: 1.45; word-break: break-word; min-width: 220px; max-width: 420px; }
        .gst-tipo-doc { 
          display: inline-block;
          padding: 3px 8px; 
          border-radius: 6px; 
          font-size: 10px; 
          font-weight: 700; 
          letter-spacing: 0.5px; 
          background: var(--surface-2, #f3f4f6); 
          color: var(--text-mid, #374151); 
          border: 1px solid var(--border, #e5e7eb);
        }
        .gst-iva-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 700;
          background: var(--status-info-bg, #eff6ff);
          color: var(--status-info-fg, #1d4ed8);
          border: 1px solid var(--status-info-border, #dbeafe);
          white-space: nowrap;
        }
        .gst-deducible-btn { 
          display: inline-flex; 
          align-items: center; 
          gap: 4px; 
          padding: 3px 10px; 
          border-radius: 20px; 
          font-size: 11px; 
          font-weight: 700; 
          cursor: pointer;
          border: 1px solid transparent;
          transition: all 0.2s;
        }
        .gst-deducible-btn.si { background: var(--status-ok-bg, #ecfdf5); color: var(--status-ok-fg, #047857); border-color: var(--status-ok-border, #d1fae5); }
        .gst-deducible-btn.si:hover { filter: brightness(1.06); }
        .gst-deducible-btn.no { background: var(--status-err-bg, #fef2f2); color: var(--status-err-fg, #b91c1c); border-color: var(--status-err-border, #fee2e2); }
        .gst-deducible-btn.no:hover { filter: brightness(1.06); }
        
        .gst-amount { font-size: 14px; font-weight: 800; color: var(--status-err-fg); letter-spacing: -0.3px; font-variant-numeric: tabular-nums; }
        .gst-num { font-variant-numeric: tabular-nums; font-weight: 500; }
        
        /* Empty State */
        .gst-empty { text-align: center; padding: 56px 20px; }
        .gst-empty-icon { 
          width: 56px; 
          height: 56px; 
          border-radius: 16px; 
          background: linear-gradient(135deg, rgba(239,68,68,0.1), rgba(239,68,68,0.2)); 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          font-size: 26px; 
          margin: 0 auto 14px; 
          color: #dc2626;
        }
        .gst-empty h3 { font-size: 16px; font-weight: 700; color: var(--text, #111827); margin: 0 0 6px; }
        .gst-empty p { font-size: 13px; color: var(--text-soft, #6b7280); margin: 0 0 20px; max-width: 380px; margin-left: auto; margin-right: auto; line-height: 1.5; }
        .gst-empty-btn { 
          height: 38px; 
          padding: 0 22px; 
          border-radius: 8px; 
          font-size: 12px; 
          font-weight: 600; 
          cursor: pointer; 
          border: 1px solid var(--border, #d1d5db); 
          background: var(--surface, #ffffff); 
          color: var(--text, #374151); 
          font-family: var(--font); 
          transition: all 0.2s; 
        }
        .gst-empty-btn:hover { border-color: #ef4444; color: var(--status-err-fg, #dc2626); background: var(--status-err-bg, #fef2f2); }
        
        @media (max-width: 900px) {
          .gst-kpi-row { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .gst-kpi-row { grid-template-columns: 1fr; }
          .gst-container { padding: 12px; }
        }
      </style>

      <div class="gst-container">
        ${O("gastos")}
        <!-- KPI Cards -->
        <div class="gst-kpi-row">
          <div class="gst-kpi">
            <div class="gst-kpi-label">Total Gastos Bruto</div>
            <div class="gst-kpi-value">${n(i)}</div>
            <div class="gst-kpi-sub">${o.length} comprobante${o.length!==1?"s":""} registrados</div>
          </div>
          <div class="gst-kpi">
            <div class="gst-kpi-label">IVA Pagado Total</div>
            <div class="gst-kpi-value">${n(p)}</div>
            <div class="gst-kpi-sub">Crédito fiscal potencial</div>
          </div>
          <div class="gst-kpi">
            <div class="gst-kpi-label">Compras Netas</div>
            <div class="gst-kpi-value">${n(l)}</div>
            <div class="gst-kpi-sub">Base imponible sin IVA</div>
          </div>
          <div class="gst-kpi">
            <div class="gst-kpi-label">IVA Crédito Deducible</div>
            <div class="gst-kpi-value">${n(m)}</div>
            <div class="gst-kpi-sub">${b.length} compras deducibles</div>
          </div>
        </div>

        <!-- Toolbar -->
        <div class="gst-toolbar">
          <select id="filter-mes" class="gst-select">
            <option value="0" ${a===0?"selected":""}>Todos los meses</option>
            ${x.map((t,e)=>`<option value="${e+1}" ${e+1===a?"selected":""}>${t}</option>`).join("")}
          </select>
          <select id="filter-anio" class="gst-select">
            ${[f-3,f-2,f-1,f,f+1].map(t=>`<option value="${t}" ${t===r?"selected":""}>${t}</option>`).join("")}
          </select>
          <div class="gst-search-wrap">
            <span class="gst-search-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            </span>
            <input type="text" class="gst-search" id="gst-search" autocomplete="off" spellcheck="false" placeholder="Buscar por proveedor, descripción de compra, monto o clave...">
          </div>
          <span class="gst-count">${w.length} de ${o.length} comprobantes</span>
        </div>

        <!-- Content -->
        ${w.length===0?(()=>{const t=c.length>0?c[0]:null,e=t?Number(t.periodo_mes||0):0;return`
          <div class="gst-empty">
            <div class="gst-empty-icon"><svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z"/></svg></div>
            <h3>${o.length===0?a===0?"Sin gastos registrados en "+r:"Sin gastos en "+x[a-1]+" "+r:"Sin resultados para la búsqueda"}</h3>
            <p>${o.length===0?e>0&&a>0?`Tu último gasto registrado en ${r} fue en <strong>${x[e-1]} ${r}</strong> (${c.length} comprobante${c.length!==1?"s":""} en el año).`:"Las facturas electrónicas de compras recibidas de tus proveedores aparecerán aquí automáticamente con su desglose.":"Probá con otro término de búsqueda o proveedor."}</p>
            ${o.length===0?`
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                ${e>0&&a>0?`<button class="gst-empty-btn" id="btn-jump-latest-gst" data-mes="${e}">Ver ${x[e-1]} ${r}</button>`:'<button class="gst-empty-btn" id="btn-change-month">← Ver mes anterior</button>'}
                ${c.length>0&&a>0?`<button class="gst-empty-btn" id="btn-view-all-year-gst">Ver todo ${r} (${c.length})</button>`:""}
              </div>
            `:""}
          </div>
        `})():`
          <div class="gst-table-wrap">
            <table class="gst-table">
              <thead>
                <tr>
                  <th style="width:90px;">Fecha</th>
                  <th style="width:70px;">Doc</th>
                  <th>Proveedor (Emisor)</th>
                  <th>Detalle de Compra / Concepto</th>
                  <th style="width:80px;text-align:center;">IVA %</th>
                  <th style="width:95px;text-align:center;">Deducible</th>
                  <th class="col-r" style="width:130px;">Neto</th>
                  <th class="col-r" style="width:110px;">IVA</th>
                  <th class="col-r" style="width:140px;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${w.map(t=>{const e=R(t.fecha),h=t.deducible!==!1,N=t.proveedor||"Proveedor General",g=t.descripcion||"Compra de bienes o servicios";return`
                    <tr>
                      <td style="white-space:nowrap;color:var(--text-soft,#6b7280);font-size:12px;font-weight:600;">${e}</td>
                      <td><span class="gst-tipo-doc">FE</span></td>
                      <td>
                        <div class="gst-vendor-cell">${V(N)}</div>
                      </td>
                      <td>
                        <div class="gst-desc-cell">${V(g)}</div>
                      </td>
                      <td style="text-align:center;">
                        <span class="gst-iva-badge">${t.tarifa_iva||13}%</span>
                      </td>
                      <td style="text-align:center;">
                        <button class="gst-deducible-btn ${h?"si":"no"}" data-id="${t.id}" data-deducible="${h}" title="Clic para alternar deducibilidad fiscal">
                          ${h?"✓ Sí":"✗ No"}
                        </button>
                      </td>
                      <td class="col-r">
                        <span class="gst-num" style="color:var(--text,#374151);font-weight:600;">${n(t.monto_neto)}</span>
                      </td>
                      <td class="col-r">
                        <span class="gst-num" style="color:#f59e0b;font-weight:600;">${n(t.monto_iva)}</span>
                      </td>
                      <td class="col-r">
                        <span class="gst-amount">${n(t.monto_bruto)}</span>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
              <tfoot>
                <tr style="background:var(--panel-subtle,#f9fafb);border-top:2px solid var(--panel-border,#e5e7eb);">
                  <td colspan="6" style="padding:14px 16px;font-size:12px;font-weight:800;color:var(--heading-color,#1f2937);text-transform:uppercase;letter-spacing:0.75px;">
                    Totales ${a===0?"Año "+r:x[a-1]+" "+r}
                  </td>
                  <td class="col-r" style="padding:14px 16px;font-size:13px;font-weight:700;color:var(--heading-color,#1f2937);">${n(l)}</td>
                  <td class="col-r" style="padding:14px 16px;font-size:13px;font-weight:700;color:#f59e0b;">${n(p)}</td>
                  <td class="col-r" style="padding:14px 16px;">
                    <span style="font-size:15px;font-weight:800;color:var(--status-err-fg);">${n(i)}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        `}
      </div>
    `,(S=s.querySelector("#filter-mes"))==null||S.addEventListener("change",t=>{a=Number(t.target.value),d()}),(E=s.querySelector("#filter-anio"))==null||E.addEventListener("change",t=>{r=Number(t.target.value),d()}),(T=s.querySelector("#gst-search"))==null||T.addEventListener("input",t=>{k=t.target.value.toLowerCase(),v()}),(A=s.querySelector("#btn-change-month"))==null||A.addEventListener("click",()=>{a=a>1?a-1:12,a===12&&r--,d()}),(M=s.querySelector("#btn-jump-latest-gst"))==null||M.addEventListener("click",t=>{const e=Number(t.currentTarget.dataset.mes||0);e>0&&(a=e,d())}),(L=s.querySelector("#btn-view-all-year-gst"))==null||L.addEventListener("click",()=>{a=0,d()}),s.querySelectorAll(".gst-deducible-btn").forEach(t=>{t.addEventListener("click",async e=>{const h=t.dataset.id,g=!(t.dataset.deducible==="true");t.disabled=!0,t.className=`gst-deducible-btn ${g?"si":"no"}`,t.textContent=g?"✓ Sí":"✗ No",t.dataset.deducible=String(g);const j=o.find(I=>I.id===h);j&&(j.deducible=g),await Y(h,{deducible:g}),t.disabled=!1,v()})})}function q(){const i=document.createElement("input");i.type="file",i.accept=".xml",i.multiple=!0,i.onchange=async p=>{let l=0;for(const b of p.target.files)try{const m=await b.text();await fetch("/api/facturas/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:b.name,content:m})}),l++}catch{B(`Error: ${b.name}`,"error")}l>0&&(B(`✅ ${l} archivo${l>1?"s":""} importado${l>1?"s":""}`,"success"),J(),d(!0))},i.click()}(z=document.getElementById("btn-subir-xml-gasto"))==null||z.addEventListener("click",q),d(!0),K(()=>{window.location.hash===C&&d(!0)})}function V(u){const s=document.createElement("span");return s.textContent=u,s.innerHTML}export{W as impuestosGastosView};
