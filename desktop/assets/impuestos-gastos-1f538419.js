import{e as _,t as T}from"./index-f9df8a09.js";import{m as I,b as r,M as w,u as q,f as B,i as V}from"./tax-data-dbbdf5a1.js";async function G(){var y;const f=_("/impuestos/gastos");f.setTitle("Gastos y Facturas de Compras"),f.setActions(`
    <button class="bf-btn bf-btn-primary" id="btn-subir-xml-gasto" style="height:36px;padding:0 18px;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:8px;border:none;font-family:var(--font);background:linear-gradient(135deg,#ef4444,#dc2626);color:white;box-shadow:0 3px 12px rgba(239,68,68,0.28);transition:all 0.2s;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
      Subir XML
    </button>
  `);const i=f.content(),{mes:N,anio:c}=I(),A=window.location.hash;let a=N,n=c,e=[],m="";u();async function b(s=!1){try{e=(await B(n,a,s)).gastosMes}catch{e=[]}u()}function u(){var k,$,z,C;if(window.location.hash!==A)return;const s=e.reduce((t,o)=>t+Number(o.monto_bruto||0),0),x=e.reduce((t,o)=>t+Number(o.monto_iva||0),0),d=e.reduce((t,o)=>t+Number(o.monto_neto||0),0),p=e.filter(t=>t.deducible!==!1),h=p.reduce((t,o)=>t+Number(o.monto_iva||0),0);let v=e;m&&(v=e.filter(t=>[t.descripcion,t.proveedor,String(t.monto_bruto),t.xml_clave].filter(Boolean).join(" ").toLowerCase().includes(m))),i.innerHTML=`
      <style>
        .gst-container { padding: 20px 24px; max-width: 1400px; margin: 0 auto; }
        
        /* KPI Cards */
        .gst-kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 18px; }
        .gst-kpi { 
          background: var(--surface, #ffffff); 
          border: 1px solid var(--border, #e5e7eb); 
          border-radius: 12px; 
          padding: 16px 18px; 
          position: relative; 
          overflow: hidden; 
          box-shadow: 0 1px 3px rgba(0,0,0,0.04);
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s; 
        }
        .gst-kpi:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0,0,0,0.06); }
        .gst-kpi::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3.5px; }
        .gst-kpi:nth-child(1)::before { background: linear-gradient(90deg, #ef4444, #dc2626); }
        .gst-kpi:nth-child(2)::before { background: linear-gradient(90deg, #f59e0b, #d97706); }
        .gst-kpi:nth-child(3)::before { background: linear-gradient(90deg, #6366f1, #4f46e5); }
        .gst-kpi:nth-child(4)::before { background: linear-gradient(90deg, #10b981, #059669); }
        
        .gst-kpi-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.75px; color: var(--text-soft, #6b7280); margin-bottom: 6px; }
        .gst-kpi-value { font-size: 22px; font-weight: 800; color: var(--text, #111827); letter-spacing: -0.5px; line-height: 1.2; font-variant-numeric: tabular-nums; }
        .gst-kpi:nth-child(1) .gst-kpi-value { color: #dc2626; }
        .gst-kpi:nth-child(4) .gst-kpi-value { color: #059669; }
        .gst-kpi-sub { font-size: 11px; color: var(--text-soft, #6b7280); margin-top: 5px; font-weight: 500; }
        
        /* Toolbar */
        .gst-toolbar { 
          display: flex; 
          align-items: center; 
          gap: 12px; 
          margin-bottom: 16px; 
          background: var(--surface, #ffffff);
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid var(--border, #e5e7eb);
          box-shadow: 0 1px 2px rgba(0,0,0,0.03);
          flex-wrap: wrap; 
        }
        .gst-select { 
          height: 36px; 
          padding: 0 12px; 
          border-radius: 8px; 
          border: 1px solid var(--border, #d1d5db); 
          background: var(--surface, #ffffff); 
          font-size: 12px; 
          font-weight: 600;
          font-family: var(--font); 
          color: var(--text, #1f2937); 
          cursor: pointer; 
          outline: none; 
          transition: all 0.2s; 
        }
        .gst-select:focus { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,0.15); }
        .gst-search-wrap { flex: 1; position: relative; min-width: 220px; }
        .gst-search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #9ca3af; pointer-events: none; display: flex; align-items: center; }
        .gst-search { 
          width: 100%; 
          height: 36px; 
          padding: 0 14px 0 36px; 
          border-radius: 8px; 
          border: 1px solid var(--border, #d1d5db); 
          background: var(--surface, #ffffff); 
          font-size: 12px; 
          font-family: var(--font); 
          color: var(--text, #1f2937); 
          outline: none; 
          transition: all 0.2s; 
        }
        .gst-search:focus { border-color: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,0.15); }
        .gst-count { font-size: 12px; color: var(--text-soft, #6b7280); font-weight: 600; white-space: nowrap; padding-right: 4px; }
        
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
          background: #f9fafb; 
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
          background: #f3f4f6; 
          color: #374151; 
          border: 1px solid #e5e7eb;
        }
        .gst-iva-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 700;
          background: #eff6ff;
          color: #1d4ed8;
          border: 1px solid #dbeafe;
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
        .gst-deducible-btn.si { background: #ecfdf5; color: #047857; border-color: #d1fae5; }
        .gst-deducible-btn.si:hover { background: #d1fae5; }
        .gst-deducible-btn.no { background: #fef2f2; color: #b91c1c; border-color: #fee2e2; }
        .gst-deducible-btn.no:hover { background: #fee2e2; }
        
        .gst-amount { font-size: 14px; font-weight: 800; color: #dc2626; letter-spacing: -0.3px; font-variant-numeric: tabular-nums; }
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
        .gst-empty-btn:hover { border-color: #ef4444; color: #dc2626; background: #fef2f2; }
        
        @media (max-width: 900px) {
          .gst-kpi-row { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .gst-kpi-row { grid-template-columns: 1fr; }
          .gst-container { padding: 12px; }
        }
      </style>

      <div class="gst-container">
        <!-- KPI Cards -->
        <div class="gst-kpi-row">
          <div class="gst-kpi">
            <div class="gst-kpi-label">Total Gastos Bruto</div>
            <div class="gst-kpi-value">${r(s)}</div>
            <div class="gst-kpi-sub">${e.length} comprobante${e.length!==1?"s":""} registrados</div>
          </div>
          <div class="gst-kpi">
            <div class="gst-kpi-label">IVA Pagado Total</div>
            <div class="gst-kpi-value">${r(x)}</div>
            <div class="gst-kpi-sub">Crédito fiscal potencial</div>
          </div>
          <div class="gst-kpi">
            <div class="gst-kpi-label">Compras Netas</div>
            <div class="gst-kpi-value">${r(d)}</div>
            <div class="gst-kpi-sub">Base imponible sin IVA</div>
          </div>
          <div class="gst-kpi">
            <div class="gst-kpi-label">IVA Crédito Deducible</div>
            <div class="gst-kpi-value">${r(h)}</div>
            <div class="gst-kpi-sub">${p.length} compras deducibles</div>
          </div>
        </div>

        <!-- Toolbar -->
        <div class="gst-toolbar">
          <select id="filter-mes" class="gst-select">
            <option value="0" ${a===0?"selected":""}>Todos los meses</option>
            ${w.map((t,o)=>`<option value="${o+1}" ${o+1===a?"selected":""}>${t}</option>`).join("")}
          </select>
          <select id="filter-anio" class="gst-select">
            ${[c-3,c-2,c-1,c,c+1].map(t=>`<option value="${t}" ${t===n?"selected":""}>${t}</option>`).join("")}
          </select>
          <div class="gst-search-wrap">
            <span class="gst-search-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            </span>
            <input type="text" class="gst-search" id="gst-search" autocomplete="off" spellcheck="false" placeholder="Buscar por proveedor, descripción de compra, monto o clave...">
          </div>
          <span class="gst-count">${v.length} de ${e.length} comprobantes</span>
        </div>

        <!-- Content -->
        ${v.length===0?`
          <div class="gst-empty">
            <div class="gst-empty-icon">🧾</div>
            <h3>${e.length===0?a===0?"Sin gastos registrados en "+n:"Sin gastos en "+w[a-1]+" "+n:"Sin resultados para la búsqueda"}</h3>
            <p>${e.length===0?"Las facturas electrónicas de compras recibidas de tus proveedores aparecerán aquí detalladas automáticamente con su desglose.":"Probá con otro término de búsqueda o proveedor."}</p>
            ${e.length===0?'<button class="gst-empty-btn" id="btn-change-month">← Ver mes anterior</button>':""}
          </div>
        `:`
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
                ${v.map(t=>{const o=t.fecha?new Date(t.fecha).toLocaleDateString("es-CR",{day:"2-digit",month:"short",year:"numeric"}):"—",g=t.deducible!==!1,S=t.proveedor||"Proveedor General",l=t.descripcion||"Compra de bienes o servicios";return`
                    <tr>
                      <td style="white-space:nowrap;color:var(--text-soft,#6b7280);font-size:12px;font-weight:600;">${o}</td>
                      <td><span class="gst-tipo-doc">FE</span></td>
                      <td>
                        <div class="gst-vendor-cell">${L(S)}</div>
                      </td>
                      <td>
                        <div class="gst-desc-cell">${L(l)}</div>
                      </td>
                      <td style="text-align:center;">
                        <span class="gst-iva-badge">${t.tarifa_iva||13}%</span>
                      </td>
                      <td style="text-align:center;">
                        <button class="gst-deducible-btn ${g?"si":"no"}" data-id="${t.id}" data-deducible="${g}" title="Clic para alternar deducibilidad fiscal">
                          ${g?"✓ Sí":"✗ No"}
                        </button>
                      </td>
                      <td class="col-r">
                        <span class="gst-num" style="color:var(--text,#374151);font-weight:600;">${r(t.monto_neto)}</span>
                      </td>
                      <td class="col-r">
                        <span class="gst-num" style="color:#f59e0b;font-weight:600;">${r(t.monto_iva)}</span>
                      </td>
                      <td class="col-r">
                        <span class="gst-amount">${r(t.monto_bruto)}</span>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
              <tfoot>
                <tr style="background:#f9fafb;border-top:2px solid var(--border,#e5e7eb);">
                  <td colspan="6" style="padding:14px 16px;font-size:12px;font-weight:800;color:var(--text,#1f2937);text-transform:uppercase;letter-spacing:0.75px;">
                    Totales ${a===0?"Año "+n:w[a-1]+" "+n}
                  </td>
                  <td class="col-r" style="padding:14px 16px;font-size:13px;font-weight:700;color:var(--text,#1f2937);">${r(d)}</td>
                  <td class="col-r" style="padding:14px 16px;font-size:13px;font-weight:700;color:#f59e0b;">${r(x)}</td>
                  <td class="col-r" style="padding:14px 16px;">
                    <span style="font-size:16px;font-weight:800;color:#dc2626;">${r(s)}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        `}
      </div>
    `,(k=i.querySelector("#filter-mes"))==null||k.addEventListener("change",t=>{a=Number(t.target.value),b()}),($=i.querySelector("#filter-anio"))==null||$.addEventListener("change",t=>{n=Number(t.target.value),b()}),(z=i.querySelector("#gst-search"))==null||z.addEventListener("input",t=>{m=t.target.value.toLowerCase(),u()}),(C=i.querySelector("#btn-change-month"))==null||C.addEventListener("click",()=>{a=a>1?a-1:12,a===12&&n--,b()}),i.querySelectorAll(".gst-deducible-btn").forEach(t=>{t.addEventListener("click",async o=>{const g=t.dataset.id,l=!(t.dataset.deducible==="true");t.disabled=!0,t.className=`gst-deducible-btn ${l?"si":"no"}`,t.textContent=l?"✓ Sí":"✗ No",t.dataset.deducible=String(l);const E=e.find(D=>D.id===g);E&&(E.deducible=l),await q(g,{deducible:l}),t.disabled=!1,u()})})}function M(){const s=document.createElement("input");s.type="file",s.accept=".xml",s.multiple=!0,s.onchange=async x=>{let d=0;for(const p of x.target.files)try{const h=await p.text();await fetch("/api/facturas/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:p.name,content:h})}),d++}catch{T(`Error: ${p.name}`,"error")}d>0&&(T(`✅ ${d} archivo${d>1?"s":""} importado${d>1?"s":""}`,"success"),V(),b(!0))},s.click()}(y=document.getElementById("btn-subir-xml-gasto"))==null||y.addEventListener("click",M),b(!0)}function L(f){const i=document.createElement("span");return i.textContent=f,i.innerHTML}export{G as impuestosGastosView};
