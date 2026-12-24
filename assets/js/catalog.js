/** Public module metadata only. No customer data, secrets, or execution code. */
export const VERSION = 'R0002-D2';

export const MODULES = Object.freeze([
  Object.freeze({
    id: 'gate-configurator',
    name: 'Gate Configurator',
    revision: 'R0010-HF8',
    kind: 'Configuration',
    symbol: '▤',
    tone: 'blue',
    description: 'Detect installations, configure RFID gates and validate SIP2 settings.',
    overview: 'The existing Windows configurator manages verified Bibliotheca staffConnect gate installations. The web module will reuse its validated configuration engine when the approved Local Connector is ready.',
    capabilities: ['Installation discovery and version check', 'Multiple gate sets and reader connectivity', 'RFID formats and counter mapping', 'Read-only SIP2 diagnostics', 'Preview, customer backup and rollback'],
    prerequisites: ['Supported staffConnect gate installation', 'Confirmed reader model, address and tag format', 'Administrator approval for changes'],
    workflow: ['Detect the current installation.', 'Capture a customer backup before changing files.', 'Prepare and review the configuration draft.', 'Apply only after authorized local confirmation; verify actual device operation.']
  }),
  Object.freeze({
    id: 'gate-simulator',
    name: 'Gate Simulator',
    revision: 'S0004-HF2',
    kind: 'Diagnostics',
    symbol: '◇',
    tone: 'teal',
    description: 'Test gate endpoints and synthetic SIP2 sessions in an isolated lab.',
    overview: 'The standalone simulator provides local TCP listeners and synthetic SIP2 responses. Its web integration will support test workflows without touching client equipment.',
    capabilities: ['Multiple simulated TCP endpoints', 'Connectivity and failure scenarios', 'Synthetic SIP2 login, ACS status and item information', 'Test-only diagnostics and activity logs'],
    prerequisites: ['An isolated test workstation', 'Free local test ports', 'Synthetic test data only'],
    workflow: ['Stop conflicting test listeners.', 'Choose localhost endpoints and synthetic settings.', 'Start the simulator and run TCP/SIP2 tests.', 'Stop the simulation and discard lab-only changes.']
  }),
  Object.freeze({
    id: 'sip2-manager',
    name: 'MEDAD SIP2 Manager',
    revision: 'R0001-C5',
    kind: 'Service management',
    symbol: '▥',
    tone: 'violet',
    description: 'Manage the Windows SIP2 middleware, vendor packages and service health.',
    overview: 'The existing C5 Windows manager wraps the customer-supplied Java middleware in a Windows Service, with package switching, backup and recovery. Local service control requires an authorized connector.',
    capabilities: ['Automatic Windows service startup', 'Exact vendor JAR and configuration import', 'Managed process cleanup and port checks', 'Local middleware health and manual login test', 'Full package backups and recovery'],
    prerequisites: ['Java 21 x64 and .NET Framework 4.8+', 'Trusted, complete vendor package', 'Administrator approval and available service ports'],
    workflow: ['Verify prerequisites and the selected vendor package.', 'Review the tenant, port and JAR hash.', 'Back up and restart in a maintenance window.', 'Check local health, then manually verify customer login.']
  })
]);

export const ROUTES = Object.freeze({
  dashboard: 'Dashboard',
  'gate-configurator': 'Gate Configurator',
  'gate-simulator': 'Gate Simulator',
  'sip2-manager': 'SIP2 Manager',
  'local-connector': 'Local Connector',
  documentation: 'Documentation',
  'release-notes': 'Release notes'
});

export function resolveRoute(hash = '') {
  const key = String(hash).replace(/^#/, '');
  return Object.hasOwn(ROUTES, key) ? key : 'dashboard';
}

export function getModule(id) {
  return MODULES.find(module => module.id === id);
}

export const STAGES = Object.freeze([
  { name: 'Website foundation', state: 'complete' },
  { name: 'Local Connector', state: 'current' },
  { name: 'Tool integration', state: 'pending' },
  { name: 'Firebase authentication', state: 'pending' },
  { name: 'Security and acceptance testing', state: 'pending' }
]);
