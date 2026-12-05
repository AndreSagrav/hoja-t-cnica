import{e as B,g as I,o as q,a as j,c as H,t as E}from"./index-f9df8a09.js";import{m as X,b as f,M as z,f as K,i as O}from"./tax-data-dbbdf5a1.js";async function Y(){var L;const m=B("/impuestos/ingresos");m.setTitle("Ingresos y Facturación Emitida"),m.setActions(`
    <button class="bf-btn bf-btn-primary" id="btn-subir-xml-ing" style="height:36px;padding:0 18px;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:8px;border:none;font-family:var(--font);background:linear-gradient(135deg,#00b894,#00cec9);color:white;box-shadow:0 3px 12px rgba(0,184,148,0.28);transition:all 0.2s;">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
      Subir XML
    </button>
  `);const b=m.content(),{mes:D,anio:x}=X(),N=window.location.hash;let n=D,d=x,a=[],S=[],T="";A();function V(i){if(!S.length)return null;const p=String(i.xml_clave||"").replace(/\D/g,"");if(p){const t=S.find(l=>{const e=String(l.clave_hacienda||"").replace(/\D/g,"");if(e&&e===p)return!0;const o=String(l.doc_num||"").replace(/\D/g,"");return o.length>=8&&p.includes(o)});if(t)return t}const s=String(i.fecha||"").slice(0,10),r=Number(i.monto_bruto||0),c=String(i.cliente||"").toLowerCase().trim(),g=S.filter(t=>{const l=String(t.fecha||"").slice(0,10),e=t.moneda==="USD"?Number(t.tipo_cambio||520)*1.03:1,o=Number(t.total||0)*e;return l===s&&Math.abs(o-r)<=2.5});if(g.length===1)return g[0];if(g.length>1&&c){const t=g.find(l=>{var o,C;const e=String(((o=l.clientes)==null?void 0:o.empresa)||((C=l.clientes)==null?void 0:C.nombre)||"").toLowerCase();return e&&(e.includes(c)||c.includes(e))});return t||g[0]}return null}async function v(i=!1){try{const p=await I(),[s,r,c,g]=await Promise.all([K(d,n,i),p.from("documentos").select("id, doc_type, doc_num, fecha, total, moneda, tipo_cambio, estado, abonos, clientes(nombre, empresa)").eq("doc_type","FAC").order("created_at",{ascending:!1}),q(),j()]);a=s.ingresosMes||[],S=((r==null?void 0:r.data)||[]).map(t=>{const l=Array.isArray(t.abonos)&&t.abonos.length>0?t.abonos:c[String(t.id)]||[],e=g[String(t.id)]||{},o=H(t,l,e);return{...t,_pagos:o}})}catch{a=[]}A()}function A(){var c,g,t,l;if(window.location.hash!==N)return;const i=a.reduce((e,o)=>e+Number(o.monto_bruto||0),0),p=a.reduce((e,o)=>e+Number(o.monto_iva||0),0),s=a.reduce((e,o)=>e+Number(o.monto_neto||0),0);let r=a;T&&(r=a.filter(e=>[e.descripcion,e.cliente,String(e.monto_bruto),e.xml_clave].filter(Boolean).join(" ").toLowerCase().includes(T))),b.innerHTML=`
      <style>
        .ing-container { padding: 20px 24px; max-width: 1400px; margin: 0 auto; }
        
        /* KPI Cards */
        .ing-kpi-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 18px; }
        .ing-kpi { 
          background: var(--surface, #ffffff); 
          border: 1px solid var(--border, #e5e7eb); 
          border-radius: 12px; 
          padding: 16px 18px; 
          position: relative; 
          overflow: hidden; 
          box-shadow: 0 1px 3px rgba(0,0,0,0.04);
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s; 
        }
        .ing-kpi:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0,0,0,0.06); }
        .ing-kpi::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3.5px; }
        .ing-kpi:nth-child(1)::before { background: linear-gradient(90deg, #10b981, #059669); }
        .ing-kpi:nth-child(2)::before { background: linear-gradient(90deg, #06b6d4, #0284c7); }
        .ing-kpi:nth-child(3)::before { background: linear-gradient(90deg, #6366f1, #4f46e5); }
        .ing-kpi:nth-child(4)::before { background: linear-gradient(90deg, #10b981, #14b8a6); }
        
        .ing-kpi-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.75px; color: var(--text-soft, #6b7280); margin-bottom: 6px; }
        .ing-kpi-value { font-size: 22px; font-weight: 800; color: var(--text, #111827); letter-spacing: -0.5px; line-height: 1.2; font-variant-numeric: tabular-nums; }
        .ing-kpi:nth-child(1) .ing-kpi-value { color: #059669; }
        .ing-kpi:nth-child(4) .ing-kpi-value { color: #047857; }
        .ing-kpi-sub { font-size: 11px; color: var(--text-soft, #6b7280); margin-top: 5px; font-weight: 500; }
        
        /* Toolbar */
        .ing-toolbar { 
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
        .ing-select { 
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
        .ing-select:focus { border-color: #10b981; box-shadow: 0 0 0 3px rgba(16,185,129,0.15); }
        .ing-search-wrap { flex: 1; position: relative; min-width: 220px; }
        .ing-search-icon { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #9ca3af; pointer-events: none; display: flex; align-items: center; }
        .ing-search { 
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
        .ing-search:focus { border-color: #10b981; box-shadow: 0 0 0 3px rgba(16,185,129,0.15); }
        .ing-count { font-size: 12px; color: var(--text-soft, #6b7280); font-weight: 600; white-space: nowrap; padding-right: 4px; }
        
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
          background: #f9fafb; 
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
          background: #eef2ff; 
          color: #4338ca; 
          border: 1px solid #e0e7ff;
        }
        .ing-iva-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 700;
          background: #ecfdf5;
          color: #047857;
          border: 1px solid #d1fae5;
          white-space: nowrap;
        }
        .ing-amount { font-size: 14px; font-weight: 800; color: #047857; letter-spacing: -0.3px; font-variant-numeric: tabular-nums; }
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
        .ing-empty-btn:hover { border-color: #10b981; color: #059669; background: #ecfdf5; }
        
        @media (max-width: 900px) {
          .ing-kpi-row { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .ing-kpi-row { grid-template-columns: 1fr; }
          .ing-container { padding: 12px; }
        }
      </style>

      <div class="ing-container">
        <!-- KPI Cards -->
        <div class="ing-kpi-row">
          <div class="ing-kpi">
            <div class="ing-kpi-label">Ventas Netas</div>
            <div class="ing-kpi-value">${f(s)}</div>
            <div class="ing-kpi-sub">${a.length} factura${a.length!==1?"s":""} emitidas</div>
          </div>
          <div class="ing-kpi">
            <div class="ing-kpi-label">IVA Cobrado</div>
            <div class="ing-kpi-value">${f(p)}</div>
            <div class="ing-kpi-sub">Débito fiscal del mes</div>
          </div>
          <div class="ing-kpi">
            <div class="ing-kpi-label">Promedio / Factura</div>
            <div class="ing-kpi-value">${f(a.length>0?i/a.length:0)}</div>
            <div class="ing-kpi-sub">Facturación promedio del período</div>
          </div>
          <div class="ing-kpi">
            <div class="ing-kpi-label">Total Bruto Facturado</div>
            <div class="ing-kpi-value">${f(i)}</div>
            <div class="ing-kpi-sub">Total ${n===0?"Año "+d:z[n-1]+" "+d}</div>
          </div>
        </div>

        <!-- Toolbar -->
        <div class="ing-toolbar">
          <select id="filter-mes" class="ing-select">
            <option value="0" ${n===0?"selected":""}>Todos los meses</option>
            ${z.map((e,o)=>`<option value="${o+1}" ${o+1===n?"selected":""}>${e}</option>`).join("")}
          </select>
          <select id="filter-anio" class="ing-select">
            ${[x-3,x-2,x-1,x,x+1].map(e=>`<option value="${e}" ${e===d?"selected":""}>${e}</option>`).join("")}
          </select>
          <div class="ing-search-wrap">
            <span class="ing-search-icon">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            </span>
            <input type="text" class="ing-search" id="ing-search" autocomplete="off" spellcheck="false" placeholder="Buscar por cliente, descripción del servicio, monto o clave...">
          </div>
          <span class="ing-count">${r.length} de ${a.length} comprobantes</span>
        </div>

        <!-- Content -->
        ${r.length===0?`
          <div class="ing-empty">
            <div class="ing-empty-icon">📈</div>
            <h3>${a.length===0?n===0?"Sin ingresos registrados en "+d:"Sin ingresos en "+z[n-1]+" "+d:"Sin resultados para la búsqueda"}</h3>
            <p>${a.length===0?"Las facturas electrónicas de venta que emitás aparecerán aquí detalladas automáticamente con su cliente y desglose fiscal.":"Probá buscando con otro nombre de cliente, término de servicio o monto."}</p>
            ${a.length===0?'<button class="ing-empty-btn" id="btn-change-month">← Ver mes anterior</button>':""}
          </div>
        `:`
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
                ${r.map(e=>{const o=e.fecha?new Date(e.fecha).toLocaleDateString("es-CR",{day:"2-digit",month:"short",year:"numeric"}):"—",C=e.cliente||"Cliente General",P=e.descripcion||"Servicios profesionales",h=V(e);let M='<span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:700;background:#f3f4f6;color:#6b7280;border:1px solid #e5e7eb;white-space:nowrap;">XML Fiscal</span>';if(h!=null&&h._pagos){const u=h._pagos;let w="#ecfdf5",y="#047857",k="#a7f3d0",$="✓ Pagada";u.isVencida?(w="#fef2f2",y="#b91c1c",k="#fecaca",$=`⚠ Vencida (${u.diasVencida}d)`):u.estadoReal==="abono_parcial"?(w="#fffbeb",y="#b45309",k="#fde68a",$=`Abono (${u.porcentaje}%)`):!u.isPagada&&!u.isAnulada?(w="#eff6ff",y="#1d4ed8",k="#bfdbfe",$=u.condicionVenta==="credito"?"Crédito":"Por cobrar"):u.isAnulada&&(w="#f3f4f6",y="#6b7280",k="#d1d5db",$="Anulada"),M=`<a href="#/documentos/${h.id}" title="Ver factura ${_(h.doc_num||"")}" style="text-decoration:none;display:inline-block;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:700;background:${w};color:${y};border:1px solid ${k};white-space:nowrap;">${_($)}</a>`}return`
                    <tr>
                      <td style="white-space:nowrap;color:var(--text-soft,#6b7280);font-size:12px;font-weight:600;">${o}</td>
                      <td><span class="ing-tipo-doc">FE</span></td>
                      <td>
                        <div class="ing-client-cell">${_(C)}</div>
                      </td>
                      <td>
                        <div class="ing-desc-cell">${_(P)}</div>
                      </td>
                      <td style="text-align:center;">
                        ${M}
                      </td>
                      <td style="text-align:center;">
                        <span class="ing-iva-badge">${e.tarifa_iva||13}%</span>
                      </td>
                      <td class="col-r">
                        <span class="ing-num" style="color:var(--text,#374151);font-weight:600;">${f(e.monto_neto)}</span>
                      </td>
                      <td class="col-r">
                        <span class="ing-num" style="color:#0284c7;font-weight:600;">${f(e.monto_iva)}</span>
                      </td>
                      <td class="col-r">
                        <span class="ing-amount">+${f(e.monto_bruto)}</span>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
              <tfoot>
                <tr style="background:#f9fafb;border-top:2px solid var(--border,#e5e7eb);">
                  <td colspan="6" style="padding:14px 16px;font-size:12px;font-weight:800;color:var(--text,#1f2937);text-transform:uppercase;letter-spacing:0.75px;">
                    Totales ${n===0?"Año "+d:z[n-1]+" "+d}
                  </td>
                  <td class="col-r" style="padding:14px 16px;font-size:13px;font-weight:700;color:var(--text,#1f2937);">${f(s)}</td>
                  <td class="col-r" style="padding:14px 16px;font-size:13px;font-weight:700;color:#0284c7;">${f(p)}</td>
                  <td class="col-r" style="padding:14px 16px;">
                    <span style="font-size:16px;font-weight:800;color:#047857;">+${f(i)}</span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        `}
      </div>
    `,(c=b.querySelector("#filter-mes"))==null||c.addEventListener("change",e=>{n=Number(e.target.value),v()}),(g=b.querySelector("#filter-anio"))==null||g.addEventListener("change",e=>{d=Number(e.target.value),v()}),(t=b.querySelector("#ing-search"))==null||t.addEventListener("input",e=>{T=e.target.value.toLowerCase(),A()}),(l=b.querySelector("#btn-change-month"))==null||l.addEventListener("click",()=>{n=n>1?n-1:12,n===12&&d--,v()})}function F(){const i=document.createElement("input");i.type="file",i.accept=".xml",i.multiple=!0,i.onchange=async p=>{let s=0;for(const r of p.target.files)try{const c=await r.text();await fetch("/api/facturas/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:r.name,content:c})}),s++}catch{E(`Error: ${r.name}`,"error")}s>0&&(E(`✅ ${s} archivo${s>1?"s":""} importado${s>1?"s":""}`,"success"),O(),v(!0))},i.click()}(L=document.getElementById("btn-subir-xml-ing"))==null||L.addEventListener("click",F),v(!0)}function _(m){const b=document.createElement("span");return b.textContent=m,b.innerHTML}export{Y as impuestosIngresosView};
