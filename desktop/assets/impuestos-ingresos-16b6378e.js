import{e as R,i as O,a as X,b as Y,o as G,c as K,d as U,t as P}from"./index-adbe2a6e.js";import{r as J,m as Q,d as W,b as h,M as $,h as Z,t as ee,f as te,i as oe}from"./tax-data-4856b9e7.js";async function ie(){var V;const w=R("/impuestos/ingresos");w.setTitle("Ingresos y Facturación Emitida"),w.setActions(`
    <button class="bf-btn bf-btn-primary" id="btn-subir-xml-ing" style="height:36px;padding:0 18px;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:8px;border:none;font-family:var(--font);background:linear-gradient(135deg,#00b894,#00cec9);color:white;box-shadow:0 3px 12px rgba(0,184,148,0.28);transition:all 0.2s;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
      Subir XML
    </button>
  `);const g=w.content(),N=O(),F=X("fiscalModule");if(!N||!F){w.setActions(""),J(g,{isCR:N,isPro:F});return}const{mes:j,anio:y}=Q(),D=window.location.hash;let a=j,r=y,i=[],v=[],A=[],M="";L();function q(n){if(!A.length)return null;const u=String(n.xml_clave||"").replace(/\D/g,"");if(u){const o=A.find(l=>{var t,E;const c=String(l.clave_hacienda||((t=l._meta)==null?void 0:t.clave_hacienda)||"").replace(/\D/g,"");if(c&&c===u)return!0;const p=String(((E=l._meta)==null?void 0:E.consecutivo_hacienda)||"").replace(/\D/g,"");if(p.length===20&&u.includes(p))return!0;const e=String(l.doc_num||"").replace(/\D/g,"");return e.length>=8&&u.includes(e)});if(o)return o}const d=String(n.fecha||"").slice(0,10),s=Number(n.monto_bruto||0),b=String(n.cliente||"").toLowerCase().trim(),f=A.filter(o=>{const l=String(o.fecha||"").slice(0,10),c=o.moneda==="USD"?Number(o.tipo_cambio||520)*1.03:1,p=Number(o.total||0)*c;return l===d&&Math.abs(p-s)<=2.5});if(f.length===1)return f[0];if(f.length>1&&b){const o=f.find(l=>{var p,e;const c=String(((p=l.clientes)==null?void 0:p.empresa)||((e=l.clientes)==null?void 0:e.nombre)||"").toLowerCase();return c&&(c.includes(b)||b.includes(c))});return o||f[0]}return null}async function x(n=!1){try{const u=await Y(),[d,s,b,f]=await Promise.all([te(r,a,n),u.from("documentos").select("id, doc_type, doc_num, fecha, total, moneda, tipo_cambio, estado, abonos, clientes(nombre, empresa)").eq("doc_type","FAC").order("created_at",{ascending:!1}),G(),K()]);i=d.ingresosMes||[],v=d.ingresosAnio||[],A=((s==null?void 0:s.data)||[]).map(o=>{const l=Array.isArray(o.abonos)&&o.abonos.length>0?o.abonos:b[String(o.id)]||[],c=f[String(o.id)]||{},p=U(o,l,c);return{...o,_meta:c,_pagos:p}})}catch{i=[]}L()}function L(){var b,f,o,l,c,p;if(window.location.hash!==D)return;const n=i.reduce((e,t)=>e+Number(t.monto_bruto||0),0),u=i.reduce((e,t)=>e+Number(t.monto_iva||0),0),d=i.reduce((e,t)=>e+Number(t.monto_neto||0),0);let s=i;M&&(s=i.filter(e=>[e.descripcion,e.cliente,String(e.monto_bruto),e.xml_clave].filter(Boolean).join(" ").toLowerCase().includes(M))),g.innerHTML=`
      <style>
        .ing-container { max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 14px; }
        
        /* KPI Cards */
        .ing-kpi-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
        .ing-kpi { 
          background: var(--surface); 
          border: 1px solid var(--border); 
          border-radius: 14px; 
          padding: 15px 16px; 
          position: relative; 
          overflow: hidden; 
          box-shadow: var(--shadow-xs);
          transition: transform 0.2s ease, box-shadow 0.2s ease; 
        }
        .ing-kpi:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
        .ing-kpi::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; }
        .ing-kpi:nth-child(1)::before { background: linear-gradient(90deg, #10b981, #059669); }
        .ing-kpi:nth-child(2)::before { background: linear-gradient(90deg, #06b6d4, #0284c7); }
        .ing-kpi:nth-child(3)::before { background: linear-gradient(90deg, #6366f1, #4f46e5); }
        .ing-kpi:nth-child(4)::before { background: linear-gradient(90deg, #10b981, #14b8a6); }
        
        .ing-kpi-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-soft); margin-bottom: 6px; }
        .ing-kpi-value { font-family: 'Outfit', var(--font); font-size: 21px; font-weight: 800; color: var(--text); letter-spacing: -0.03em; line-height: 1.15; font-variant-numeric: tabular-nums; }
        .ing-kpi:nth-child(1) .ing-kpi-value { color: var(--status-ok-fg); }
        .ing-kpi:nth-child(4) .ing-kpi-value { color: var(--status-ok-fg); }
        .ing-kpi-sub { font-size: 11.5px; color: var(--text-soft); margin-top: 5px; font-weight: 500; }
        
        /* Toolbar */
        .ing-toolbar { 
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
        .ing-select { 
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
        .ing-select option { background: var(--surface); color: var(--text); }
        .ing-select:focus { border-color: var(--accent); box-shadow: var(--focus); }
        .ing-search-wrap { flex: 1; position: relative; min-width: 200px; }
        .ing-search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--text-soft); pointer-events: none; display: flex; align-items: center; }
        .ing-search { 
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
        .ing-search:focus { border-color: var(--accent); box-shadow: var(--focus); }
        .ing-count { font-size: 12px; color: var(--text-soft); font-weight: 600; white-space: nowrap; padding-right: 4px; }
        
        /* Table Wrap */
        .ing-table-wrap { 
          background: var(--surface, #ffffff); 
          border: 1px solid var(--border, #e5e7eb); 
          border-radius: 12px; 
          overflow-x: auto; 
          box-shadow: 0 1px 3px rgba(0,0,0,0.04);
        }
        .ing-table { width: 100%; border-collapse: separate; border-spacing: 0; }
        .ing-table thead th { 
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
        .ing-table thead th.col-r { text-align: right; }
        .ing-table tbody tr { transition: background 0.15s ease; }
        .ing-table tbody tr:hover { background: rgba(16,185,129,0.035); }
        .ing-table tbody tr:not(:last-child) td { border-bottom: 1px solid var(--border-light, #f3f4f6); }
        .ing-table td { padding: 14px 16px; font-size: 13px; color: var(--text, #1f2937); vertical-align: top; }
        .ing-table td.col-r { text-align: right; }
        
        /* Text Columns with No Cutoff & Separate Columns */
        .ing-client-cell { font-weight: 600; color: var(--text, #111827); line-height: 1.4; word-break: break-word; min-width: 200px; max-width: 320px; }
        .ing-desc-cell { font-size: 12px; color: var(--text-mid, #4b5563); line-height: 1.45; word-break: break-word; min-width: 240px; max-width: 440px; }
        .ing-tipo-doc { 
          display: inline-block;
          padding: 3px 8px; 
          border-radius: 6px; 
          font-size: 10px; 
          font-weight: 700; 
          letter-spacing: 0.5px; 
          background: var(--status-info-bg, #eef2ff); 
          color: var(--status-info-fg, #4338ca); 
          border: 1px solid var(--status-info-border, #e0e7ff);
        }
        .ing-iva-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 700;
          background: var(--status-ok-bg, #ecfdf5);
          color: var(--status-ok-fg, #047857);
          border: 1px solid var(--status-ok-border, #d1fae5);
          white-space: nowrap;
        }
        .ing-amount { font-size: 14px; font-weight: 800; color: var(--status-ok-fg, #047857); letter-spacing: -0.3px; font-variant-numeric: tabular-nums; }
        .ing-num { font-variant-numeric: tabular-nums; font-weight: 500; }
        
        /* Empty State */
        .ing-empty { text-align: center; padding: 56px 20px; }
        .ing-empty-icon { 
          width: 56px; 
          height: 56px; 
          border-radius: 16px; 
          background: linear-gradient(135deg, rgba(16,185,129,0.1), rgba(16,185,129,0.2)); 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          font-size: 26px; 
          margin: 0 auto 14px; 
          color: #059669;
        }
        .ing-empty h3 { font-size: 16px; font-weight: 700; color: var(--text, #111827); margin: 0 0 6px; }
        .ing-empty p { font-size: 13px; color: var(--text-soft, #6b7280); margin: 0 0 20px; max-width: 380px; margin-left: auto; margin-right: auto; line-height: 1.5; }
        .ing-empty-btn { 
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
        .ing-empty-btn:hover { border-color: #10b981; color: var(--status-ok-fg, #059669); background: var(--status-ok-bg, #ecfdf5); }
        
        @media (max-width: 900px) {
          .ing-kpi-row { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .ing-kpi-row { grid-template-columns: 1fr; }
          .ing-container { padding: 12px; }
        }
      </style>

      <div class="ing-container">
        ${W("ingresos")}
        <!-- KPI Cards -->
        <div class="ing-kpi-row">
          <div class="ing-kpi">
            <div class="ing-kpi-label">Ventas Netas</div>
            <div class="ing-kpi-value">${h(d)}</div>
            <div class="ing-kpi-sub">${i.length} factura${i.length!==1?"s":""} emitidas</div>
          </div>
          <div class="ing-kpi">
            <div class="ing-kpi-label">IVA Cobrado</div>
            <div class="ing-kpi-value">${h(u)}</div>
            <div class="ing-kpi-sub">Débito fiscal del mes</div>
          </div>
          <div class="ing-kpi">
            <div class="ing-kpi-label">Promedio / Factura</div>
            <div class="ing-kpi-value">${h(i.length>0?n/i.length:0)}</div>
            <div class="ing-kpi-sub">Facturación promedio del período</div>
          </div>
          <div class="ing-kpi">
            <div class="ing-kpi-label">Total Bruto Facturado</div>
            <div class="ing-kpi-value">${h(n)}</div>
            <div class="ing-kpi-sub">Total ${a===0?"Año "+r:$[a-1]+" "+r}</div>
          </div>
        </div>

        <!-- Toolbar -->
        <div class="ing-toolbar">
          <select id="filter-mes" class="ing-select">
            <option value="0" ${a===0?"selected":""}>Todos los meses</option>
            ${$.map((e,t)=>`<option value="${t+1}" ${t+1===a?"selected":""}>${e}</option>`).join("")}
          </select>
          <select id="filter-anio" class="ing-select">
            ${[y-3,y-2,y-1,y,y+1].map(e=>`<option value="${e}" ${e===r?"selected":""}>${e}</option>`).join("")}
          </select>
          <div class="ing-search-wrap">
            <span class="ing-search-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            </span>
            <input type="text" class="ing-search" id="ing-search" autocomplete="off" spellcheck="false" placeholder="Buscar por cliente, descripción del servicio, monto o clave...">
          </div>
          <span class="ing-count">${s.length} de ${i.length} comprobantes</span>
        </div>

        <!-- Content -->
        ${s.length===0?(()=>{const e=v.length>0?v[0]:null,t=e?Number(e.periodo_mes||0):0;return`
          <div class="ing-empty">
            <div class="ing-empty-icon"><svg width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg></div>
            <h3>${i.length===0?a===0?"Sin ingresos registrados en "+r:"Sin ingresos en "+$[a-1]+" "+r:"Sin resultados para la búsqueda"}</h3>
            <p>${i.length===0?t>0&&a>0?`Tu último ingreso registrado en ${r} fue en <strong>${$[t-1]} ${r}</strong> (${v.length} comprobante${v.length!==1?"s":""} en el año).`:"Las facturas electrónicas de venta que emitás aparecerán aquí automáticamente con su desglose fiscal.":"Probá buscando con otro nombre de cliente, término de servicio o monto."}</p>
            ${i.length===0?`
              <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
                ${t>0&&a>0?`<button class="ing-empty-btn" id="btn-jump-latest" data-mes="${t}">Ver ${$[t-1]} ${r}</button>`:'<button class="ing-empty-btn" id="btn-change-month">← Ver mes anterior</button>'}
                ${v.length>0&&a>0?`<button class="ing-empty-btn" id="btn-view-all-year">Ver todo ${r} (${v.length})</button>`:""}
              </div>
            `:""}
          </div>
        `})():`
          <div class="ing-table-wrap">
            <table class="ing-table">
              <thead>
                <tr>
                  <th style="width:90px;">Fecha</th>
                  <th style="width:70px;">Doc</th>
                  <th>Cliente (Receptor)</th>
                  <th>Descripción del Servicio / Producto</th>
                  <th style="width:120px;text-align:center;">Estado Cobro</th>
                  <th style="width:80px;text-align:center;">IVA %</th>
                  <th class="col-r" style="width:130px;">Neto</th>
                  <th class="col-r" style="width:110px;">IVA</th>
                  <th class="col-r" style="width:140px;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${s.map(e=>{const t=Z(e.fecha),E=e.cliente||"Cliente General",H=e.descripcion||"Servicios profesionales",k=q(e);let B='<span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:700;background:var(--panel-subtle,rgba(148,163,184,0.14));color:var(--muted-color,#64748b);border:1px solid var(--panel-border,rgba(148,163,184,0.28));white-space:nowrap;">XML Fiscal</span>';if(k!=null&&k._pagos){const m=k._pagos;let C="rgba(16,185,129,0.14)",S="#10b981",_="rgba(16,185,129,0.34)",z="✓ Pagada";m.isVencida?(C="rgba(239,68,68,0.15)",S="#ef4444",_="rgba(239,68,68,0.34)",z=`⚠ Vencida (${m.diasVencida}d)`):m.estadoReal==="abono_parcial"?(C="rgba(245,158,11,0.16)",S="#f59e0b",_="rgba(245,158,11,0.36)",z=`Abono (${m.porcentaje}%)`):!m.isPagada&&!m.isAnulada?(C="rgba(59,130,246,0.15)",S="#3b82f6",_="rgba(59,130,246,0.34)",z=m.condicionVenta==="credito"?"Crédito":"Por cobrar"):m.isAnulada&&(C="rgba(148,163,184,0.14)",S="var(--muted-color,#64748b)",_="rgba(148,163,184,0.3)",z="Anulada"),B=`<a href="#/documentos/${k.id}" title="Ver factura ${T(k.doc_num||"")}" style="text-decoration:none;display:inline-block;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:700;background:${C};color:${S};border:1px solid ${_};white-space:nowrap;">${T(z)}</a>`}return`
                    <tr>
                      <td style="white-space:nowrap;color:var(--text-soft,#6b7280);font-size:12px;font-weight:600;">${t}</td>
                      <td><span class="ing-tipo-doc">FE</span></td>
                      <td>
                        <div class="ing-client-cell">${T(E)}</div>
                      </td>
                      <td>
                        <div class="ing-desc-cell">${T(H)}</div>
                      </td>
                      <td style="text-align:center;">
                        ${B}
                      </td>
                      <td style="text-align:center;">
                        <span class="ing-iva-badge">${e.tarifa_iva||13}%</span>
                      </td>
                      <td class="col-r">
                        <span class="ing-num" style="color:var(--text,#374151);font-weight:600;">${h(e.monto_neto)}</span>
                      </td>
                      <td class="col-r">
                        <span class="ing-num" style="color:#0284c7;font-weight:600;">${h(e.monto_iva)}</span>
                      </td>
                      <td class="col-r">
                        <span class="ing-amount">+${h(e.monto_bruto)}</span>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
              <tfoot>
                <tr style="background:var(--panel-subtle,#f9fafb);border-top:2px solid var(--panel-border,#e5e7eb);">
                  <td colspan="6" style="padding:14px 16px;font-size:12px;font-weight:800;color:var(--heading-color,#1f2937);text-transform:uppercase;letter-spacing:0.75px;">
                    Totales ${a===0?"Año "+r:$[a-1]+" "+r}
                  </td>
                  <td class="col-r" style="padding:14px 16px;font-size:13px;font-weight:700;color:var(--heading-color,#1f2937);">${h(d)}</td>
                  <td class="col-r" style="padding:14px 16px;font-size:13px;font-weight:700;color:#0284c7;">${h(u)}</td>
                  <td class="col-r" style="padding:14px 16px;">
                    <span style="font-size:15px;font-weight:800;color:var(--status-ok-fg);">+${h(n)}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        `}
      </div>
    `,(b=g.querySelector("#filter-mes"))==null||b.addEventListener("change",e=>{a=Number(e.target.value),x()}),(f=g.querySelector("#filter-anio"))==null||f.addEventListener("change",e=>{r=Number(e.target.value),x()}),(o=g.querySelector("#ing-search"))==null||o.addEventListener("input",e=>{M=e.target.value.toLowerCase(),L()}),(l=g.querySelector("#btn-change-month"))==null||l.addEventListener("click",()=>{a=a>1?a-1:12,a===12&&r--,x()}),(c=g.querySelector("#btn-jump-latest"))==null||c.addEventListener("click",e=>{const t=Number(e.currentTarget.dataset.mes||0);t>0&&(a=t,x())}),(p=g.querySelector("#btn-view-all-year"))==null||p.addEventListener("click",()=>{a=0,x()})}function I(){const n=document.createElement("input");n.type="file",n.accept=".xml",n.multiple=!0,n.onchange=async u=>{let d=0;for(const s of u.target.files)try{const b=await s.text();await fetch("/api/facturas/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:s.name,content:b})}),d++}catch{P(`Error: ${s.name}`,"error")}d>0&&(P(`✅ ${d} archivo${d>1?"s":""} importado${d>1?"s":""}`,"success"),oe(),x(!0))},n.click()}(V=document.getElementById("btn-subir-xml-ing"))==null||V.addEventListener("click",I),x(!0),ee(()=>{window.location.hash===D&&x(!0)})}function T(w){const g=document.createElement("span");return g.textContent=w,g.innerHTML}export{ie as impuestosIngresosView};
