import{e as be,i as ue,a as ge,g as M,f as j,t as u,h as ae,j as me,k as he,D as ve}from"./index-81f33fa8.js";import{r as xe,d as ke,t as ye,q as N,s as K,v as we,f as te,b as B,h as Ee,i as V}from"./tax-data-a6ea1c30.js";function U(){const o=me(),a=he()?(o==null?void 0:o.cedulaJuridica)||"":(o==null?void 0:o.cedulaJuridica)||ve.cedulaJuridica||"";return String(a).replace(/\D/g,"").replace(/^0+/,"")}let C=[],E=null,Y="todos",_="",g=1;const P=15;let T=null,oe="desc",x=new Set;function Le(){_="",Y="todos",g=1,oe="desc",x.clear();const o=be("/impuestos/correo");o.setTitle("Bandeja de Facturas"),o.setActions("");const a=o.content(),r=ue(),t=ge("fiscalModule");if(!r||!t){xe(a,{isCR:r,isPro:t});return}a.innerHTML=`
    <style>
      /* ── Bandeja de Facturas ── */
      .bf-container { max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }
      
      /* Header */
      .bf-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
      .bf-title { font-size: 18px; font-weight: 800; color: var(--text); margin: 0; letter-spacing: -0.5px; }
      .bf-subtitle { color: var(--text-soft); margin: 2px 0 0; font-size: 11px; letter-spacing: 0.1px; }
      .bf-actions { display: flex; gap: 8px; align-items: center; }
      .bf-btn { height: 32px; padding: 0 14px; border-radius: var(--r-md); font-size: 11px; font-weight: 600; cursor: pointer; transition: all 0.25s var(--ease-spring); display: flex; align-items: center; gap: 6px; border: none; font-family: var(--font); position: relative; overflow: hidden; }
      .bf-btn::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent); transition: left 0.5s ease; }
      .bf-btn:hover::before { left: 100%; }
      .bf-btn-primary { background: var(--grad-accent); color: white; box-shadow: 0 2px 10px rgba(0,194,168,0.25); }
      .bf-btn-primary:hover { box-shadow: 0 6px 20px rgba(0,194,168,0.35); transform: translateY(-2px); }
      .bf-btn-ghost { background: var(--surface); color: var(--text-mid); border: 1px solid var(--border); }
      .bf-btn-ghost:hover { background: var(--bg-subtle); border-color: var(--accent); color: var(--accent); transform: translateY(-1px); box-shadow: var(--shadow-sm); }
      
      /* KPI Strip */
      .bf-kpi-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 12px; }
      .bf-kpi { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-lg); padding: 12px 14px; position: relative; overflow: hidden; transition: all 0.3s var(--ease-spring); animation: bfKpiEnter 0.5s var(--ease-out) backwards; }
      .bf-kpi:nth-child(1) { animation-delay: 0.05s; }
      .bf-kpi:nth-child(2) { animation-delay: 0.1s; }
      .bf-kpi:nth-child(3) { animation-delay: 0.15s; }
      .bf-kpi:nth-child(4) { animation-delay: 0.2s; }
      @keyframes bfKpiEnter { from { opacity: 0; transform: translateY(12px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
      .bf-kpi:hover { box-shadow: var(--shadow-md); transform: translateY(-3px); }
      .bf-kpi::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; border-radius: var(--r-lg) var(--r-lg) 0 0; transition: height 0.3s ease; }
      .bf-kpi:hover::before { height: 4px; }
      .bf-kpi.kpi-total::before { background: var(--grad-navy); }
      .bf-kpi.kpi-ingreso::before { background: linear-gradient(90deg, #1b5e20, #66bb6a); }
      .bf-kpi.kpi-gasto::before { background: linear-gradient(90deg, #c0392b, #ef5350); }
      .bf-kpi.kpi-iva::before { background: var(--grad-accent); }
      .bf-kpi-label { font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: var(--text-soft); margin-bottom: 5px; }
      .bf-kpi-value { font-size: 18px; font-weight: 800; color: var(--text); letter-spacing: -0.5px; line-height: 1; font-variant-numeric: tabular-nums; }
      .bf-kpi-count { font-size: 9px; color: var(--text-soft); margin-top: 4px; }
      
      /* Status + Search Bar */
      .bf-toolbar { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
      .bf-status-pill { display: flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: var(--r-full); font-size: 10px; font-weight: 600; background: var(--surface); border: 1px solid var(--border); white-space: nowrap; transition: all 0.2s ease; }
      .bf-status-pill:hover { box-shadow: var(--shadow-sm); }
      .bf-pulse { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; position: relative; }
      .bf-pulse.online { background: #43a047; }
      .bf-pulse.online::after { content: ''; position: absolute; inset: -3px; border-radius: 50%; background: rgba(67,160,71,0.3); animation: bf-pulse-ring 2s ease-out infinite; }
      .bf-pulse.offline { background: #c0392b; }
      @keyframes bf-pulse-ring { 0% { transform: scale(0.8); opacity: 1; } 100% { transform: scale(2.2); opacity: 0; } }
      
      .bf-search-wrap { flex: 1; position: relative; }
      .bf-search { width: 100%; height: 30px; padding: 0 12px 0 32px; border-radius: var(--r-md); border: 1.5px solid var(--border); background: var(--surface); font-size: 11px; font-family: var(--font); color: var(--text); transition: all 0.25s ease; outline: none; }
      .bf-search:focus { border-color: var(--accent); box-shadow: var(--focus); background: var(--surface); }
      .bf-search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); font-size: 12px; color: var(--text-soft); pointer-events: none; }
      
      .bf-filter-group { display: flex; background: var(--surface-3); border-radius: var(--r-md); padding: 2px; gap: 2px; }
      .bf-filter-btn { padding: 5px 12px; font-size: 10px; font-weight: 600; background: transparent; color: var(--text-mid); cursor: pointer; border: none; font-family: var(--font); transition: all 0.25s var(--ease-spring); border-radius: var(--r-sm); }
      .bf-filter-btn.active { background: var(--surface); color: var(--heading-color); box-shadow: var(--shadow-sm); font-weight: 700; }
      .bf-filter-btn:hover:not(.active) { color: var(--text); background: var(--surface-2); }
      
      .bf-sort-btn { display: flex; align-items: center; gap: 5px; padding: 5px 10px; font-size: 10px; font-weight: 600; background: var(--surface); color: var(--text-mid); cursor: pointer; border: 1px solid var(--border); font-family: var(--font); border-radius: var(--r-md); transition: all 0.2s ease; white-space: nowrap; }
      .bf-sort-btn:hover { border-color: var(--accent); color: var(--accent); }
      
      /* Drop zone — compact collapsible */
      .bf-drop-toggle { display: flex; align-items: center; gap: 6px; padding: 8px 0; font-size: 12px; color: var(--text-soft); cursor: pointer; transition: color 0.2s ease; margin-bottom: 8px; font-weight: 500; }
      .bf-drop-toggle:hover { color: var(--accent); }
      .bf-drop-toggle svg { transition: transform 0.25s var(--ease-spring); }
      .bf-drop-toggle.open svg { transform: rotate(90deg); }
      .bf-drop-zone { display: none; border: 2px dashed var(--border); border-radius: var(--r-lg); padding: 20px 16px; text-align: center; margin-bottom: 12px; transition: all 0.3s var(--ease-spring); cursor: pointer; background: linear-gradient(135deg, var(--surface-2), var(--surface)); }
      .bf-drop-zone.visible { display: block; animation: bfDropEnter 0.3s var(--ease-spring); }
      @keyframes bfDropEnter { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
      .bf-drop-zone.dragover { border-color: var(--accent); background: rgba(0,194,168,0.06); transform: scale(1.01); box-shadow: 0 0 24px rgba(0,194,168,0.1); }
      .bf-drop-zone p { margin: 0; font-size: 12px; color: var(--text-soft); }
      .bf-drop-zone .drop-icon { font-size: 24px; margin-bottom: 6px; filter: saturate(0.8); }
      
      /* Table */
      .bf-table { width: 100%; border-collapse: separate; border-spacing: 0; }
      .bf-table-wrap { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-lg); overflow-x: auto; box-shadow: var(--shadow-xs); }
      .bf-table thead th { padding: 8px 12px; font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: var(--text-soft); background: linear-gradient(180deg, var(--surface-2), var(--surface-3)); text-align: left; border-bottom: 2px solid var(--border); white-space: nowrap; }
      .bf-table thead th:last-child { text-align: right; }
      .bf-table tbody tr { transition: all 0.2s ease; }
      .bf-table tbody tr:hover { background: rgba(0,194,168,0.04); }
      .bf-table tbody tr:nth-child(even) { background: var(--surface-2); }
      .bf-table tbody tr:nth-child(even):hover { background: rgba(0,194,168,0.06); }
      .bf-table tbody tr:not(:last-child) td { border-bottom: 1px solid var(--border-light); }
      .bf-table td { padding: 8px 12px; font-size: 12px; color: var(--text); vertical-align: middle; }
      .bf-table td:last-child { text-align: right; }
      
      .bf-badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: var(--r-full); font-size: 10px; font-weight: 700; position: relative; overflow: hidden; }
      .bf-badge::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 1px 0 rgba(255,255,255,0.3); pointer-events: none; }
      .bf-badge.ingreso { background: var(--status-ok-bg); color: var(--status-ok-fg); }
      .bf-badge.gasto { background: var(--status-err-bg); color: var(--status-err-fg); }
      .bf-badge.desconocido { background: var(--surface-3); color: var(--text-soft); }
      
      .bf-tipo-doc { display: inline-block; padding: 2px 8px; border-radius: var(--r-sm); font-size: 9px; font-weight: 700; letter-spacing: 0.5px; background: var(--status-info-bg); color: var(--status-info-fg); }
      
      .bf-emisor { font-weight: 600; color: var(--text); display: block; max-width: 280px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .bf-file-name { font-size: 10px; color: var(--text-soft); display: block; max-width: 280px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 3px; }
      
      .bf-amount { font-size: 13px; font-weight: 800; color: var(--text); letter-spacing: -0.3px; font-variant-numeric: tabular-nums; }
      .bf-amount.ingreso { color: var(--status-ok-fg); }
      .bf-amount.gasto { color: var(--status-err-fg); }
      .bf-iva-small { font-size: 10px; color: var(--text-soft); display: block; margin-top: 2px; font-variant-numeric: tabular-nums; }
      
      /* Bulk action bar */
      .bf-bulk-bar { display: none; align-items: center; gap: 8px; padding: 8px 14px; margin-bottom: 10px; background: linear-gradient(135deg, rgba(0,194,168,0.08), rgba(0,194,168,0.03)); border: 1px solid rgba(0,194,168,0.2); border-radius: var(--r-md); animation: bfBulkEnter 0.25s var(--ease-spring); }
      .bf-bulk-bar.show { display: flex; }
      @keyframes bfBulkEnter { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
      .bf-bulk-count { font-size: 12px; font-weight: 700; color: var(--accent-dark); white-space: nowrap; }
      .bf-bulk-actions { display: flex; gap: 6px; margin-left: auto; }
      .bf-bulk-btn { height: 28px; padding: 0 10px; border-radius: var(--r-sm); font-size: 10px; font-weight: 600; cursor: pointer; border: 1px solid var(--border); background: var(--surface); color: var(--text-mid); transition: all 0.2s ease; display: flex; align-items: center; gap: 4px; font-family: var(--font); }
      .bf-bulk-btn:hover { transform: translateY(-1px); box-shadow: var(--shadow-sm); }
      .bf-bulk-btn.danger { color: #c0392b; border-color: rgba(192,57,43,0.3); }
      .bf-bulk-btn.danger:hover { background: rgba(192,57,43,0.08); border-color: #c0392b; }
      .bf-bulk-btn.success { color: #1b5e20; border-color: rgba(27,94,32,0.3); }
      .bf-bulk-btn.success:hover { background: rgba(27,94,32,0.08); border-color: #1b5e20; }
      .bf-bulk-btn.cancel:hover { background: var(--bg-subtle); }
      
      /* Checkbox styles */
      .bf-checkbox { width: 16px; height: 16px; cursor: pointer; accent-color: var(--accent); flex-shrink: 0; }
      .bf-table tbody tr.selected { background: rgba(0,194,168,0.08) !important; }
      .bf-table thead th.bf-check-col { width: 32px; text-align: center; }
      .bf-table td.bf-check-col { text-align: center; }
      
      /* Empty state */
      .bf-empty { text-align: center; padding: 40px 20px; }
      .bf-empty-icon { width: 48px; height: 48px; border-radius: var(--r-lg); background: linear-gradient(135deg, var(--bg-subtle), var(--surface-3)); display: flex; align-items: center; justify-content: center; font-size: 22px; margin: 0 auto 10px; }
      .bf-empty h3 { font-size: 14px; font-weight: 700; color: var(--text); margin: 0 0 4px; }
      .bf-empty p { font-size: 11px; color: var(--text-soft); margin: 0; line-height: 1.5; }
      
      /* Config Modal */
      .bf-modal-overlay { display: none; position: fixed; inset: 0; z-index: var(--z-modal); background: rgba(4,23,63,0.5); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); align-items: center; justify-content: center; animation: bf-fade-in 0.2s ease; }
      .bf-modal-overlay.show { display: flex; }
      @keyframes bf-fade-in { from { opacity: 0; } to { opacity: 1; } }
      .bf-modal { background: var(--surface); border-radius: var(--r-xl); padding: 20px; max-width: 520px; width: 92%; box-shadow: 0 24px 64px rgba(4,23,63,0.25), 0 8px 24px rgba(4,23,63,0.1); animation: bf-slide-up 0.35s var(--ease-spring); }
      @keyframes bf-slide-up { from { transform: translateY(24px) scale(0.97); opacity: 0; } to { transform: translateY(0) scale(1); opacity: 1; } }
      .bf-modal h2 { font-size: 17px; font-weight: 800; color: var(--text); margin: 0 0 4px; }
      .bf-modal .bf-modal-sub { font-size: 12px; color: var(--text-soft); margin: 0 0 20px; }
      .bf-modal-step { background: linear-gradient(135deg, var(--bg-subtle), var(--surface)); border: 1px solid var(--border-light); border-radius: var(--r-md); padding: 10px 14px; margin-bottom: 8px; transition: all 0.2s ease; }
      .bf-modal-step:hover { border-color: var(--accent); box-shadow: var(--shadow-xs); }
      .bf-modal-step h4 { font-size: 11px; font-weight: 700; color: var(--accent-dark); margin: 0 0 6px; text-transform: uppercase; letter-spacing: 0.5px; }
      .bf-modal-step p { font-size: 12px; color: var(--text-mid); margin: 0; line-height: 1.5; }
      .bf-modal-step code { background: rgba(0,194,168,0.1); color: var(--accent-dark); padding: 2px 6px; border-radius: var(--r-xs); font-size: 10px; font-weight: 600; }
      .bf-input { width: 100%; height: 34px; padding: 0 12px; border-radius: var(--r-md); border: 1.5px solid var(--border); background: var(--surface); color: var(--text); font-family: var(--font); font-size: 12px; transition: all 0.25s ease; outline: none; box-sizing: border-box; }
      .bf-input:focus { border-color: var(--accent); box-shadow: var(--focus); background: var(--surface); }
      .bf-modal-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }
      
      /* Responsive */
      @media (max-width: 900px) {
        .bf-kpi-strip { grid-template-columns: repeat(2, 1fr); }
        .bf-toolbar { flex-wrap: wrap; }
      }
      @media (max-width: 600px) {
        .bf-kpi-strip { grid-template-columns: 1fr; }
        .bf-container { padding: 12px; }
      }
      
      /* Pagination */
      .bf-pagination { display: flex; align-items: center; gap: 6px; margin-top: 10px; padding: 0 4px; flex-wrap: wrap; }
      .bf-page-btn { min-width: 28px; height: 28px; padding: 0 6px; border-radius: var(--r-sm); border: 1px solid var(--border); background: var(--surface); color: var(--text-mid); font-size: 11px; font-weight: 600; cursor: pointer; transition: all 0.2s ease; font-family: var(--font); display: flex; align-items: center; justify-content: center; }
      .bf-page-btn:hover:not(:disabled):not(.active) { border-color: var(--accent); color: var(--accent); background: rgba(0,194,168,0.04); }
      .bf-page-btn.active { background: var(--navy); color: #fff; border-color: var(--navy); }
      .bf-page-btn:disabled { opacity: 0.35; cursor: not-allowed; }
      .bf-page-ellipsis { color: var(--text-soft); font-size: 12px; padding: 0 4px; }
      .bf-page-info { font-size: 11px; color: var(--text-soft); margin-left: auto; white-space: nowrap; }
    </style>
    
    <div class="bf-container">
      ${ke("correo")}
      <!-- Barra Ejecutiva Única (sin filtros redundantes) -->
      <div class="bf-toolbar" style="padding:10px 14px;background:var(--surface);border:1px solid var(--border);border-radius:14px;box-shadow:var(--shadow-xs);">
        <div class="bf-status-pill">
          <div class="bf-pulse" id="sync-dot"></div>
          <span id="sync-text">Conectando...</span>
        </div>
        <div class="bf-search-wrap">
          <span class="bf-search-icon">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          </span>
          <input type="search" class="bf-search" id="search-input" name="facturas-q-noautofill" autocomplete="off" spellcheck="false" placeholder="Buscar por proveedor, cliente o monto...">
        </div>
        <div class="bf-actions">
          <button type="button" id="btn-upload-xml" class="bf-btn bf-btn-ghost" title="Importar XML, .eml o .msg">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Subir XML
          </button>
          <button type="button" id="btn-sync" class="bf-btn bf-btn-primary">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>
            Sincronizar
          </button>
          <button type="button" id="btn-config" class="bf-btn bf-btn-ghost" title="Configurar correo puente">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
          </button>
        </div>
        <input type="file" id="file-input" multiple accept=".xml,.eml,.msg" style="display:none;" />
      </div>

      <!-- KPI Strip -->
      <div class="bf-kpi-strip" id="kpi-strip">
        <div class="bf-kpi kpi-total">
          <div class="bf-kpi-label">Total Facturas</div>
          <div class="bf-kpi-value" id="kpi-total-val">—</div>
          <div class="bf-kpi-count" id="kpi-total-count">cargando...</div>
        </div>
        <div class="bf-kpi kpi-ingreso">
          <div class="bf-kpi-label">Ingresos</div>
          <div class="bf-kpi-value" id="kpi-ingreso-val">—</div>
          <div class="bf-kpi-count" id="kpi-ingreso-count"></div>
        </div>
        <div class="bf-kpi kpi-gasto">
          <div class="bf-kpi-label">Gastos</div>
          <div class="bf-kpi-value" id="kpi-gasto-val">—</div>
          <div class="bf-kpi-count" id="kpi-gasto-count"></div>
        </div>
        <div class="bf-kpi kpi-iva">
          <div class="bf-kpi-label">IVA Neto</div>
          <div class="bf-kpi-value" id="kpi-iva-val">—</div>
          <div class="bf-kpi-count" id="kpi-iva-count">débito − crédito</div>
        </div>
      </div>
      
      <!-- Table -->
      <div id="facturas-list"></div>
      
      <!-- Config Modal -->
      <div class="bf-modal-overlay" id="config-modal">
        <div class="bf-modal">
          <h2>⚙️ Puente Gmail</h2>
          <p class="bf-modal-sub">Conectá tu correo para importar facturas automáticamente.</p>
          
          <div class="bf-modal-step">
            <h4>Paso 1 — Gmail Puente</h4>
            <p>Creá una cuenta de Gmail gratuita solo para esto (ej. <code>facturas.innovio@gmail.com</code>).</p>
          </div>
          <div class="bf-modal-step">
            <h4>Paso 2 — Reenvío</h4>
            <p>En <code>factura.e@outlook.com</code> → Configuración → Reenvío, activá el reenvío hacia tu Gmail.</p>
          </div>
          <div class="bf-modal-step">
            <h4>Paso 3 — Contraseña App</h4>
            <p>En Google → Seguridad → Verificación en 2 pasos → <strong>Contraseñas de aplicación</strong>. Generá una y pegala abajo:</p>
          </div>
          
          <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
            <input type="email" id="gmail-user" class="bf-input" placeholder="tu-correo@gmail.com">
            <input type="password" id="gmail-pass" class="bf-input" placeholder="Contraseña de aplicación (16 caracteres)">
          </div>
          
          <div class="bf-modal-actions">
            <button id="btn-close-config" class="bf-btn bf-btn-ghost">Cancelar</button>
            <button id="btn-save-creds" class="bf-btn bf-btn-primary">Conectar</button>
          </div>
        </div>
      </div>
    </div>
  `;const p=localStorage.getItem(M("gmail_imap_user")),s=localStorage.getItem(M("gmail_imap_pass"));p&&(document.getElementById("gmail-user").value=p),s&&(document.getElementById("gmail-pass").value=s),Ie(),A(!1),re(),$e(),ye(()=>{window.location.hash.startsWith("#/impuestos/correo")&&A(!0)},12e4);const n=()=>{window.location.hash.startsWith("#/impuestos/correo")||(Ce(),window.removeEventListener("hashchange",n))};window.addEventListener("hashchange",n),setTimeout(()=>{const b=document.getElementById("search-input");b&&b.value&&b.value!==_&&(b.value="",_="",$())},200)}async function $e(){try{const o=j();if(!o.url||!o.anonKey){L(!1);return}L(!0)}catch{}}function Ce(){E&&(E.close(),E=null),T&&(clearTimeout(T),T=null)}function Ie(){var a,r;document.getElementById("btn-sync").addEventListener("click",async()=>{const t=document.getElementById("btn-sync"),p=t.innerHTML;t.disabled=!0,t.innerHTML="⏳ Sincronizando...";try{if(location.hostname==="localhost"||location.hostname==="127.0.0.1"){const s=await fetch("/api/facturas/sync",{method:"POST"});if(s.ok){const n=await s.json().catch(()=>({}));n.ok===!1&&u("⚠️ "+(n.error||"No se pudo sincronizar"),"warning")}await new Promise(n=>setTimeout(n,3e3))}else try{const s=j();if(!s.url||!s.anonKey)throw new Error("Base de datos no configurada");const n=await ae(),b=await fetch(`${s.url}/functions/v1/sync-email`,{method:"POST",headers:{Authorization:`Bearer ${n||s.anonKey}`,apikey:s.anonKey,"Content-Type":"application/json"}});if(b.ok){const i=await b.json();i.ok===!1?u("⚠️ "+(i.error||"No se pudo sincronizar"),"warning"):u("✅ "+(i.message||"Sincronización completada"),"success")}else u("⚠️ Error en sincronización ("+b.status+")","warning")}catch{u("❌ No se pudo conectar con la base de datos","error")}}catch{u("❌ Error de conexión","error")}V(),await A(!0),t.disabled=!1,t.innerHTML=p}),document.getElementById("btn-config").addEventListener("click",()=>{document.getElementById("config-modal").classList.add("show")}),document.getElementById("btn-close-config").addEventListener("click",()=>{document.getElementById("config-modal").classList.remove("show")}),document.getElementById("config-modal").addEventListener("click",t=>{t.target===t.currentTarget&&t.currentTarget.classList.remove("show")}),document.getElementById("btn-save-creds").addEventListener("click",async()=>{const t=document.getElementById("gmail-user").value.trim(),p=document.getElementById("gmail-pass").value.trim();if(!t||!p)return u("Completá ambos campos","warning");const s=document.getElementById("btn-save-creds");s.textContent="Conectando...",s.disabled=!0;try{localStorage.setItem(M("gmail_imap_user"),t),localStorage.setItem(M("gmail_imap_pass"),p);const n=j();if(!n.url||!n.anonKey)throw new Error("Supabase no configurado");const b=n.schema&&n.schema!=="public"?{"Content-Profile":n.schema,"Accept-Profile":n.schema}:{},i=await fetch(`${n.url}/rest/v1/config`,{method:"POST",headers:{apikey:n.anonKey,"Content-Type":"application/json",Prefer:"resolution=merge-duplicates",...b},body:JSON.stringify({key:"gmail_imap",value:{user:t,pass:p},updated_at:new Date().toISOString()})});if(!n.isCustom&&(location.hostname==="localhost"||location.hostname==="127.0.0.1"))try{await fetch("/api/facturas/creds",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user:t,pass:p})})}catch{}if(!i.ok)throw new Error("Error al guardar en la base de datos");u("✅ Credenciales guardadas.","success"),setTimeout(()=>document.getElementById("config-modal").classList.remove("show"),800),(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&setTimeout(()=>document.getElementById("btn-sync").click(),1e3)}catch{u("❌ Error al guardar","error")}finally{s.textContent="Conectar",s.disabled=!1}});const o=document.getElementById("file-input");(a=document.getElementById("btn-upload-xml"))==null||a.addEventListener("click",()=>o==null?void 0:o.click()),o==null||o.addEventListener("change",t=>Se(t.target.files)),(r=document.getElementById("search-input"))==null||r.addEventListener("input",t=>{_=t.target.value.toLowerCase(),g=1,$()})}async function Se(o){var a,r;for(const t of o){const p=t.name.toLowerCase().endsWith(".xml"),s=t.name.toLowerCase().endsWith(".eml"),n=t.name.toLowerCase().endsWith(".msg");if(!p&&!s&&!n){u(`${t.name} — formato no soportado`,"warning");continue}if(t.size===0){u(`❌ Error: ${t.name} está vacío. Si arrastró directo de Outlook, por favor guarde los correos en una carpeta primero y arrástrelos desde ahí.`,"error",6e3);continue}if(!(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&p){try{const d=await t.text(),c=N(d);if(!(c!=null&&c.success))throw new Error("XML no reconocido");const y=U(),l=K(c,y);if(l==="desconocido"){u(`${t.name} es una confirmación de Hacienda (omitido)`,"info");continue}const m=Number(c.totalComprobante||0),v=Number(c.totalImpuesto||0),w=c.fecha instanceof Date&&!isNaN(c.fecha.getTime())?`${c.fecha.getFullYear()}-${String(c.fecha.getMonth()+1).padStart(2,"0")}-${String(c.fecha.getDate()).padStart(2,"0")}`:new Date().toISOString().slice(0,10);await we({id:c.clave||t.name,xml_clave:c.clave||"",fecha:w,monto_bruto:m,monto_iva:v,monto_neto:Math.max(0,Math.round((m-v)*100)/100),tarifa_iva:c.tarifaIVA||0,desgloseIVA:c.desgloseIVA||null,proveedor:l==="gasto"&&((a=c.emisor)==null?void 0:a.nombre)||"",cliente:l==="ingreso"&&((r=c.receptor)==null?void 0:r.nombre)||"",descripcion:c.descripcion||t.name,deducible:!0},l,d),u(`${t.name} guardado en la nube`,"success")}catch(d){u(`Error: ${t.name} - ${d.message}`,"error")}continue}const i=await new Promise((d,c)=>{const y=new FileReader;y.onload=()=>d(y.result.split(",")[1]),y.onerror=c,y.readAsDataURL(t)});try{const d=await fetch("/api/facturas/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:t.name,content:i,encoding:"base64"})});if(!d.ok){const c=await d.json();throw new Error(c.error||"Error al subir")}u(`✅ ${t.name} procesado`,"success")}catch(d){u(`❌ Error: ${t.name} - ${d.message}`,"error")}}V(),A(!0)}async function A(o=!1){var a,r,t,p,s,n,b;try{const i=location.hostname==="localhost"||location.hostname==="127.0.0.1";let d=[];if(i){const l=await fetch("/api/facturas",{cache:"no-store"});if(l.ok){const m=await l.json(),v=U(),w=new Set;for(const h of m.files)try{const e=N(h.xml),f=K(e,v);if(f==="desconocido"||e.clave&&w.has(e.clave))continue;e.clave&&w.add(e.clave),d.push({id:e.clave||h.name,descripcion:`${((a=e.emisor)==null?void 0:a.nombre)||""} - ${((t=(r=e.fecha)==null?void 0:r.toLocaleDateString)==null?void 0:t.call(r))||""}`,fecha:((s=(p=e.fecha)==null?void 0:p.toISOString)==null?void 0:s.call(p))||new Date().toISOString(),monto_bruto:e.totalComprobante||0,monto_iva:e.totalImpuesto||0,tarifa_iva:e.tarifaIVA||0,proveedor:((n=e.emisor)==null?void 0:n.nombre)||"",cliente:((b=e.receptor)==null?void 0:b.nombre)||"",xml_clave:e.clave||h.name,raw_xml:h.xml,tipo:f})}catch{}}try{const m=await te(0,0,o),v=[...m.allIngresos||[],...m.allGastos||[]],w=new Set(d.map(h=>h.xml_clave||h.id));for(const h of v){const e=h.xml_clave||h.id;e&&!w.has(e)&&d.push(h)}}catch{}}else{const l=await te(0,0,o);d=[...l.allIngresos||[],...l.allGastos||[]]}const c=[],y=new Set;d.forEach(l=>{const m=l.xml_clave||l.id;if(m&&y.has(m))return;m&&y.add(m);let v=null;if(l.raw_xml)try{v=N(l.raw_xml)}catch{}v||(v={success:!0,clave:l.xml_clave||l.id,fecha:l.fecha?new Date(l.fecha):new Date,totalComprobante:l.monto_bruto||0,totalImpuesto:l.monto_iva||0,tarifaIVA:l.tarifa_iva||0,emisor:{nombre:l.proveedor||""},receptor:{nombre:l.cliente||""},descripcion:l.descripcion||"",tipoDocumento:"Factura electrónica"});const w=l.tipo||(l.proveedor?"gasto":"ingreso");c.push({name:l.descripcion||l.id,xml:l.raw_xml||"",parsed:v,tipo:w,record:l})}),C=c,$(),ne(),L(!0)}catch(i){console.warn("Error loading facturas:",i),L(!1)}}function re(){if(location.hostname!=="localhost"&&location.hostname!=="127.0.0.1"){L(!0);return}E&&E.close(),T&&(clearTimeout(T),T=null),E=new EventSource("/api/facturas/watch"),E.onmessage=o=>{try{const a=JSON.parse(o.data);if(a.event==="connected")L(!0);else if(a.event==="new_file"){u(`📄 ${a.filename}`,"success");const r=N(a.xml),t=U(),p=K(r,t);if(p==="desconocido"||r.clave&&C.some(s=>s.parsed.clave===r.clave))return;C.unshift({name:a.filename,xml:a.xml,parsed:r,tipo:p}),$(),ne(),L(!0)}}catch{}},E.onerror=o=>{L(!1),E&&E.close(),E=null,T=setTimeout(()=>{console.log("[SSE] Reconectando..."),re()},5e3)}}function L(o){const a=document.getElementById("sync-dot"),r=document.getElementById("sync-text");a&&(o?(a.className="bf-pulse online",r.textContent=`Sincronizado · ${C.length} factura${C.length!==1?"s":""}`):(a.className="bf-pulse offline",r.textContent="Sin conexión"))}function ne(){const o=C.filter(i=>i.tipo==="ingreso"),a=C.filter(i=>i.tipo==="gasto"),r=o.reduce((i,d)=>i+(d.parsed.totalComprobante||0),0),t=a.reduce((i,d)=>i+(d.parsed.totalComprobante||0),0),p=o.reduce((i,d)=>i+(d.parsed.totalImpuesto||0),0),s=a.reduce((i,d)=>i+(d.parsed.totalImpuesto||0),0),n=i=>document.getElementById(i),b=(i,d)=>{const c=n(i);c&&(c.textContent=d)};b("kpi-total-val",B(r+t)),b("kpi-total-count",`${C.length} documentos`),b("kpi-ingreso-val",B(r)),b("kpi-ingreso-count",`${o.length} factura${o.length!==1?"s":""}`),b("kpi-gasto-val",B(t)),b("kpi-gasto-count",`${a.length} factura${a.length!==1?"s":""}`),b("kpi-iva-val",B(p-s)),b("kpi-iva-count",`${B(p)} − ${B(s)}`)}function $(){const o=document.getElementById("facturas-list");if(!o)return;const a=document.getElementById("search-input");a&&(a.value.includes("@")&&(a.value=""),_=a.value.toLowerCase());let r=C;if(Y!=="todos"&&(r=r.filter(e=>e.tipo===Y)),_&&(r=r.filter(e=>{var I,S,z,D;const f=e.parsed;return[(I=f.emisor)==null?void 0:I.nombre,(S=f.emisor)==null?void 0:S.cedula,(z=f.receptor)==null?void 0:z.nombre,(D=f.receptor)==null?void 0:D.cedula,e.name,f.descripcion,String(f.totalComprobante)].filter(Boolean).join(" ").toLowerCase().includes(_)})),r.sort((e,f)=>{var S,z;const k=(S=e.parsed)!=null&&S.fecha?new Date(e.parsed.fecha):new Date(0),I=(z=f.parsed)!=null&&z.fecha?new Date(f.parsed.fecha):new Date(0);return oe==="desc"?I-k:k-I}),r.length===0){const e=C.length===0?{icon:"📭",title:"Sin facturas aún",sub:"Las facturas llegarán automáticamente desde tu correo."}:{icon:"🔍",title:"Sin resultados",sub:"Intentá con otro filtro o término de búsqueda."};o.innerHTML=`
      <div class="bf-empty">
        <div class="bf-empty-icon">${e.icon}</div>
        <h3>${e.title}</h3>
        <p>${e.sub}</p>
      </div>
    `;return}const t=Math.ceil(r.length/P);g>t&&(g=1);const p=(g-1)*P,s=r.slice(p,p+P);let n=[];if(t<=7)n=Array.from({length:t},(e,f)=>f+1);else{n=[1],g>3&&n.push("...");const e=Math.max(2,g-1),f=Math.min(t-1,g+1);for(let k=e;k<=f;k++)n.push(k);g<t-2&&n.push("..."),n.push(t)}const b=t>1?`
    <div class="bf-pagination">
      <button class="bf-page-btn" id="bf-page-prev" ${g===1?"disabled":""}>‹</button>
      ${n.map(e=>e==="..."?'<span class="bf-page-ellipsis">…</span>':`<button class="bf-page-btn ${e===g?"active":""}" data-page="${e}">${e}</button>`).join("")}
      <button class="bf-page-btn" id="bf-page-next" ${g===t?"disabled":""}>›</button>
      <span class="bf-page-info">${p+1}–${Math.min(p+P,r.length)} de ${r.length}</span>
    </div>
  `:"",i=s.map(e=>{var f;return((f=e.parsed)==null?void 0:f.clave)||e.name}),d=i.length>0&&i.every(e=>x.has(e));o.innerHTML=`
    <div class="bf-bulk-bar ${x.size>0?"show":""}" id="bf-bulk-bar">
      <span class="bf-bulk-count">${x.size} seleccionado${x.size!==1?"s":""}</span>
      <div class="bf-bulk-actions">
        <button class="bf-bulk-btn success" id="bf-bulk-ingreso">↗ Marcar Ingreso</button>
        <button class="bf-bulk-btn danger" id="bf-bulk-gasto">↙ Marcar Gasto</button>
        <button class="bf-bulk-btn danger" id="bf-bulk-delete">🗑 Eliminar</button>
        <button class="bf-bulk-btn cancel" id="bf-bulk-cancel">✕ Cancelar</button>
      </div>
    </div>
    <div class="bf-table-wrap">
      <table class="bf-table">
        <thead>
          <tr>
            <th class="bf-check-col"><input type="checkbox" class="bf-checkbox" id="bf-select-all" ${d?"checked":""} /></th>
            <th>Tipo</th>
            <th>Doc</th>
            <th>Fecha</th>
            <th>Entidad</th>
            <th>Monto</th>
          </tr>
        </thead>
        <tbody>
          ${s.map(e=>{var q,W,X,Q,Z,ee;const f=e.parsed,k=f.success,I=f.clave||e.name,S=x.has(I),z=e.tipo==="ingreso"?"ingreso":e.tipo==="gasto"?"gasto":"desconocido",D=e.tipo==="ingreso"?"↗ Ingreso":e.tipo==="gasto"?"↙ Gasto":"? N/A",se=Ee(((q=e.record)==null?void 0:q.fecha)||f.fecha),ie=e.tipo==="ingreso"?((W=f.receptor)==null?void 0:W.nombre)||"—":((X=f.emisor)==null?void 0:X.nombre)||"—",ce=k?B(f.totalComprobante):"—",J=k?B(f.totalImpuesto):"",le=f.tipoDocumento||"—",F=(Q=e.record)==null?void 0:Q.aplica_credito_fiscal,G=(Z=e.record)==null?void 0:Z.credito_fiscal_metodo,de=((ee=e.record)==null?void 0:ee.credito_fiscal_confianza)||0;let H="";if(G&&G!=="no_detectado"){const R=F?"#10b981":"#ef4444",pe=F?"CF Sí":"CF No",fe=`Crédito Fiscal: ${F?"Aplica":"No aplica"} (método: ${G}, confianza: ${de}%)`;H=`<span class="bf-cf-badge" style="display:inline-block;font-size:8px;font-weight:700;padding:1px 5px;border-radius:3px;border:1px solid ${R};color:${R};background:${R}11;margin-top:2px;" title="${fe}">${pe}</span>`}else e.tipo==="gasto"&&(H='<span class="bf-cf-badge" style="display:inline-block;font-size:8px;font-weight:700;padding:1px 5px;border-radius:3px;border:1px solid #f59e0b;color:#f59e0b;background:#f59e0b11;margin-top:2px;" title="Pendiente de revisión">CF ?</span>');return`
              <tr class="${S?"selected":""}" data-fid="${I}">
                <td class="bf-check-col"><input type="checkbox" class="bf-checkbox bf-row-check" data-fid="${I}" ${S?"checked":""} /></td>
                <td><span class="bf-badge ${z}">${D}</span></td>
                <td><span class="bf-tipo-doc">${le}</span></td>
                <td style="white-space:nowrap;color:var(--text-mid);font-size:11px;">${se}</td>
                <td>
                  <span class="bf-emisor">${ie}</span>
                  <span class="bf-file-name">${e.name}</span>
                </td>
                <td>
                  <span class="bf-amount ${z}">${e.tipo==="ingreso"?"+":e.tipo==="gasto"?"−":""}${ce}</span>
                  ${J?`<span class="bf-iva-small">IVA ${J}</span>`:""}
                  ${H}
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>
    ${b}
  `;const c=document.getElementById("bf-page-prev"),y=document.getElementById("bf-page-next");c&&c.addEventListener("click",()=>{g>1&&(g--,$())}),y&&y.addEventListener("click",()=>{g<t&&(g++,$())}),document.querySelectorAll(".bf-page-btn[data-page]").forEach(e=>{e.addEventListener("click",()=>{g=parseInt(e.dataset.page,10),$()})});const l=document.getElementById("bf-select-all");l&&l.addEventListener("change",()=>{l.checked?i.forEach(e=>x.add(e)):i.forEach(e=>x.delete(e)),$()}),document.querySelectorAll(".bf-row-check").forEach(e=>{e.addEventListener("change",f=>{f.stopPropagation();const k=e.dataset.fid;e.checked?x.add(k):x.delete(k),$()})});const m=document.getElementById("bf-bulk-cancel");m&&m.addEventListener("click",()=>{x.clear(),$()});const v=document.getElementById("bf-bulk-delete");v&&v.addEventListener("click",()=>O("delete"));const w=document.getElementById("bf-bulk-ingreso");w&&w.addEventListener("click",()=>O("ingreso"));const h=document.getElementById("bf-bulk-gasto");h&&h.addEventListener("click",()=>O("gasto"))}async function O(o){if(x.size===0)return;const a=Array.from(x);if(!(o==="delete"&&!confirm(`¿Eliminar ${a.length} factura${a.length!==1?"s":""}? Esta acción no se puede deshacer.`)))try{const r=location.hostname==="localhost"||location.hostname==="127.0.0.1",t=j(),p=t.url,s=t.anonKey;if(!p||!s)throw new Error("Supabase no configurado");const n=t.schema&&t.schema!=="public"?{"Content-Profile":t.schema,"Accept-Profile":t.schema}:{},b=await ae(),i={apikey:s,Authorization:`Bearer ${b||s}`,"Content-Type":"application/json",...n},d=`id=in.(${a.map(c=>encodeURIComponent(c)).join(",")})`;if(o==="delete"){if(await fetch(`${p}/rest/v1/fiscal_facturas?${d}`,{method:"DELETE",headers:i}),r)for(const c of a)await fetch(`/api/facturas/${encodeURIComponent(c)}.xml`,{method:"DELETE"}).catch(()=>{});u(`${a.length} factura${a.length!==1?"s":""} eliminada${a.length!==1?"s":""}`,"success")}else await fetch(`${p}/rest/v1/fiscal_facturas?${d}`,{method:"PATCH",headers:i,body:JSON.stringify({tipo:o})}),u(`${a.length} factura${a.length!==1?"s":""} marcada${a.length!==1?"s":""} como ${o}`,"success");x.clear(),V(),await A(!0)}catch(r){console.warn("Bulk action error:",r),u("⚠️ Error al procesar la acción","warning")}}export{Le as impuestosCorreoView};
