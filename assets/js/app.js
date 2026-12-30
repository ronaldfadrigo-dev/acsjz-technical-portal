import { MODULES, ROUTES, STAGES, VERSION, resolveRoute, getModule } from './catalog.js?v=R0003';

const view = document.querySelector('#view');
const menu = document.querySelector('.mobile-menu');
const shell = document.querySelector('.shell');
const main = document.querySelector('#main');
const connectorRelease = 'https://github.com/ronaldfadrigo-dev/acsjz-technical-portal/releases/download/connector-r0003-a7-hf1/';
const connectorArchive = 'ACSJZ_Local_Connector_R0003_A7_HF1_Windows_x64.zip';

function esc(text) {
  return String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

const icon = (module) => `<span class="module-icon ${esc(module.tone)}" aria-hidden="true">${esc(module.symbol)}</span>`;
const list = items => `<ul class="detail-list">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
const pageTitle = (title, description) => `<div class="page-heading"><h1>${esc(title)}</h1><p>${esc(description)}</p></div>`;

function moduleCard(module) {
  return `<article class="tool-card">
    <div class="tool-top">${icon(module)}<span class="module-kind">${esc(module.kind)}</span></div>
    <h3>${esc(module.name)}</h3><p class="description">${esc(module.description)}</p>
    <div class="tool-meta"><span class="revision">${esc(module.revision)}</span><span class="integration"><span class="status-dot neutral"></span> ${module.id === 'gate-configurator' ? 'Available' : 'Coming Soon'}</span></div>
    <a class="module-link" href="#${esc(module.id)}">View module <span aria-hidden="true">→</span></a>
  </article>`;
}

function dashboard() {
  return `${pageTitle('Technical workspace', 'Library equipment configuration, diagnostics and middleware support.')}
    <section class="overview-grid" aria-label="Portal status">
      <article class="hero">
        <div class="hero-content"><p class="eyebrow">ACSJZ · FOUNDATION</p><h2>One workspace.<br>Four technical tools.</h2>
        <p>Prepare your field service workflow from a single portal. The existing standalone tools remain unchanged.</p>
        <a class="hero-link" href="#documentation">Read the setup guide <span aria-hidden="true">↗</span></a></div>
        <div class="hero-art" aria-hidden="true">
          <div class="art-grid"></div><div class="art-path path-a"></div><div class="art-path path-b"></div><div class="art-path path-c"></div>
          <div class="art-node node-top">▤</div><div class="art-node node-middle">◇</div><div class="art-node node-bottom">▥</div><div class="art-hub"><span>ACSJZ</span><i></i><i></i><i></i></div>
        </div>
      </article>
      <article class="connector-card">
        <div class="connector-top"><span class="connector-icon" aria-hidden="true">⌁</span><span class="pill subtle"><span class="status-dot neutral"></span> Windows connector available</span></div>
        <h2>Local Connector</h2><p>Local PC operations are disabled on the public site. Download the approved connector to open the protected local workspace.</p>
        <a href="#local-connector" class="text-link">Download and launch <span aria-hidden="true">→</span></a>
      </article>
    </section>
    <div class="section-heading"><h2>Applications</h2><span>4 technical tools</span></div>
    <section class="tool-grid" aria-label="Applications">${MODULES.map(moduleCard).join('')}<article class="tool-card"><div class="tool-top"><span class="module-icon blue" aria-hidden="true">▣</span><span class="module-kind">Configuration</span></div><h3>Gate File Generator</h3><p class="description">Generate a ready-to-copy staffConnect gate configuration ZIP without a connector.</p><div class="tool-meta"><span class="revision">HF7-HF1</span><span class="integration"><span class="status-dot neutral"></span> Available</span></div><a class="module-link" href="./gate-file-generator.html">Open generator <span aria-hidden="true">→</span></a></article></section>
    <div class="section-heading"><h2>Setup &amp; Training Guides</h2></div>
    <section class="tool-grid" aria-label="Setup and training guides"><article class="tool-card"><div class="tool-top"><span class="module-icon teal" aria-hidden="true">▱</span><span class="module-kind">Field guide</span></div><h3>Mobile Inventory — Setup Guide</h3><p class="description">License, reader connection, SIP2, Arabic UTF-8, inventory workflow and troubleshooting.</p><a class="module-link" href="./assets/guides/mobile-inventory.html">Open setup guide <span aria-hidden="true">→</span></a></article><article class="tool-card"><div class="tool-top"><span class="module-icon teal" aria-hidden="true">▱</span><span class="module-kind">Field guide</span></div><h3>Mobile DLA — Setup Guide</h3><p class="description">Model identification, inventory commissioning, data exchange, staff training and troubleshooting.</p><a class="module-link" href="./assets/guides/mobile-dla.html">Open setup guide <span aria-hidden="true">→</span></a></article><article class="tool-card"><div class="tool-top"><span class="module-icon teal" aria-hidden="true">▱</span><span class="module-kind">Field guide</span></div><h3>Dialoc ID Hybrid Gate — Setup Guide</h3><p class="description">Diamond EM/RFID gates, CAN software and bridge, configuration review, troubleshooting and acceptance.</p><a class="module-link" href="./assets/guides/dialoc-hybrid-gate.html">Open setup guide <span aria-hidden="true">→</span></a></article></section>
    <section class="release-panel">
      <div><h2>Development roadmap</h2><p>Current scope: Gate Configurator integration.</p></div>
      <ol class="roadmap">${STAGES.map((stage, index) => `<li class="${esc(stage.state)}"><span class="step-number">${index + 1}</span><span>${esc(stage.name)}</span>${stage.state === 'current' ? '<small>Current</small>' : stage.state === 'complete' ? '<small>Complete</small>' : '<small>Planned</small>'}</li>`).join('')}</ol>
    </section>`;
}

function modulePage(module) {
  return `<a class="back-link" href="#dashboard">← Dashboard</a>
    <div class="module-heading">${icon(module)}<div><h1>${esc(module.name)}</h1><p>Standalone baseline · ${esc(module.revision)}</p></div></div>
    <div class="notice"><span class="status-dot amber"></span><div><strong>${module.id === 'gate-configurator' ? 'Available' : 'Coming Soon'}</strong><p>Gate Configurator is available through the latest Local Connector. Other modules require their standalone applications.</p></div></div>
    <div class="detail-grid">
      <article class="panel"><h2>Overview</h2><p>${esc(module.overview)}</p><h2>Planned capabilities</h2>${list(module.capabilities)}</article>
      <article class="panel"><h2>Prerequisites</h2>${list(module.prerequisites)}<h2>Typical workflow</h2><ol class="workflow">${module.workflow.map(step => `<li>${esc(step)}</li>`).join('')}</ol></article>
    </div>
    <div class="panel next-panel"><div><h2>Integration requirements</h2><p>Configuration requires an authorized local connector.</p></div><a class="primary-link" href="#documentation">Setup guide →</a></div>`;
}

function localConnector() {
  return `<a class="back-link" href="#dashboard">← Dashboard</a>
    ${pageTitle('Local Connector', 'Download and open the authorized Windows configuration workspace.')}
    <article class="panel">
      <div class="release-heading"><span class="revision">R0003-A7-HF1</span><span class="pill environment">Windows x64 · Preview</span></div>
      <h2>ACSJZ Local Connector</h2><p>Portable Windows package with a bundled Python runtime. No separate Python installation required.</p>
      <a class="primary-link" href="${connectorRelease}${connectorArchive}">Download Local Connector (ZIP) ↓</a>
      <p><a class="text-link" href="${connectorRelease}${connectorArchive}.sha256">SHA-256 checksum</a></p>
      <p><a class="text-link" href="https://github.com/ronaldfadrigo-dev/acsjz-technical-portal/releases/tag/connector-r0003-a7-hf1" target="_blank" rel="noopener noreferrer">Release information ↗</a></p>
    </article>
    <section class="panel next-panel"><div><h2>Already running?</h2><p>Open the local workspace on this PC. Start the connector first.</p></div><a class="primary-link" href="http://127.0.0.1:8766/#local-connector" target="_blank" rel="noopener noreferrer">Open local workspace ↗</a></section>
    <div class="detail-grid">
      <article class="panel"><h2>Setup</h2><ol class="workflow"><li>Download the ZIP and verify its SHA-256 checksum against the release.</li><li>Extract the entire ACSJZ_Local_Connector folder.</li><li>Run normally for diagnostics. For configuration changes, use Administrator PowerShell with --enable-writes.</li><li>Open the local workspace and enter the temporary code from the connector console; run discovery.</li></ol></article>
      <article class="panel"><h2>Requirements and security</h2>${list(['Windows x64 and client IT approval.', 'Preview build; unsigned executable. Follow client application-control policies.', 'Keep the whole extracted folder together.', 'The browser cannot launch the executable automatically.', 'Run locally only. Pairing and diagnostic data stay on the workstation.'])}</article>
    </div>
    <p class="muted">The public portal does not detect, pair with or control this PC. Configuration changes are available only in the protected local workspace.</p>`;
}

function documentation() {
  return `${pageTitle('Documentation', 'Installation boundaries and the planned integration workflow.')}
    <div class="notice"><span class="status-dot amber"></span><div><strong>Public download preview</strong><p>Authentication is not implemented. Do not enter customer settings, credentials or private files here.</p></div></div>
    <div class="detail-grid">
      <article class="panel"><h2>Using the portal</h2><ol class="workflow"><li>Open the dashboard and choose a tool.</li><li>Read its prerequisites and overview.</li><li>Download the latest Local Connector for Gate Configurator.</li><li>Firebase and tool execution will be integrated in later revisions.</li></ol></article>
      <article class="panel"><h2>Local Connector requirements</h2>${list(['Approved by the client IT administrator.', 'One-time local installation with least privilege.', 'Loopback-only service and authenticated, origin-bound sessions.', 'Allowlisted operations with local confirmation for privileged changes.', 'Customer records and credentials stay on the workstation.'])}</article>
      <article class="panel"><h2>Gate tools</h2><p>Install the approved complete standalone distribution, including its dependencies. Do not copy only the executable from an onedir build.</p><a class="text-link" href="#gate-configurator">Gate Configurator →</a><br><a class="text-link" href="#gate-simulator">Gate Simulator →</a></article>
      <article class="panel"><h2>MEDAD SIP2 prerequisites</h2>${list(['Windows PowerShell 5.1, .NET Framework 4.8+ and Java 21 x64.', 'Exact trusted vendor JAR, sip2.conf and sip2-tenants.conf.', 'Free assigned service/health ports and authorized tenant account.'])}<a class="text-link" href="#sip2-manager">SIP2 Manager →</a></article>
    </div>`;
}

function releaseNotes() {
  return `${pageTitle('Release notes', 'Versioned development history and verification boundaries.')}
    <article class="panel release-history"><div class="release-heading"><span class="revision">${VERSION}</span><span class="pill environment">Download preview</span></div><h2>Gate Configurator release</h2>
    ${list(['Responsive dashboard and module navigation', 'Gate Configurator with RFID, SIP2, backup, restore and logs', 'Documentation and release history', 'Version-pinned Local Connector ZIP and checksum links'])}
    <h2>Not implemented</h2>${list(['Firebase login or user authorization', 'Direct public-site Local Connector communication or tool execution', 'Private installer downloads or customer data storage'])}
    <p class="muted">Existing standalone revisions remain independent. No production readiness claim is made.</p></article>`;
}

function closeMenu() {
  shell.classList.remove('menu-open');
  menu.setAttribute('aria-expanded', 'false');
}
function render({ focus = false } = {}) {
  const route = resolveRoute(location.hash);
  document.querySelectorAll('[data-route]').forEach(link => {
    if (link.dataset.route === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('#breadcrumb').textContent = ROUTES[route];
  document.title = `${ROUTES[route]} | ACSJZ Technical Portal`;
  const module = getModule(route);
  view.innerHTML = module ? modulePage(module) : route === 'documentation' ? documentation() : route === 'release-notes' ? releaseNotes() : route === 'local-connector' ? localConnector() : dashboard();
  closeMenu();
  if (focus) { main.focus({ preventScroll: true }); window.scrollTo({ top: 0 }); }
}

menu.addEventListener('click', () => {
  const open = shell.classList.toggle('menu-open');
  menu.setAttribute('aria-expanded', String(open));
});
document.querySelector('.mobile-close').addEventListener('click', () => { closeMenu(); menu.focus(); });
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault(); main.focus(); main.scrollIntoView();
});
document.querySelector('.sidebar').addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && shell.classList.contains('menu-open')) { closeMenu(); menu.focus(); }
});
window.addEventListener('hashchange', () => render({ focus: true }));
render();
