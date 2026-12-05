import{e as be,b as M,d as j,t as u,f as ae,D as N}from"./index-8182467c.js";import{p as J,h as oe,f as ee,b as z,i as q}from"./tax-data-df51e4e0.js";let E=[],w=null,O="todos",T="",b=1;const P=15;let B=null,A="desc",v=new Set;function xe(){T="",O="todos",b=1,A="desc",v.clear();const r=be("/impuestos/correo");r.setTitle("Bandeja de Facturas"),r.setActions("");const a=r.content();a.innerHTML=`
    <style>
      /* ── Premium Bandeja Styles v3 ── */
      .bf-container { padding: 16px 20px; max-width: 1280px; }
      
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
      .bf-search:focus { border-color: var(--accent); box-shadow: var(--focus); background: white; }
      .bf-search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); font-size: 12px; color: var(--text-soft); pointer-events: none; }
      
      .bf-filter-group { display: flex; background: var(--surface-3); border-radius: var(--r-md); padding: 2px; gap: 2px; }
      .bf-filter-btn { padding: 5px 12px; font-size: 10px; font-weight: 600; background: transparent; color: var(--text-mid); cursor: pointer; border: none; font-family: var(--font); transition: all 0.25s var(--ease-spring); border-radius: var(--r-sm); }
      .bf-filter-btn.active { background: var(--surface); color: var(--navy); box-shadow: var(--shadow-sm); font-weight: 700; }
      .bf-filter-btn:hover:not(.active) { color: var(--text); background: rgba(255,255,255,0.5); }
      
      .bf-sort-btn { display: flex; align-items: center; gap: 5px; padding: 5px 10px; font-size: 10px; font-weight: 600; background: var(--surface); color: var(--text-mid); cursor: pointer; border: 1px solid var(--border); font-family: var(--font); border-radius: var(--r-md); transition: all 0.2s ease; white-space: nowrap; }
      .bf-sort-btn:hover { border-color: var(--accent); color: var(--accent); }
      
      /* Drop zone — compact collapsible */
      .bf-drop-toggle { display: flex; align-items: center; gap: 6px; padding: 8px 0; font-size: 12px; color: var(--text-soft); cursor: pointer; transition: color 0.2s ease; margin-bottom: 8px; font-weight: 500; }
      .bf-drop-toggle:hover { color: var(--accent); }
      .bf-drop-toggle svg { transition: transform 0.25s var(--ease-spring); }
      .bf-drop-toggle.open svg { transform: rotate(90deg); }
      .bf-drop-zone { display: none; border: 2px dashed var(--border); border-radius: var(--r-lg); padding: 20px 16px; text-align: center; margin-bottom: 12px; transition: all 0.3s var(--ease-spring); cursor: pointer; background: linear-gradient(135deg, rgba(244,246,251,0.5), var(--surface)); }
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
      .bf-table tbody tr:nth-child(even) { background: rgba(244,246,251,0.4); }
      .bf-table tbody tr:nth-child(even):hover { background: rgba(0,194,168,0.06); }
      .bf-table tbody tr:not(:last-child) td { border-bottom: 1px solid var(--border-light); }
      .bf-table td { padding: 8px 12px; font-size: 12px; color: var(--text); vertical-align: middle; }
      .bf-table td:last-child { text-align: right; }
      
      .bf-badge { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: var(--r-full); font-size: 10px; font-weight: 700; position: relative; overflow: hidden; }
      .bf-badge::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 1px 0 rgba(255,255,255,0.3); pointer-events: none; }
      .bf-badge.ingreso { background: linear-gradient(135deg, rgba(27,94,32,0.12), rgba(76,175,80,0.06)); color: #1b5e20; }
      .bf-badge.gasto { background: linear-gradient(135deg, rgba(192,57,43,0.12), rgba(239,83,80,0.06)); color: #c0392b; }
      .bf-badge.desconocido { background: var(--surface-3); color: var(--text-soft); }
      
      .bf-tipo-doc { display: inline-block; padding: 2px 8px; border-radius: var(--r-sm); font-size: 9px; font-weight: 700; letter-spacing: 0.5px; background: linear-gradient(135deg, rgba(26,79,160,0.08), rgba(26,79,160,0.04)); color: var(--blue); }
      
      .bf-emisor { font-weight: 600; color: var(--text); display: block; max-width: 280px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .bf-file-name { font-size: 10px; color: var(--text-soft); display: block; max-width: 280px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 3px; }
      
      .bf-amount { font-size: 13px; font-weight: 800; color: var(--text); letter-spacing: -0.3px; font-variant-numeric: tabular-nums; }
      .bf-amount.ingreso { color: #1b5e20; }
      .bf-amount.gasto { color: #c0392b; }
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
      .bf-input:focus { border-color: var(--accent); box-shadow: var(--focus); background: white; }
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
      <!-- Header -->
      <div class="bf-header">
        <div>
          <h1 class="bf-title">Bandeja de Facturas</h1>
          <p class="bf-subtitle">Importación automática vía correo electrónico</p>
        </div>
        <div class="bf-actions">
          <button id="btn-sync" class="bf-btn bf-btn-primary">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/></svg>
            Sincronizar
          </button>
          <button id="btn-config" class="bf-btn bf-btn-ghost">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
            Configurar
          </button>
        </div>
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
      
      <!-- Toolbar: Status + Search + Filters -->
      <div class="bf-toolbar">
        <div class="bf-status-pill">
          <div class="bf-pulse" id="sync-dot"></div>
          <span id="sync-text">Conectando...</span>
        </div>
        <div class="bf-search-wrap">
          <span class="bf-search-icon">🔍</span>
          <input type="search" class="bf-search" id="search-input" name="facturas-q-noautofill" autocomplete="off" spellcheck="false" placeholder="Buscar por nombre, cédula, monto...">
        </div>
        <div class="bf-filter-group">
          <button class="bf-filter-btn active" data-filter="todos">Todos</button>
          <button class="bf-filter-btn" data-filter="ingreso">Ingresos</button>
          <button class="bf-filter-btn" data-filter="gasto">Gastos</button>
        </div>
        <button class="bf-sort-btn" id="btn-sort" title="Ordenar por fecha">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M6 12h12M9 18h6"/></svg>
          <span id="sort-label">Reciente</span>
        </button>
      </div>
      
      <!-- Collapsible drop zone -->
      <div class="bf-drop-toggle" id="drop-toggle">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="9 18 15 12 9 6"/></svg>
        Importar archivos manualmente
      </div>
      <div class="bf-drop-zone" id="drop-zone">
        <div class="drop-icon">📂</div>
        <p style="font-weight:600;color:var(--text-mid);margin-bottom:4px;">Arrastrá archivos XML, .eml o .msg (Outlook) aquí</p>
        <p>O hacé clic para seleccionar</p>
        <input type="file" id="file-input" multiple accept=".xml,.eml,.msg" style="display:none;" />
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
  `;const n=localStorage.getItem(M("gmail_imap_user")),t=localStorage.getItem(M("gmail_imap_pass"));n&&(document.getElementById("gmail-user").value=n),t&&(document.getElementById("gmail-pass").value=t),me(),G(!1),re(),ge();const c=()=>{window.location.hash.startsWith("#/impuestos/correo")||(ue(),window.removeEventListener("hashchange",c))};window.addEventListener("hashchange",c),setTimeout(()=>{const o=document.getElementById("search-input");o&&o.value&&o.value!==T&&(o.value="",T="",k())},200)}async function ge(){try{const r=j();if(!r.url||!r.anonKey){L(!1);return}L(!0)}catch{}}function ue(){w&&(w.close(),w=null),B&&(clearTimeout(B),B=null)}function me(){document.getElementById("btn-sync").addEventListener("click",async()=>{const t=document.getElementById("btn-sync"),c=t.innerHTML;t.disabled=!0,t.innerHTML="⏳ Sincronizando...";try{if(location.hostname==="localhost"||location.hostname==="127.0.0.1"){const o=await fetch("/api/facturas/sync",{method:"POST"});if(o.ok){const s=await o.json().catch(()=>({}));s.ok===!1&&u("⚠️ "+(s.error||"No se pudo sincronizar"),"warning")}await new Promise(s=>setTimeout(s,3e3))}else try{const o=j();if(!o.url||!o.anonKey)throw new Error("Base de datos no configurada");const s=await ae(),p=await fetch(`${o.url}/functions/v1/sync-email`,{method:"POST",headers:{Authorization:`Bearer ${s||o.anonKey}`,apikey:o.anonKey,"Content-Type":"application/json"}});if(p.ok){const i=await p.json();i.ok===!1?u("⚠️ "+(i.error||"No se pudo sincronizar"),"warning"):u("✅ "+(i.message||"Sincronización completada"),"success")}else u("⚠️ Error en sincronización ("+p.status+")","warning")}catch{u("❌ No se pudo conectar con la base de datos","error")}}catch{u("❌ Error de conexión","error")}q(),await G(!0),t.disabled=!1,t.innerHTML=c}),document.getElementById("btn-config").addEventListener("click",()=>{document.getElementById("config-modal").classList.add("show")}),document.getElementById("btn-close-config").addEventListener("click",()=>{document.getElementById("config-modal").classList.remove("show")}),document.getElementById("config-modal").addEventListener("click",t=>{t.target===t.currentTarget&&t.currentTarget.classList.remove("show")}),document.getElementById("btn-save-creds").addEventListener("click",async()=>{const t=document.getElementById("gmail-user").value.trim(),c=document.getElementById("gmail-pass").value.trim();if(!t||!c)return u("Completá ambos campos","warning");const o=document.getElementById("btn-save-creds");o.textContent="Conectando...",o.disabled=!0;try{localStorage.setItem(M("gmail_imap_user"),t),localStorage.setItem(M("gmail_imap_pass"),c);const s=j();if(!s.url||!s.anonKey)throw new Error("Supabase no configurado");const p=s.schema&&s.schema!=="public"?{"Content-Profile":s.schema,"Accept-Profile":s.schema}:{},i=await fetch(`${s.url}/rest/v1/config`,{method:"POST",headers:{apikey:s.anonKey,"Content-Type":"application/json",Prefer:"resolution=merge-duplicates",...p},body:JSON.stringify({key:"gmail_imap",value:{user:t,pass:c},updated_at:new Date().toISOString()})});if(!s.isCustom&&(location.hostname==="localhost"||location.hostname==="127.0.0.1"))try{await fetch("/api/facturas/creds",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({user:t,pass:c})})}catch{}if(!i.ok)throw new Error("Error al guardar en la base de datos");u("✅ Credenciales guardadas.","success"),setTimeout(()=>document.getElementById("config-modal").classList.remove("show"),800),(location.hostname==="localhost"||location.hostname==="127.0.0.1")&&setTimeout(()=>document.getElementById("btn-sync").click(),1e3)}catch{u("❌ Error al guardar","error")}finally{o.textContent="Conectar",o.disabled=!1}}),document.getElementById("drop-toggle").addEventListener("click",function(){this.classList.toggle("open"),document.getElementById("drop-zone").classList.toggle("visible")});const r=document.getElementById("drop-zone"),a=document.getElementById("file-input");["dragenter","dragover","dragleave","drop"].forEach(t=>{document.body.addEventListener(t,c=>c.preventDefault(),!1)}),r.addEventListener("click",()=>a.click()),r.addEventListener("dragover",t=>{t.preventDefault(),r.classList.add("dragover")}),r.addEventListener("dragleave",()=>r.classList.remove("dragover")),r.addEventListener("drop",t=>{t.preventDefault(),r.classList.remove("dragover"),te(t.dataTransfer.files)}),a.addEventListener("change",t=>te(t.target.files)),document.getElementById("search-input").addEventListener("input",t=>{T=t.target.value.toLowerCase(),b=1,k()}),document.querySelectorAll(".bf-filter-btn").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll(".bf-filter-btn").forEach(c=>c.classList.remove("active")),t.classList.add("active"),O=t.dataset.filter,b=1,k()})});const n=document.getElementById("btn-sort");n&&n.addEventListener("click",()=>{A=A==="desc"?"asc":"desc",document.getElementById("sort-label").textContent=A==="desc"?"Reciente":"Antiguo",k()})}async function te(r){for(const a of r){const n=a.name.toLowerCase().endsWith(".xml"),t=a.name.toLowerCase().endsWith(".eml"),c=a.name.toLowerCase().endsWith(".msg");if(!n&&!t&&!c){u(`${a.name} — formato no soportado`,"warning");continue}if(a.size===0){u(`❌ Error: ${a.name} está vacío. Si arrastró directo de Outlook, por favor guarde los correos en una carpeta primero y arrástrelos desde ahí.`,"error",6e3);continue}const o=await new Promise((s,p)=>{const i=new FileReader;i.onload=()=>s(i.result.split(",")[1]),i.onerror=p,i.readAsDataURL(a)});try{const s=await fetch("/api/facturas/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:a.name,content:o,encoding:"base64"})});if(!s.ok){const p=await s.json();throw new Error(p.error||"Error al subir")}u(`✅ ${a.name} procesado`,"success")}catch(s){u(`❌ Error: ${a.name} - ${s.message}`,"error")}}q(),G(!0)}async function G(r=!1){var a,n,t,c,o,s,p;try{const i=location.hostname==="localhost"||location.hostname==="127.0.0.1";let f=[];if(i){const d=await fetch("/api/facturas",{cache:"no-store"});if(d.ok){const x=await d.json(),y=(()=>{try{const g=JSON.parse(localStorage.getItem("innovio_branding_v1")||"{}").cedulaJuridica||N.cedulaJuridica||"";return String(g).replace(/\D/g,"")}catch{return String(N.cedulaJuridica||"").replace(/\D/g,"")}})(),$=new Set;for(const g of x.files)try{const e=J(g.xml),l=oe(e,y);if(l==="desconocido"||e.clave&&$.has(e.clave))continue;e.clave&&$.add(e.clave),f.push({id:e.clave||g.name,descripcion:`${((a=e.emisor)==null?void 0:a.nombre)||""} - ${((t=(n=e.fecha)==null?void 0:n.toLocaleDateString)==null?void 0:t.call(n))||""}`,fecha:((o=(c=e.fecha)==null?void 0:c.toISOString)==null?void 0:o.call(c))||new Date().toISOString(),monto_bruto:e.totalComprobante||0,monto_iva:e.totalImpuesto||0,tarifa_iva:e.tarifaIVA||0,proveedor:((s=e.emisor)==null?void 0:s.nombre)||"",cliente:((p=e.receptor)==null?void 0:p.nombre)||"",xml_clave:e.clave||g.name,raw_xml:g.xml,tipo:l})}catch{}}try{const x=await ee(0,0,r),y=[...x.allIngresos||[],...x.allGastos||[]],$=new Set(f.map(g=>g.xml_clave||g.id));for(const g of y){const e=g.xml_clave||g.id;e&&!$.has(e)&&f.push(g)}}catch{}}else{const d=await ee(0,0,r);f=[...d.allIngresos||[],...d.allGastos||[]]}const m=[],_=new Set;f.forEach(d=>{const x=d.xml_clave||d.id;if(x&&_.has(x))return;x&&_.add(x);let y=null;if(d.raw_xml)try{y=J(d.raw_xml)}catch{}y||(y={success:!0,clave:d.xml_clave||d.id,fecha:d.fecha?new Date(d.fecha):new Date,totalComprobante:d.monto_bruto||0,totalImpuesto:d.monto_iva||0,tarifaIVA:d.tarifa_iva||0,emisor:{nombre:d.proveedor||""},receptor:{nombre:d.cliente||""},descripcion:d.descripcion||"",tipoDocumento:"Factura electrónica"});const $=d.tipo||(d.proveedor?"gasto":"ingreso");m.push({name:d.descripcion||d.id,xml:d.raw_xml||"",parsed:y,tipo:$,record:d})}),E=m,k(),ne(),L(!0)}catch(i){console.warn("Error loading facturas:",i),L(!1)}}function re(){if(location.hostname!=="localhost"&&location.hostname!=="127.0.0.1"){L(!0);return}w&&w.close(),B&&(clearTimeout(B),B=null),w=new EventSource("/api/facturas/watch"),w.onmessage=r=>{try{const a=JSON.parse(r.data);if(a.event==="connected")L(!0);else if(a.event==="new_file"){u(`📄 ${a.filename}`,"success");const n=J(a.xml),t=(()=>{try{const o=JSON.parse(localStorage.getItem("innovio_branding_v1")||"{}").cedulaJuridica||N.cedulaJuridica||"";return String(o).replace(/\D/g,"")}catch{return String(N.cedulaJuridica||"").replace(/\D/g,"")}})(),c=oe(n,t);if(c==="desconocido"||n.clave&&E.some(o=>o.parsed.clave===n.clave))return;E.unshift({name:a.filename,xml:a.xml,parsed:n,tipo:c}),k(),ne(),L(!0)}}catch{}},w.onerror=r=>{L(!1),w&&w.close(),w=null,B=setTimeout(()=>{console.log("[SSE] Reconectando..."),re()},5e3)}}function L(r){const a=document.getElementById("sync-dot"),n=document.getElementById("sync-text");a&&(r?(a.className="bf-pulse online",n.textContent=`Sincronizado · ${E.length} factura${E.length!==1?"s":""}`):(a.className="bf-pulse offline",n.textContent="Sin conexión"))}function ne(){const r=E.filter(i=>i.tipo==="ingreso"),a=E.filter(i=>i.tipo==="gasto"),n=r.reduce((i,f)=>i+(f.parsed.totalComprobante||0),0),t=a.reduce((i,f)=>i+(f.parsed.totalComprobante||0),0),c=r.reduce((i,f)=>i+(f.parsed.totalImpuesto||0),0),o=a.reduce((i,f)=>i+(f.parsed.totalImpuesto||0),0),s=i=>document.getElementById(i),p=(i,f)=>{const m=s(i);m&&(m.textContent=f)};p("kpi-total-val",z(n+t)),p("kpi-total-count",`${E.length} documentos`),p("kpi-ingreso-val",z(n)),p("kpi-ingreso-count",`${r.length} factura${r.length!==1?"s":""}`),p("kpi-gasto-val",z(t)),p("kpi-gasto-count",`${a.length} factura${a.length!==1?"s":""}`),p("kpi-iva-val",z(c-o)),p("kpi-iva-count",`${z(c)} − ${z(o)}`)}function k(){const r=document.getElementById("facturas-list");if(!r)return;const a=document.getElementById("search-input");a&&(a.value.includes("@")&&(a.value=""),T=a.value.toLowerCase());let n=E;if(O!=="todos"&&(n=n.filter(e=>e.tipo===O)),T&&(n=n.filter(e=>{var I,C,S,D;const l=e.parsed;return[(I=l.emisor)==null?void 0:I.nombre,(C=l.emisor)==null?void 0:C.cedula,(S=l.receptor)==null?void 0:S.nombre,(D=l.receptor)==null?void 0:D.cedula,e.name,l.descripcion,String(l.totalComprobante)].filter(Boolean).join(" ").toLowerCase().includes(T)})),n.sort((e,l)=>{var C,S;const h=(C=e.parsed)!=null&&C.fecha?new Date(e.parsed.fecha):new Date(0),I=(S=l.parsed)!=null&&S.fecha?new Date(l.parsed.fecha):new Date(0);return A==="desc"?I-h:h-I}),n.length===0){const e=E.length===0?{icon:"📭",title:"Sin facturas aún",sub:"Las facturas llegarán automáticamente desde tu correo."}:{icon:"🔍",title:"Sin resultados",sub:"Intentá con otro filtro o término de búsqueda."};r.innerHTML=`
      <div class="bf-empty">
        <div class="bf-empty-icon">${e.icon}</div>
        <h3>${e.title}</h3>
        <p>${e.sub}</p>
      </div>
    `;return}const t=Math.ceil(n.length/P);b>t&&(b=1);const c=(b-1)*P,o=n.slice(c,c+P);let s=[];if(t<=7)s=Array.from({length:t},(e,l)=>l+1);else{s=[1],b>3&&s.push("...");const e=Math.max(2,b-1),l=Math.min(t-1,b+1);for(let h=e;h<=l;h++)s.push(h);b<t-2&&s.push("..."),s.push(t)}const p=t>1?`
    <div class="bf-pagination">
      <button class="bf-page-btn" id="bf-page-prev" ${b===1?"disabled":""}>‹</button>
      ${s.map(e=>e==="..."?'<span class="bf-page-ellipsis">…</span>':`<button class="bf-page-btn ${e===b?"active":""}" data-page="${e}">${e}</button>`).join("")}
      <button class="bf-page-btn" id="bf-page-next" ${b===t?"disabled":""}>›</button>
      <span class="bf-page-info">${c+1}–${Math.min(c+P,n.length)} de ${n.length}</span>
    </div>
  `:"",i=o.map(e=>{var l;return((l=e.parsed)==null?void 0:l.clave)||e.name}),f=i.length>0&&i.every(e=>v.has(e));r.innerHTML=`
    <div class="bf-bulk-bar ${v.size>0?"show":""}" id="bf-bulk-bar">
      <span class="bf-bulk-count">${v.size} seleccionado${v.size!==1?"s":""}</span>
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
            <th class="bf-check-col"><input type="checkbox" class="bf-checkbox" id="bf-select-all" ${f?"checked":""} /></th>
            <th>Tipo</th>
            <th>Doc</th>
            <th>Fecha</th>
            <th>Entidad</th>
            <th>Monto</th>
          </tr>
        </thead>
        <tbody>
          ${o.map(e=>{var U,W,X,Z,Q;const l=e.parsed,h=l.success,I=l.clave||e.name,C=v.has(I),S=e.tipo==="ingreso"?"ingreso":e.tipo==="gasto"?"gasto":"desconocido",D=e.tipo==="ingreso"?"↗ Ingreso":e.tipo==="gasto"?"↙ Gasto":"? N/A",se=l.fecha?l.fecha.toLocaleDateString("es-CR",{day:"2-digit",month:"short",year:"numeric"}):"—",ie=e.tipo==="ingreso"?((U=l.receptor)==null?void 0:U.nombre)||"—":((W=l.emisor)==null?void 0:W.nombre)||"—",ce=h?z(l.totalComprobante):"—",V=h?z(l.totalImpuesto):"",le=l.tipoDocumento||"—",F=(X=e.record)==null?void 0:X.aplica_credito_fiscal,H=(Z=e.record)==null?void 0:Z.credito_fiscal_metodo,de=((Q=e.record)==null?void 0:Q.credito_fiscal_confianza)||0;let R="";if(H&&H!=="no_detectado"){const K=F?"#10b981":"#ef4444",pe=F?"CF Sí":"CF No",fe=`Crédito Fiscal: ${F?"Aplica":"No aplica"} (método: ${H}, confianza: ${de}%)`;R=`<span class="bf-cf-badge" style="display:inline-block;font-size:8px;font-weight:700;padding:1px 5px;border-radius:3px;border:1px solid ${K};color:${K};background:${K}11;margin-top:2px;" title="${fe}">${pe}</span>`}else e.tipo==="gasto"&&(R='<span class="bf-cf-badge" style="display:inline-block;font-size:8px;font-weight:700;padding:1px 5px;border-radius:3px;border:1px solid #f59e0b;color:#f59e0b;background:#f59e0b11;margin-top:2px;" title="Pendiente de revisión">CF ?</span>');return`
              <tr class="${C?"selected":""}" data-fid="${I}">
                <td class="bf-check-col"><input type="checkbox" class="bf-checkbox bf-row-check" data-fid="${I}" ${C?"checked":""} /></td>
                <td><span class="bf-badge ${S}">${D}</span></td>
                <td><span class="bf-tipo-doc">${le}</span></td>
                <td style="white-space:nowrap;color:var(--text-mid);font-size:11px;">${se}</td>
                <td>
                  <span class="bf-emisor">${ie}</span>
                  <span class="bf-file-name">${e.name}</span>
                </td>
                <td>
                  <span class="bf-amount ${S}">${e.tipo==="ingreso"?"+":e.tipo==="gasto"?"−":""}${ce}</span>
                  ${V?`<span class="bf-iva-small">IVA ${V}</span>`:""}
                  ${R}
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>
    ${p}
  `;const m=document.getElementById("bf-page-prev"),_=document.getElementById("bf-page-next");m&&m.addEventListener("click",()=>{b>1&&(b--,k())}),_&&_.addEventListener("click",()=>{b<t&&(b++,k())}),document.querySelectorAll(".bf-page-btn[data-page]").forEach(e=>{e.addEventListener("click",()=>{b=parseInt(e.dataset.page,10),k()})});const d=document.getElementById("bf-select-all");d&&d.addEventListener("change",()=>{d.checked?i.forEach(e=>v.add(e)):i.forEach(e=>v.delete(e)),k()}),document.querySelectorAll(".bf-row-check").forEach(e=>{e.addEventListener("change",l=>{l.stopPropagation();const h=e.dataset.fid;e.checked?v.add(h):v.delete(h),k()})});const x=document.getElementById("bf-bulk-cancel");x&&x.addEventListener("click",()=>{v.clear(),k()});const y=document.getElementById("bf-bulk-delete");y&&y.addEventListener("click",()=>Y("delete"));const $=document.getElementById("bf-bulk-ingreso");$&&$.addEventListener("click",()=>Y("ingreso"));const g=document.getElementById("bf-bulk-gasto");g&&g.addEventListener("click",()=>Y("gasto"))}async function Y(r){if(v.size===0)return;const a=Array.from(v);if(!(r==="delete"&&!confirm(`¿Eliminar ${a.length} factura${a.length!==1?"s":""}? Esta acción no se puede deshacer.`)))try{const n=location.hostname==="localhost"||location.hostname==="127.0.0.1",t=j(),c=t.url,o=t.anonKey;if(!c||!o)throw new Error("Supabase no configurado");const s=t.schema&&t.schema!=="public"?{"Content-Profile":t.schema,"Accept-Profile":t.schema}:{},p=await ae(),i={apikey:o,Authorization:`Bearer ${p||o}`,"Content-Type":"application/json",...s};if(r==="delete"){const f=a.map(m=>`id=eq.${m}`).join("&");if(await fetch(`${c}/rest/v1/fiscal_facturas?${f}`,{method:"DELETE",headers:i}),n)for(const m of a)await fetch(`/api/facturas/${encodeURIComponent(m)}.xml`,{method:"DELETE"}).catch(()=>{});u(`✅ ${a.length} factura${a.length!==1?"s":""} eliminada${a.length!==1?"s":""}`,"success")}else{const f=a.map(m=>`id=eq.${m}`).join("&");await fetch(`${c}/rest/v1/fiscal_facturas?${f}`,{method:"PATCH",headers:i,body:JSON.stringify({tipo:r})}),u(`✅ ${a.length} factura${a.length!==1?"s":""} marcada${a.length!==1?"s":""} como ${r}`,"success")}v.clear(),q(),await G(!0)}catch(n){console.warn("Bulk action error:",n),u("⚠️ Error al procesar la acción","warning")}}export{xe as impuestosCorreoView};
