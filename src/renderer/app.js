const STORE_KEY = 'app-juridica-fase-3';
const SESSION_KEY = 'app-juridica-session';
const VERSION_LABEL = '10.0.1';

const ROLE_DEFINITIONS = {
  admin: {
    label: 'Administrador',
    permissions: ['dashboard', 'clients', 'cases', 'procedures', 'documents', 'users', 'reports', 'settings', 'manageUsers', 'manageRoles', 'manageSettings', 'exportReports', 'audit']
  },
  abogado: {
    label: 'Abogado',
    permissions: ['dashboard', 'clients', 'cases', 'procedures', 'documents', 'reports', 'exportReports']
  },
  administrativo: {
    label: 'Administrativo',
    permissions: ['dashboard', 'clients', 'cases', 'procedures', 'documents', 'reports', 'exportReports']
  }
};

const initialData = {
  workspace: '',
  linkedFolders: [],
  settings: {
    organizationName: 'Despacho Jurídico',
    email: '',
    phone: '',
    address: '',
    updateChannel: 'stable',
    confirmDestructiveActions: true
  },
  users: [
    { id: 'u1', name: 'Administrador local', email: 'admin@app-juridica.local', role: 'admin', status: 'Activo', passwordHash: '3eb3fe66b31e3b4d10fa70b5cad49c7112294af6ae4e476a1c405155d45aa121', lastAccess: '' },
    { id: 'u2', name: 'Abogado Demo', email: 'abogado@app-juridica.local', role: 'abogado', status: 'Activo', passwordHash: 'afa1f5a9a53228f653a5554ec1e98f88f4aa6325084aecc8c7e90123c7f5343d', lastAccess: '' },
    { id: 'u3', name: 'Personal Administrativo', email: 'administrativo@app-juridica.local', role: 'administrativo', status: 'Activo', passwordHash: '78761f56241cf26615975b878d45d18d0a949a6ab56318ddcb71683d1a17576', lastAccess: '' }
  ],
  clients: [
    { id: 'c1', name: 'Cliente de ejemplo A', dni: '0000-000000-000-0', phone: '0000 0000', email: 'cliente.a@ejemplo.local', status: 'Activo' },
    { id: 'c2', name: 'Cliente de ejemplo B', dni: '0000-000000-000-1', phone: '0000 0001', email: 'cliente.b@ejemplo.local', status: 'Activo' },
    { id: 'c3', name: 'Empresa de ejemplo', dni: '0000-000000-000-2', phone: '0000 0002', email: 'empresa@ejemplo.local', status: 'Activo' },
    { id: 'c4', name: 'Cliente de ejemplo C', dni: '0000-000000-000-3', phone: '0000 0003', email: 'cliente.c@ejemplo.local', status: 'Inactivo' }
  ],
  cases: [
    { id: 'e1', number: 'EXP-2026-001', subject: 'Proceso familiar de ejemplo', clientId: 'c1', attorney: 'Abog. Demo 1', date: '2026-11-14', status: 'En trámite' },
    { id: 'e2', number: 'EXP-2026-002', subject: 'Proceso contractual de ejemplo', clientId: 'c3', attorney: 'Abog. Demo 2', date: '2026-11-18', status: 'En revisión' },
    { id: 'e3', number: 'EXP-2026-003', subject: 'Proceso laboral de ejemplo', clientId: 'c2', attorney: 'Abog. Demo 3', date: '2026-11-21', status: 'En audiencia' }
  ],
  procedures: [
    { id: 't1', name: 'Presentación de escrito', caseId: 'e1', owner: 'Abog. Demo 1', due: '2026-12-12', status: 'En proceso' },
    { id: 't2', name: 'Revisión de documentación', caseId: 'e2', owner: 'Abog. Demo 2', due: '2026-12-18', status: 'Pendiente' },
    { id: 't3', name: 'Audiencia programada', caseId: 'e3', owner: 'Abog. Demo 3', due: '2026-12-22', status: 'Programado' }
  ],
  documents: [
    { id: 'd1', name: 'Escrito_principal_ejemplo.pdf', extension: 'pdf', category: 'Escritos', size: 2840576, modifiedAt: '2026-12-02T10:24:00', clientId: 'c1', caseId: 'e1', status: 'Nuevo', filePath: '', sourceWorkspace: '', favorite: true, tags: ['prioritario'] },
    { id: 'd2', name: 'Respuesta_documental_ejemplo.docx', extension: 'docx', category: 'General', size: 1258291, modifiedAt: '2026-12-01T15:47:00', clientId: 'c2', caseId: 'e3', status: 'Nuevo', filePath: '', sourceWorkspace: '', favorite: false, tags: [] },
    { id: 'd3', name: 'Contrato_ejemplo.pdf', extension: 'pdf', category: 'Contratos', size: 1966080, modifiedAt: '2026-11-29T09:10:00', clientId: 'c3', caseId: 'e2', status: 'Nuevo', filePath: '', sourceWorkspace: '', favorite: false, tags: [] },
    { id: 'd4', name: 'Calculo_ejemplo.xlsx', extension: 'xlsx', category: 'Cálculos', size: 552960, modifiedAt: '2026-11-28T18:03:00', clientId: 'c1', caseId: 'e1', status: 'Nuevo', filePath: '', sourceWorkspace: '', favorite: false, tags: [] }
  ],
  activity: [
    { icon: '▧', text: 'Se registró un documento', detail: 'Escrito_principal_ejemplo.pdf · EXP-2026-001', time: 'Hace 10 min' },
    { icon: '♧', text: 'Se actualizó un cliente', detail: 'Cliente de ejemplo A', time: 'Hace 35 min' },
    { icon: '▣', text: 'Se creó un expediente', detail: 'EXP-2026-003 · Proceso laboral', time: 'Ayer' },
    { icon: '▤', text: 'Se programó un trámite', detail: 'Audiencia programada', time: 'Ayer' }
  ],
  audit: [],
  trash: []
};

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function migrateData(raw) {
  const base = deepClone(initialData);
  if (!raw || typeof raw !== 'object') return base;
  const merged = Object.assign(base, raw);
  merged.settings = Object.assign({}, base.settings, raw.settings || {});
  merged.users = Array.isArray(raw.users) && raw.users.length ? raw.users : base.users;
  merged.clients = Array.isArray(raw.clients) ? raw.clients : base.clients;
  merged.cases = Array.isArray(raw.cases) ? raw.cases : base.cases;
  merged.procedures = Array.isArray(raw.procedures) ? raw.procedures : base.procedures;
  merged.documents = Array.isArray(raw.documents) ? raw.documents.map((item) => Object.assign({ status: item.filePath ? 'Disponible' : 'Nuevo', sourceWorkspace: '' }, item)) : base.documents;
  merged.activity = Array.isArray(raw.activity) ? raw.activity : base.activity;
  merged.audit = Array.isArray(raw.audit) ? raw.audit : [];
  merged.trash = Array.isArray(raw.trash) ? raw.trash : [];
  merged.documents = merged.documents.map((item) => Object.assign({ version: 1, versions: [], favorite: false, tags: [] }, item, { tags: Array.isArray(item.tags) ? item.tags : [] }));
  merged.cases = merged.cases.map((item) => Object.assign({ history: [] }, item));
  merged.procedures = merged.procedures.map((item) => Object.assign({ history: [] }, item));
  merged.linkedFolders = Array.isArray(raw.linkedFolders) ? raw.linkedFolders : (raw.workspace ? [raw.workspace] : []);
  merged.workspace = raw.workspace || merged.linkedFolders[0] || '';
  return merged;
}

function loadData() {
  try {
    const current = localStorage.getItem(STORE_KEY);
    const legacy = localStorage.getItem('app-juridica-fase-2');
    return migrateData(JSON.parse(current || legacy));
  } catch (_) {
    return deepClone(initialData);
  }
}

const state = {
  data: loadData(),
  view: 'dashboard',
  query: '',
  currentUserId: null,
  updateStatus: null,
  selectedDocumentIds: new Set(),
  selectedFolderPaths: new Set(),
  documentFilters: { type: '', category: '', clientId: '', caseId: '', status: '', from: '', to: '', favorite: '', tag: '' }
};

const loginScreen = document.getElementById('loginScreen');
const appShell = document.getElementById('appShell');
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');
const appView = document.getElementById('appView');
const globalSearch = document.getElementById('globalSearch');
const workspaceLabel = document.getElementById('workspaceLabel');
const toastElement = document.getElementById('toast');
const entityDialog = document.getElementById('entityDialog');
const documentDialog = document.getElementById('documentDialog');
const securityDialog = document.getElementById('securityDialog');

function persist() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state.data));
  updateWorkspaceLabel();
}

function currentUser() {
  return state.data.users.find((u) => u.id === state.currentUserId) || null;
}

function currentRole() {
  const user = currentUser();
  return user ? ROLE_DEFINITIONS[user.role] : null;
}

function can(permission) {
  const role = currentRole();
  return Boolean(role && role.permissions.includes(permission));
}

function updateWorkspaceLabel() {
  const folders = state.data.linkedFolders || [];
  workspaceLabel.textContent = folders.length ? `${folders.length} carpeta${folders.length === 1 ? '' : 's'} vinculada${folders.length === 1 ? '' : 's'}` : 'Sin carpeta vinculada';
  workspaceLabel.title = folders.join('\n');
}

function updateProfileHeader() {
  const user = currentUser();
  if (!user) return;
  document.getElementById('profileAvatar').textContent = initials(user.name);
  document.getElementById('profileName').textContent = user.name;
  document.getElementById('profileRole').textContent = ROLE_DEFINITIONS[user.role].label;
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[character]));
}

function normalize(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function matchesQuery(value) {
  return !state.query || normalize(value).includes(normalize(state.query));
}

const DOCUMENT_CATEGORIES = ['General', 'Escritos', 'Resoluciones', 'Contratos', 'Identificaciones', 'Pruebas', 'Cálculos', 'Notificaciones', 'Evidencias', 'Otros'];
const DOCUMENT_TYPES = [
  ['pdf', 'PDF'], ['doc', 'Word'], ['docx', 'Word'], ['xls', 'Excel'], ['xlsx', 'Excel'],
  ['ppt', 'PowerPoint'], ['pptx', 'PowerPoint'], ['txt', 'Texto'], ['csv', 'CSV'], ['png', 'Imagen'],
  ['jpg', 'Imagen'], ['jpeg', 'Imagen'], ['gif', 'Imagen'], ['webp', 'Imagen'], ['zip', 'Comprimido'], ['rar', 'Comprimido']
];

function selectedDocuments() {
  return state.data.documents.filter((item) => state.selectedDocumentIds.has(item.id));
}

function pruneSelections() {
  const validDocs = new Set(state.data.documents.map((item) => item.id));
  state.selectedDocumentIds.forEach((id) => { if (!validDocs.has(id)) state.selectedDocumentIds.delete(id); });
  const validFolders = new Set(state.data.linkedFolders || []);
  state.selectedFolderPaths.forEach((path) => { if (!validFolders.has(path)) state.selectedFolderPaths.delete(path); });
}

function documentMatchesFilters(item) {
  const f = state.documentFilters;
  const ext = normalize(item.extension);
  if (f.type && ext !== f.type) return false;
  if (f.category && normalize(item.category) !== normalize(f.category)) return false;
  if (f.clientId && item.clientId !== f.clientId) return false;
  if (f.caseId && item.caseId !== f.caseId) return false;
  if (f.status && normalize(item.status) !== normalize(f.status)) return false;
  if (f.favorite && Boolean(item.favorite) !== (f.favorite === 'true')) return false;
  if (f.tag && !(Array.isArray(item.tags) && item.tags.some((tag) => normalize(tag).includes(normalize(f.tag))))) return false;
  const rawDate = item.modifiedAt ? new Date(item.modifiedAt) : null;
  if (f.from && rawDate && rawDate < new Date(f.from + 'T00:00:00')) return false;
  if (f.to && rawDate && rawDate > new Date(f.to + 'T23:59:59')) return false;
  return true;
}

function recordCaseHistory(caseItem, action, detail) {
  caseItem.history = Array.isArray(caseItem.history) ? caseItem.history : [];
  caseItem.history.unshift({ id: Date.now(), at: new Date().toISOString(), user: currentUser()?.name || 'Sistema', action, detail });
  caseItem.history = caseItem.history.slice(0, 50);
}

function recordProcedureHistory(procedure, action, detail) {
  procedure.history = Array.isArray(procedure.history) ? procedure.history : [];
  procedure.history.unshift({ id: Date.now(), at: new Date().toISOString(), user: currentUser()?.name || 'Sistema', action, detail });
  procedure.history = procedure.history.slice(0, 50);
}

function findClient(id) { return state.data.clients.find((client) => client.id === id); }
function findCase(id) { return state.data.cases.find((item) => item.id === id); }
function findUser(id) { return state.data.users.find((item) => item.id === id); }
function clientName(id) { const item = findClient(id); return item ? item.name : 'Sin asignar'; }
function caseNumber(id) { const item = findCase(id); return item ? item.number : 'Sin expediente'; }
function initials(name) { return String(name || 'S').split(/\s+/).filter(Boolean).map((word) => word[0]).slice(0, 2).join('').toUpperCase(); }

function formatBytes(bytes) {
  if (!bytes) return '0 KB';
  const units = ['B', 'KB', 'MB', 'GB'];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return new Intl.NumberFormat('es-SV', { maximumFractionDigits: index ? 1 : 0 }).format(bytes / (1024 ** index)) + ' ' + units[index];
}

function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return escapeHTML(value);
  return new Intl.DateTimeFormat('es-SV', { day: '2-digit', month: 'short', year: 'numeric' }).format(date).replace('.', '');
}

function badgeClass(status) {
  const text = normalize(status);
  if (text.includes('inactivo') || text.includes('no disponible')) return 'inactive';
  if (text.includes('activo') || text.includes('tramite') || text.includes('proceso') || text.includes('programado') || text.includes('disponible')) return 'active';
  if (text.includes('revision') || text.includes('pendiente') || text.includes('actualizado')) return 'review';
  if (text.includes('audiencia')) return 'hearing';
  if (text.includes('vencido')) return 'overdue';
  return 'closed';
}

function fileClass(item) {
  const ext = normalize(item.extension);
  if (ext === 'pdf') return 'pdf';
  if (['doc', 'docx', 'odt'].includes(ext)) return 'documento';
  if (['xls', 'xlsx', 'csv'].includes(ext)) return 'hoja-de-calculo';
  if (['ppt', 'pptx'].includes(ext)) return 'presentacion';
  if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(ext)) return 'imagen';
  return 'archivo';
}

function documentStatusClass(status) {
  return badgeClass(status);
}

function pageHead(title, description, actionMarkup = '') {
  return `<section class="page-head"><div><p class="eyebrow">GESTIÓN JURÍDICA</p><h1>${title}</h1><p>${description}</p></div>${actionMarkup}</section>`;
}

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastElement.classList.remove('show'), 3300);
}

function audit(action, detail) {
  const user = currentUser();
  state.data.audit.unshift({ id: Date.now(), at: new Date().toISOString(), user: user ? user.name : 'Sistema', action, detail });
  state.data.audit = state.data.audit.slice(0, 100);
}

function recordActivity(icon, text, detail) {
  state.data.activity.unshift({ icon, text, detail, time: 'Ahora' });
  state.data.activity = state.data.activity.slice(0, 8);
}

function openView(view) {
  if (!can(view)) return showToast('Tu rol no tiene permisos para acceder a este módulo.');
  state.view = view;
  state.query = '';
  globalSearch.value = '';
  render();
}

function renderDashboard() {
  const activeCases = state.data.cases.filter((item) => item.status !== 'Concluido').length;
  const pending = state.data.procedures.filter((item) => item.status !== 'Finalizado').length;
  const docsByExt = state.data.documents.reduce((acc, doc) => { acc[doc.extension] = (acc[doc.extension] || 0) + 1; return acc; }, {});
  const totalDocs = state.data.documents.length || 1;
  const pdfPct = Math.round(((docsByExt.pdf || 0) / totalDocs) * 100);
  const officePct = Math.round(((docsByExt.doc || 0) + (docsByExt.docx || 0) + (docsByExt.xls || 0) + (docsByExt.xlsx || 0)) / totalDocs * 100);
  const otherPct = Math.max(0, 100 - pdfPct - officePct);
  return pageHead('Panel principal', 'Resumen operativo de clientes, expedientes, trámites y documentos.', `<button class="button secondary" data-action="check-updates">↻ Buscar actualizaciones</button>`) +
    `<section class="stats"><article class="stat"><i>♧</i><div><span>Clientes</span><strong>${state.data.clients.length}</strong><small><b>${state.data.clients.filter((x) => x.status === 'Activo').length}</b> activos</small></div></article><article class="stat"><i>▣</i><div><span>Expedientes activos</span><strong>${activeCases}</strong><small><b>${state.data.cases.length}</b> registrados</small></div></article><article class="stat"><i>▧</i><div><span>Documentos</span><strong>${state.data.documents.length}</strong><small><b>${state.data.documents.filter((x) => x.status !== 'No disponible').length}</b> disponibles</small></div></article><article class="stat"><i>▤</i><div><span>Trámites pendientes</span><strong>${pending}</strong><small><b>${state.data.procedures.filter((x) => x.status === 'Pendiente').length}</b> requieren atención</small></div></article></section>` +
    `<section class="dashboard-grid"><article class="panel"><div class="panel-head"><div><h2>Actividad reciente</h2><p>Últimas acciones realizadas en el sistema.</p></div><button class="link-button" data-view-link="reports">Ver reportes</button></div><div class="activity">${state.data.activity.map((item) => `<div class="activity-row"><span class="activity-icon">${item.icon}</span><div><strong>${escapeHTML(item.text)}</strong><small>${escapeHTML(item.detail)}</small></div><time>${escapeHTML(item.time)}</time></div>`).join('')}</div></article><article class="panel"><div class="panel-head"><div><h2>Documentos por tipo</h2><p>Distribución del catálogo actual.</p></div></div><div class="donut-wrap"><div class="donut" style="background:conic-gradient(#1261e7 0 ${pdfPct}%,#37b788 ${pdfPct}% ${pdfPct + officePct}%,#8a67d7 ${pdfPct + officePct}% 100%)"><strong>${state.data.documents.length}</strong><span>Documentos</span></div><div class="legend"><span><i></i><small>PDF</small>${pdfPct}%</span><span><i></i><small>Word / Excel</small>${officePct}%</span><span><i></i><small>Otros</small>${otherPct}%</span></div></div></article></section>`;
}

function renderClients() {
  if (!can('clients')) return accessDenied();
  const clients = state.data.clients.filter((client) => matchesQuery(`${client.name} ${client.dni} ${client.email}`));
  const rows = clients.map((client) => {
    const caseCount = state.data.cases.filter((item) => item.clientId === client.id).length;
    const actions = can('clients') ? `<button class="table-action" data-action="edit-client" data-id="${client.id}" title="Editar">✎</button><button class="table-action" data-action="toggle-client" data-id="${client.id}" title="${client.status === 'Activo' ? 'Desactivar' : 'Activar'}">${client.status === 'Activo' ? '⏻' : '✓'}</button>` : '';
    return `<tr><td><span class="mini-avatar">${initials(client.name)}</span><span class="name-cell">${escapeHTML(client.name)}<small>${escapeHTML(client.dni)}</small></span></td><td>${escapeHTML(client.phone)}</td><td>${escapeHTML(client.email)}</td><td><span class="identifier">${caseCount} expediente${caseCount === 1 ? '' : 's'}</span></td><td><span class="badge ${badgeClass(client.status)}">${escapeHTML(client.status)}</span></td><td><div class="action-row">${actions}</div></td></tr>`;
  }).join('');
  return pageHead('Clientes', 'Administra la información de los clientes del despacho.', can('clients') ? `<button class="button primary" data-action="new-client">＋ Nuevo cliente</button>` : '') + `<article class="panel list-panel"><div class="filter-bar"><input id="pageFilter" value="${escapeHTML(state.query)}" placeholder="Buscar por nombre, documento o correo..."><button data-action="clear-search">Limpiar</button></div><div class="table-wrap"><table><thead><tr><th>Cliente</th><th>Teléfono</th><th>Correo</th><th>Expedientes</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>${rows || `<tr><td colspan="6"><div class="empty-card"><h2>Sin resultados</h2><p>No hay clientes que coincidan con la búsqueda.</p></div></td></tr>`}</tbody></table></div></article>`;
}

function renderCases() {
  if (!can('cases')) return accessDenied();
  const items = state.data.cases.filter((item) => matchesQuery(`${item.number} ${item.subject} ${clientName(item.clientId)} ${item.attorney}`));
  const rows = items.map((item) => `<tr><td><span class="identifier">${escapeHTML(item.number)}</span></td><td><span class="name-cell">${escapeHTML(item.subject)}<small>${escapeHTML(item.attorney)}</small></span></td><td>${escapeHTML(clientName(item.clientId))}</td><td>${formatDate(item.date)}</td><td><span class="badge ${badgeClass(item.status)}">${escapeHTML(item.status)}</span></td><td><div class="action-row"><button class="table-action" data-action="edit-case" data-id="${item.id}" title="Editar">✎</button><button class="table-action" data-action="view-case" data-id="${item.id}" title="Consultar">⌕</button></div></td></tr>`).join('');
  return pageHead('Expedientes', 'Crea y consulta expedientes jurídicos asociados con clientes.', `<button class="button primary" data-action="new-case">＋ Nuevo expediente</button>`) + `<article class="panel list-panel"><div class="filter-bar"><input id="pageFilter" value="${escapeHTML(state.query)}" placeholder="Buscar por número, asunto o cliente..."><button data-action="clear-search">Limpiar</button></div><div class="table-wrap"><table><thead><tr><th>Número</th><th>Asunto / Responsable</th><th>Cliente</th><th>Fecha</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>${rows}</tbody></table></div></article>`;
}

function renderProcedures() {
  if (!can('procedures')) return accessDenied();
  const items = state.data.procedures.filter((item) => matchesQuery(`${item.name} ${item.owner} ${caseNumber(item.caseId)} ${item.status}`));
  const rows = items.map((item) => {
    const dueState = dueStatus(item);
    return `<tr><td><span class="name-cell">${escapeHTML(item.name)}</span></td><td><span class="identifier">${escapeHTML(caseNumber(item.caseId))}</span></td><td>${escapeHTML(item.owner)}</td><td>${formatDate(item.due)} ${dueState ? `<span class="badge ${dueState.class}">${dueState.label}</span>` : ''}</td><td><span class="badge ${badgeClass(item.status)}">${escapeHTML(item.status)}</span></td><td><div class="action-row"><button class="table-action" data-action="edit-procedure" data-id="${item.id}" title="Editar">✎</button></div></td></tr>`;
  }).join('');
  return pageHead('Trámites', 'Registra, organiza y da seguimiento a los trámites de cada expediente.', `<button class="button primary" data-action="new-procedure">＋ Nuevo trámite</button>`) + `<article class="panel list-panel"><div class="filter-bar"><input id="pageFilter" value="${escapeHTML(state.query)}" placeholder="Buscar trámite, expediente o responsable..."><button data-action="clear-search">Limpiar</button></div><div class="table-wrap"><table><thead><tr><th>Trámite</th><th>Expediente</th><th>Responsable</th><th>Fecha límite</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>${rows}</tbody></table></div></article>`;
}

function dueStatus(item) { const due = new Date(item.due + 'T23:59:59'); if (item.status === 'Finalizado' || Number.isNaN(due.getTime())) return null; const diff = Math.ceil((due - new Date()) / 86400000); if (diff < 0) return { label: 'Vencido', class: 'overdue' }; if (diff <= 7) return { label: 'Próximo', class: 'review' }; return { label: 'En plazo', class: 'active' }; }



function renderDocuments() {
  if (!can('documents')) return accessDenied();
  pruneSelections();
  const f = state.documentFilters;
  const documents = state.data.documents.filter((item) => documentMatchesFilters(item) && matchesQuery(`${item.name} ${item.extension} ${item.category} ${clientName(item.clientId)} ${caseNumber(item.caseId)} ${item.status} ${item.sourceWorkspace || ''}`));
  const folders = state.data.linkedFolders || [];
  const selectedCount = selectedDocuments().length;
  const typeOptions = `<option value="">Todos los tipos</option>${DOCUMENT_TYPES.filter(([ext], i, arr) => i === arr.findIndex(([e]) => e === ext)).map(([ext, label]) => `<option value="${ext}"${f.type === ext ? ' selected' : ''}>${label} (${ext.toUpperCase()})</option>`).join('')}`;
  const categoryOptions = `<option value="">Todas las categorías</option>${DOCUMENT_CATEGORIES.map((cat) => `<option${normalize(f.category) === normalize(cat) ? ' selected' : ''}>${escapeHTML(cat)}</option>`).join('')}`;
  const statusOptions = `<option value="">Todos los estados</option>${['Disponible', 'Actualizado', 'Nuevo', 'No disponible'].map((st) => `<option${normalize(f.status) === normalize(st) ? ' selected' : ''}>${st}</option>`).join('')}`;
  const favoriteOptions = `<option value="">Favoritos: todos</option><option value="true"${f.favorite === 'true' ? ' selected' : ''}>Solo favoritos</option><option value="false"${f.favorite === 'false' ? ' selected' : ''}>No favoritos</option>`;
  const clientOptions = `<option value="">Todos los clientes</option>${state.data.clients.map((c) => `<option value="${c.id}"${f.clientId === c.id ? ' selected' : ''}>${escapeHTML(c.name)}</option>`).join('')}`;
  const caseOptions = `<option value="">Todos los expedientes</option>${state.data.cases.map((c) => `<option value="${c.id}"${f.caseId === c.id ? ' selected' : ''}>${escapeHTML(c.number)}</option>`).join('')}`;
  const rows = documents.map((item) => {
    const selected = state.selectedDocumentIds.has(item.id) ? ' checked' : '';
    const version = Number(item.version || 1);
    return `<tr><td><input type="checkbox" class="doc-select" data-doc-check value="${escapeHTML(item.id)}"${selected}><span class="file-icon ${fileClass(item)}">${escapeHTML(item.extension.toUpperCase())}</span><span class="name-cell">${escapeHTML(item.name)}<small>${escapeHTML(item.filePath || 'Documento de demostración')} · v${version}</small></span></td><td>${escapeHTML(item.category || 'General')} ${item.favorite ? '<span class="favorite-mark" title="Favorito">★</span>' : ''}<small class="tag-list">${escapeHTML((Array.isArray(item.tags) ? item.tags : []).join(' · '))}</small></td><td>${escapeHTML(clientName(item.clientId))}</td><td><span class="identifier">${escapeHTML(caseNumber(item.caseId))}</span></td><td>${formatDate(item.modifiedAt)}</td><td>${formatBytes(item.size)}</td><td><span class="badge ${documentStatusClass(item.status)}">${escapeHTML(item.status || 'Nuevo')}</span></td><td><div class="action-row"><button class="table-action" data-action="open-document" data-id="${item.id}" title="Abrir">↗</button>${item.extension === 'pdf' && item.filePath ? `<button class="table-action" data-action="preview-document" data-id="${item.id}" title="Vista previa PDF">▣</button>` : ''}<button class="table-action" data-action="reveal-document" data-id="${item.id}" title="Mostrar ubicación">⌖</button><button class="table-action" data-action="download-document" data-id="${item.id}" title="Guardar copia">↓</button><button class="table-action" data-action="refresh-document" data-id="${item.id}" title="Actualizar versión">⟳</button><button class="table-action" data-action="toggle-favorite-document" data-id="${item.id}" title="${item.favorite ? 'Quitar de favoritos' : 'Marcar como favorito'}">${item.favorite ? '★' : '☆'}</button><button class="table-action" data-action="edit-document" data-id="${item.id}" title="Clasificar y etiquetar">✎</button><button class="table-action" data-action="remove-document" data-id="${item.id}" title="Quitar del catálogo">×</button></div></td></tr>`;
  }).join('');
  const folderList = folders.map((folder) => `<div class="folder-row"><input type="checkbox" data-folder-check value="${escapeHTML(folder)}"${state.selectedFolderPaths.has(folder) ? ' checked' : ''}><span><strong>${escapeHTML(pathTail(folder))}</strong><small>${escapeHTML(folder)} · ${state.data.documents.filter((d) => d.sourceWorkspace === folder).length} documentos</small></span><button type="button" class="table-action" data-action="disconnect-folder" data-id="${escapeHTML(folder)}" title="Desconectar carpeta">×</button></div>`).join('') || '<div class="detail-note">Sin carpetas vinculadas.</div>';
  return pageHead('Documentos', 'Gestión documental jurídica con filtros, selección múltiple y operaciones no destructivas.', `<div class="doc-actions"><button class="button secondary" data-action="choose-folder">＋ Conectar carpeta</button><button class="button primary" data-action="register-files">＋ Registrar archivos</button></div>`) +
    `<div class="folder-banner"><div><strong>Carpetas documentales</strong><div class="folder-list folder-list-detailed">${folderList}</div></div><div class="doc-actions"><button class="button secondary" data-action="rescan-all">↻ Actualizar</button><button class="button secondary" data-action="disconnect-selected-folders">Desconectar seleccionadas</button><button class="button secondary" data-action="clear-catalog">Vaciar catálogo</button><button class="button danger" data-action="disconnect-all">Desconectar todas</button></div></div>` +
    `<article class="panel list-panel"><div class="doc-toolbar"><div class="filter-bar"><input id="pageFilter" value="${escapeHTML(state.query)}" placeholder="Buscar por nombre, cliente, expediente, contenido registrado o ruta..."><button data-action="clear-search">Limpiar</button></div><div class="doc-filter-grid"><select id="docFilterType">${typeOptions}</select><select id="docFilterCategory">${categoryOptions}</select><select id="docFilterClient">${clientOptions}</select><select id="docFilterCase">${caseOptions}</select><select id="docFilterStatus">${statusOptions}</select><select id="docFilterFavorite">${favoriteOptions}</select><input id="docFilterTag" value="${escapeHTML(f.tag)}" placeholder="Etiqueta"><input id="docFilterFrom" type="date" value="${escapeHTML(f.from)}" title="Fecha desde"><input id="docFilterTo" type="date" value="${escapeHTML(f.to)}" title="Fecha hasta"><button class="button secondary" data-action="clear-doc-filters">Limpiar filtros</button></div><div class="bulk-toolbar"><label><input type="checkbox" data-doc-select-all ${documents.length && documents.every((d) => state.selectedDocumentIds.has(d.id)) ? 'checked' : ''}> Seleccionar todos</label><span>${selectedCount} seleccionado${selectedCount === 1 ? '' : 's'}</span><div class="doc-actions"><button class="button secondary" data-action="bulk-classify" ${selectedCount ? '' : 'disabled'}>Categorizar</button><button class="button secondary" data-action="bulk-associate" ${selectedCount ? '' : 'disabled'}>Asociar</button><button class="button secondary" data-action="bulk-download" ${selectedCount ? '' : 'disabled'}>Guardar copias</button><button class="button danger" data-action="remove-selected" ${selectedCount ? '' : 'disabled'}>Quitar del catálogo</button><button class="button secondary" data-action="clear-document-selection">Deseleccionar</button><button class="button secondary" data-action="view-trash">Papelera</button></div></div></div><div class="table-wrap"><table><thead><tr><th>Documento</th><th>Categoría</th><th>Cliente</th><th>Expediente</th><th>Fecha</th><th>Tamaño</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>${rows || `<tr><td colspan="8"><div class="empty-card"><i>▧</i><h2>Sin resultados</h2><p>No hay documentos que coincidan con los filtros.</p></div></td></tr>`}</tbody></table></div></article>`;
}

function pathTail(value) {
  return String(value || '').split(/[/\\]/).filter(Boolean).pop() || value;
}

function renderTrash() {
  if (!can('documents')) return accessDenied();
  const items = state.data.trash.filter((item) => matchesQuery(`${item.name} ${item.category} ${item.filePath || ''}`));
  const rows = items.map((item) => `<tr><td>${escapeHTML(item.name)}</td><td>${escapeHTML(item.category || 'General')}</td><td>${escapeHTML(item.filePath || 'Sin ruta')}</td><td>${formatDate(item.removedAt)}</td><td>${escapeHTML(item.removedBy || 'Sistema')}</td><td><div class="action-row"><button class="button secondary" data-action="restore-trash" data-id="${item.id}">Restaurar</button><button class="table-action" data-action="purge-trash" data-id="${item.id}" title="Quitar del catálogo definitivamente">×</button></div></td></tr>`).join('');
  return pageHead('Papelera documental', 'Recupera registros retirados del catálogo sin eliminar los archivos originales.', `<button class="button secondary" data-action="return-documents">← Documentos</button>`) + `<article class="panel list-panel"><div class="filter-bar"><input id="pageFilter" value="${escapeHTML(state.query)}" placeholder="Buscar en la papelera..."><button data-action="clear-search">Limpiar</button></div><div class="table-wrap"><table><thead><tr><th>Documento</th><th>Categoría</th><th>Ruta</th><th>Retirado</th><th>Usuario</th><th>Acciones</th></tr></thead><tbody>${rows || '<tr><td colspan="6"><div class="empty-card"><h2>Papelera vacía</h2><p>No hay registros para recuperar.</p></div></td></tr>'}</tbody></table></div></article>`;
}

function renderAudit() {
  if (!can('audit')) return accessDenied();
  const rows = state.data.audit.filter((item) => matchesQuery(`${item.user} ${item.action} ${item.detail}`)).map((item) => `<tr><td>${formatDate(item.at)}</td><td>${escapeHTML(item.user)}</td><td>${escapeHTML(item.action)}</td><td>${escapeHTML(item.detail)}</td></tr>`).join('');
  return pageHead('Auditoría', 'Registro de acciones administrativas y operativas del sistema.') + `<article class="panel list-panel"><div class="filter-bar"><input id="pageFilter" value="${escapeHTML(state.query)}" placeholder="Buscar usuario, acción o detalle..."><button data-action="clear-search">Limpiar</button></div><div class="table-wrap"><table><thead><tr><th>Fecha</th><th>Usuario</th><th>Acción</th><th>Detalle</th></tr></thead><tbody>${rows || '<tr><td colspan="4">No hay registros.</td></tr>'}</tbody></table></div></article>`;
}

function renderUsers() {
  if (!can('users')) return accessDenied();
  const users = state.data.users.filter((user) => matchesQuery(`${user.name} ${user.email} ${ROLE_DEFINITIONS[user.role].label} ${user.status}`));
  const rows = users.map((user) => `<tr><td><span class="mini-avatar">${initials(user.name)}</span><span class="name-cell">${escapeHTML(user.name)}<small>${escapeHTML(user.email)}</small></span></td><td>${escapeHTML(ROLE_DEFINITIONS[user.role].label)}</td><td><span class="badge ${badgeClass(user.status)}">${escapeHTML(user.status)}</span></td><td>${formatDate(user.lastAccess)}</td><td><div class="action-row"><button class="table-action" data-action="edit-user" data-id="${user.id}" title="Editar">✎</button><button class="table-action" data-action="toggle-user" data-id="${user.id}" title="Activar / desactivar">⏻</button>${user.id !== state.currentUserId ? `<button class="table-action" data-action="delete-user" data-id="${user.id}" title="Eliminar">×</button>` : ''}</div></td></tr>`).join('');
  return pageHead('Usuarios', 'Administra cuentas locales, estados y roles del sistema.', `<button class="button primary" data-action="new-user">＋ Nuevo usuario</button>`) + `<article class="panel list-panel"><div class="filter-bar"><input id="pageFilter" value="${escapeHTML(state.query)}" placeholder="Buscar usuario, correo o rol..."><button data-action="clear-search">Limpiar</button></div><div class="table-wrap"><table><thead><tr><th>Usuario</th><th>Rol</th><th>Estado</th><th>Último acceso</th><th>Acciones</th></tr></thead><tbody>${rows}</tbody></table></div></article>`;
}

function renderReports() {
  if (!can('reports')) return accessDenied();
  const totalSize = state.data.documents.reduce((sum, doc) => sum + Number(doc.size || 0), 0);
  const overdue = state.data.procedures.filter((item) => new Date(item.due) < new Date() && item.status !== 'Finalizado');
  const byCategory = state.data.documents.reduce((acc, doc) => { const key = doc.category || 'General'; acc[key] = (acc[key] || 0) + 1; return acc; }, {});
  const categoryRows = Object.keys(byCategory).sort().map((key) => `<tr><td>${escapeHTML(key)}</td><td>${byCategory[key]}</td></tr>`).join('');
  const overdueRows = overdue.map((item) => `<tr><td>${escapeHTML(item.name)}</td><td>${escapeHTML(caseNumber(item.caseId))}</td><td>${formatDate(item.due)}</td><td><span class="badge overdue">Vencido</span></td></tr>`).join('') || '<tr><td colspan="4">No hay trámites vencidos.</td></tr>';
  return pageHead('Reportes', 'Indicadores operativos y exportación de información del sistema.', `<div class="doc-actions"><button class="button secondary" data-action="export-report-csv">Exportar CSV</button><button class="button primary" data-action="backup-data">Generar respaldo</button></div>`) + `<section class="stats"><article class="stat"><i>♧</i><div><span>Clientes</span><strong>${state.data.clients.length}</strong><small>${state.data.clients.filter((x) => x.status === 'Activo').length} activos</small></div></article><article class="stat"><i>▣</i><div><span>Expedientes</span><strong>${state.data.cases.length}</strong><small>${state.data.cases.filter((x) => x.status !== 'Concluido').length} abiertos</small></div></article><article class="stat"><i>▧</i><div><span>Espacio documental catalogado</span><strong>${formatBytes(totalSize)}</strong><small>${state.data.documents.length} registros</small></div></article><article class="stat"><i>!</i><div><span>Alertas de trámite</span><strong>${overdue.length}</strong><small>requieren seguimiento</small></div></article></section><section class="dashboard-grid"><article class="panel list-panel"><div class="panel-head"><div><h2>Documentos por categoría</h2><p>Distribución actual del catálogo.</p></div></div><div class="table-wrap"><table><thead><tr><th>Categoría</th><th>Cantidad</th></tr></thead><tbody>${categoryRows || '<tr><td colspan="2">Sin documentos registrados.</td></tr>'}</tbody></table></div></article><article class="panel list-panel"><div class="panel-head"><div><h2>Trámites que requieren atención</h2><p>Fechas vencidas o próximas.</p></div></div><div class="table-wrap"><table><thead><tr><th>Trámite</th><th>Expediente</th><th>Fecha</th><th>Estado</th></tr></thead><tbody>${overdueRows}</tbody></table></div></article></section>`;
}

function renderSettings() {
  if (!can('settings')) return accessDenied();
  const settings = state.data.settings;
  const roles = Object.entries(ROLE_DEFINITIONS).map(([id, role]) => `<tr><td>${role.label}</td><td>${role.permissions.map((p) => `<span class="permission-chip">${escapeHTML(p)}</span>`).join('')}</td></tr>`).join('');
  const folders = (state.data.linkedFolders || []).map((folder) => `<li><span><strong>${escapeHTML(pathTail(folder))}</strong><small>${escapeHTML(folder)}</small></span><button class="table-action" data-action="disconnect-folder" data-id="${escapeHTML(folder)}" title="Desconectar">×</button></li>`).join('') || '<li>Sin carpetas vinculadas.</li>';
  const update = state.updateStatus || { currentVersion: VERSION_LABEL, state: 'idle' };
  return pageHead('Configuración', 'Controla la información institucional, seguridad local, almacenamiento y actualizaciones.', `<button class="button primary" data-action="save-settings">Guardar configuración</button>`) + `<div class="settings-grid"><article class="panel settings-card"><div class="panel-head"><div><h2>Perfil del sistema</h2><p>Información de referencia del despacho.</p></div></div><div class="form-grid inline-fields"><label class="field full">Nombre del despacho<input name="setting-organizationName" value="${escapeHTML(settings.organizationName)}"></label><label class="field">Correo<input name="setting-email" type="email" value="${escapeHTML(settings.email)}"></label><label class="field">Teléfono<input name="setting-phone" value="${escapeHTML(settings.phone)}"></label><label class="field full">Dirección<input name="setting-address" value="${escapeHTML(settings.address)}"></label></div></article><article class="panel settings-card"><div class="panel-head"><div><h2>Seguridad</h2><p>Sesión actual y credenciales locales.</p></div></div><div class="security-summary"><div><strong>${escapeHTML(currentUser().name)}</strong><span>${escapeHTML(ROLE_DEFINITIONS[currentUser().role].label)}</span></div><button class="button secondary" data-action="change-password">Cambiar contraseña</button></div><div class="security-note">Las cuentas y permisos se almacenan localmente para el prototipo. Las operaciones administrativas quedan registradas en la bitácora de auditoría.</div></article><article class="panel settings-card"><div class="panel-head"><div><h2>Carpetas documentales</h2><p>Desconexión y actualización sin borrar archivos físicos.</p></div></div><ul class="folder-settings-list">${folders}</ul><div class="doc-actions"><button class="button secondary" data-action="choose-folder">Conectar carpeta</button><button class="button secondary" data-action="rescan-all">Actualizar catálogo</button><button class="button secondary" data-action="disconnect-selected-folders">Desconectar seleccionadas</button><button class="button secondary" data-action="clear-catalog">Vaciar catálogo</button><button class="button danger" data-action="disconnect-all">Desconectar todas</button></div></article><article class="panel settings-card"><div class="panel-head"><div><h2>Actualizaciones</h2><p>Distribución mediante GitHub Releases.</p></div></div><div class="update-card"><div><strong>Versión instalada: ${escapeHTML(update.currentVersion || VERSION_LABEL)}</strong><span class="badge ${update.state === 'up-to-date' ? 'active' : update.state === 'available' || update.state === 'downloaded' ? 'review' : 'closed'}">${escapeHTML(updateLabel(update.state))}</span></div><button class="button secondary" data-action="check-updates">Buscar actualizaciones</button></div></article><article class="panel settings-card"><div class="panel-head"><div><h2>Respaldo de datos</h2><p>Exporta o restaura el catálogo y la configuración local.</p></div></div><div class="doc-actions"><button class="button secondary" data-action="backup-data">Exportar respaldo JSON</button><button class="button secondary" data-action="restore-data">Restaurar respaldo</button><button class="button secondary" data-action="view-audit">Ver auditoría</button></div></article></div><article class="panel settings-card roles-panel"><div class="panel-head"><div><h2>Roles y permisos</h2><p>Matriz de referencia para el control de acceso.</p></div></div><div class="table-wrap"><table><thead><tr><th>Rol</th><th>Permisos principales</th></tr></thead><tbody>${roles}</tbody></table></div></article>`;
}

function renderComingSoon(view) { return accessDenied(`El módulo ${escapeHTML(view)} todavía no está disponible para este rol.`); }
function accessDenied(message = 'Tu cuenta no tiene permisos para acceder a esta función.') { return `<section class="empty-card access-card"><i>🔒</i><h2>Acceso restringido</h2><p>${escapeHTML(message)}</p></section>`; }
function updateLabel(stateName) { return updateLabelMap[stateName] || 'Listo para comprobar'; }
const updateLabelMap = { idle: 'Listo para comprobar', checking: 'Comprobando…', available: 'Nueva versión disponible', downloading: 'Descargando actualización…', downloaded: 'Actualización lista', 'up-to-date': 'Aplicación actualizada', error: 'No disponible', development: 'Modo desarrollo' };

function render() {
  if (!currentUser()) return showLogin();
  const renderers = { dashboard: renderDashboard, clients: renderClients, cases: renderCases, procedures: renderProcedures, documents: renderDocuments, trash: renderTrash, users: renderUsers, reports: renderReports, settings: renderSettings, audit: renderAudit };
  appView.innerHTML = (renderers[state.view] || renderComingSoon)(state.view);
  document.querySelectorAll('.nav-item').forEach((item) => {
    const allowed = can(item.dataset.view);
    item.classList.toggle('active', item.dataset.view === state.view);
    item.classList.toggle('nav-disabled', !allowed);
    item.disabled = !allowed;
  });
  updateWorkspaceLabel();
  updateProfileHeader();
}

function showLogin() {
  loginScreen.classList.remove('hidden');
  appShell.classList.add('hidden');
  loginForm.reset();
  document.getElementById('rememberSession').checked = true;
  loginError.textContent = '';
}

function showApp() {
  loginScreen.classList.add('hidden');
  appShell.classList.remove('hidden');
  updateProfileHeader();
  updateWorkspaceLabel();
  render();
}

async function hashPassword(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function login(event) {
  event.preventDefault();
  const email = normalize(document.getElementById('loginEmail').value.trim());
  const password = document.getElementById('loginPassword').value;
  const user = state.data.users.find((item) => normalize(item.email) === email);
  if (!user || user.status !== 'Activo') {
    loginError.textContent = 'La cuenta no existe o está desactivada.';
    return;
  }
  const hash = await hashPassword(password);
  if (hash !== user.passwordHash) {
    loginError.textContent = 'Las credenciales no son correctas.';
    return;
  }
  state.currentUserId = user.id;
  user.lastAccess = new Date().toISOString();
  audit('Inicio de sesión', `${user.name} inició sesión.`);
  persist();
  if (document.getElementById('rememberSession').checked) {
    localStorage.setItem(SESSION_KEY, user.id);
    sessionStorage.removeItem(SESSION_KEY);
  } else {
    sessionStorage.setItem(SESSION_KEY, user.id);
    localStorage.removeItem(SESSION_KEY);
  }
  showApp();
}

function logout() {
  audit('Cierre de sesión', `${currentUser().name} cerró sesión.`);
  persist();
  state.currentUserId = null;
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  showLogin();
}

function optionList(items, selectedId, label) {
  const valueLabel = label === 'cliente' ? (item) => item.name : (item) => item.number;
  return `<option value="">Sin ${label}</option>${items.map((item) => `<option value="${item.id}"${item.id === selectedId ? ' selected' : ''}>${escapeHTML(valueLabel(item))}</option>`).join('')}`;
}

function showCaseDetails(identifier) {
  const item = findCase(identifier);
  if (!item) return;
  const docs = state.data.documents.filter((doc) => doc.caseId === item.id);
  const procedures = state.data.procedures.filter((proc) => proc.caseId === item.id);
  const history = (item.history || []).map((h) => `<li><strong>${formatDate(h.at)}</strong> · ${escapeHTML(h.action)} · ${escapeHTML(h.detail)}</li>`).join('') || '<li>Sin movimientos registrados.</li>';
  document.getElementById('dialogContent').innerHTML = `<p class="dialog-eyebrow">EXPEDIENTE JURÍDICO</p><h2>${escapeHTML(item.number)}</h2><p>${escapeHTML(item.subject)}</p><div class="form-grid"><div class="detail-note"><strong>Cliente</strong><span>${escapeHTML(clientName(item.clientId))}</span></div><div class="detail-note"><strong>Responsable</strong><span>${escapeHTML(item.attorney)}</span></div><div class="detail-note"><strong>Estado</strong><span>${escapeHTML(item.status)}</span></div><div class="detail-note"><strong>Fecha de apertura</strong><span>${formatDate(item.date)}</span></div><div class="detail-note full"><strong>Documentos</strong><span>${docs.length} documento(s) asociado(s)</span></div><div class="detail-note full"><strong>Trámites</strong><span>${procedures.length} trámite(s) asociado(s)</span></div></div><div class="detail-note full"><strong>Línea de tiempo</strong><ul class="mini-history">${history}</ul></div><div class="dialog-actions"><button type="button" class="button secondary" data-action="close-entity">Cerrar</button><button type="button" class="button primary" data-action="edit-case" data-id="${item.id}">Editar expediente</button></div>`;
  entityDialog.showModal();
}

function showEntityDialog(type, identifier) {
  if (entityDialog.open) entityDialog.close();
  const existing = type === 'client' ? findClient(identifier) : type === 'case' ? findCase(identifier) : state.data.procedures.find((item) => item.id === identifier);
  const isEdit = Boolean(existing);
  let title = '', description = '', fields = '';
  if (type === 'client') {
    title = isEdit ? 'Editar cliente' : 'Nuevo cliente';
    description = 'Registra la información principal para asociarla con expedientes y documentos.';
    fields = `<label class="field full">Nombre completo<input name="name" required value="${escapeHTML(existing?.name || '')}" placeholder="Ej.: María López"></label><label class="field">Documento de identidad<input name="dni" required value="${escapeHTML(existing?.dni || '')}"></label><label class="field">Teléfono<input name="phone" required value="${escapeHTML(existing?.phone || '')}"></label><label class="field">Correo electrónico<input type="email" name="email" required value="${escapeHTML(existing?.email || '')}"></label><label class="field">Estado<select name="status"><option${!existing || existing.status === 'Activo' ? ' selected' : ''}>Activo</option><option${existing?.status === 'Inactivo' ? ' selected' : ''}>Inactivo</option></select></label>`;
  } else if (type === 'case') {
    title = isEdit ? 'Editar expediente' : 'Nuevo expediente';
    description = 'Relaciona el expediente con cliente, responsable y estado actual.';
    fields = `<label class="field">Número de expediente<input name="number" required value="${escapeHTML(existing?.number || `EXP-${new Date().getFullYear()}-${String(state.data.cases.length + 1).padStart(3, '0')}`)}"></label><label class="field">Cliente<select name="clientId" required>${optionList(state.data.clients, existing?.clientId || '', 'cliente')}</select></label><label class="field full">Asunto<input name="subject" required value="${escapeHTML(existing?.subject || '')}"></label><label class="field">Abogado responsable<input name="attorney" required value="${escapeHTML(existing?.attorney || currentUser().name)}"></label><label class="field">Fecha de apertura<input type="date" name="date" required value="${escapeHTML(existing?.date || new Date().toISOString().slice(0, 10))}"></label><label class="field full">Estado<select name="status"><option${!existing || existing.status === 'En trámite' ? ' selected' : ''}>En trámite</option><option${existing?.status === 'En revisión' ? ' selected' : ''}>En revisión</option><option${existing?.status === 'En audiencia' ? ' selected' : ''}>En audiencia</option><option${existing?.status === 'Concluido' ? ' selected' : ''}>Concluido</option></select></label>`;
  } else {
    title = isEdit ? 'Editar trámite' : 'Nuevo trámite';
    description = 'Registra el seguimiento y fecha límite del expediente.';
    fields = `<label class="field full">Nombre del trámite<input name="name" required value="${escapeHTML(existing?.name || '')}"></label><label class="field">Expediente<select name="caseId" required>${optionList(state.data.cases, existing?.caseId || '', 'expediente')}</select></label><label class="field">Responsable<input name="owner" required value="${escapeHTML(existing?.owner || currentUser().name)}"></label><label class="field">Fecha límite<input type="date" name="due" required value="${escapeHTML(existing?.due || new Date().toISOString().slice(0, 10))}"></label><label class="field">Estado<select name="status"><option${!existing || existing.status === 'En proceso' ? ' selected' : ''}>En proceso</option><option${existing?.status === 'Pendiente' ? ' selected' : ''}>Pendiente</option><option${existing?.status === 'Programado' ? ' selected' : ''}>Programado</option><option${existing?.status === 'Finalizado' ? ' selected' : ''}>Finalizado</option></select></label>`;
  }
  document.getElementById('dialogContent').innerHTML = `<p class="dialog-eyebrow">REGISTRO JURÍDICO</p><h2>${title}</h2><p>${description}</p><div class="form-grid">${fields}</div><div class="dialog-actions"><button type="button" class="button secondary" data-action="close-entity">Cancelar</button><button class="button primary">${isEdit ? 'Guardar cambios' : 'Crear registro'}</button></div>`;
  const form = document.getElementById('entityForm');
  form.dataset.type = type;
  form.dataset.id = existing?.id || '';
  entityDialog.showModal();
}

function showDocumentDialog(identifier) {
  if (documentDialog.open) documentDialog.close();
  const item = state.data.documents.find((documentItem) => documentItem.id === identifier);
  if (!item) return;
  const versions = Array.isArray(item.versions) ? item.versions : [];
  const history = versions.length ? `<div class="detail-note"><strong>Historial de versiones</strong><ul class="mini-history">${versions.map((v) => `<li>v${v.version} · ${formatDate(v.modifiedAt)} · ${formatBytes(v.size)} · ${escapeHTML(v.reason || 'Actualización')}</li>`).join('')}</ul></div>` : '<div class="detail-note">Versión actual: v' + Number(item.version || 1) + '. Aún no hay versiones anteriores.</div>';
  document.getElementById('documentDialogContent').innerHTML = `<p class="dialog-eyebrow">DOCUMENTO JURÍDICO</p><h2>${escapeHTML(item.name)}</h2><p>Clasifica el documento y relaciónalo con las entidades del expediente.</p><div class="form-grid"><label class="field full">Categoría<select name="category">${DOCUMENT_CATEGORIES.map((cat) => `<option${normalize(item.category || 'General') === normalize(cat) ? ' selected' : ''}>${escapeHTML(cat)}</option>`).join('')}</select></label><label class="field">Cliente<select name="clientId">${optionList(state.data.clients, item.clientId, 'cliente')}</select></label><label class="field">Expediente<select name="caseId">${optionList(state.data.cases, item.caseId, 'expediente')}</select></label><label class="field">Etiquetas<input name="tags" value="${escapeHTML((Array.isArray(item.tags) ? item.tags : []).join(', '))}" placeholder="ej.: urgente, prueba, contrato"></label><label class="field"><span>Preferencia</span><span class="check-line"><input type="checkbox" name="favorite" ${item.favorite ? 'checked' : ''}> Marcar como favorito</span></label><label class="field full">Ubicación<input disabled value="${escapeHTML(item.filePath || 'Documento de demostración sin archivo local vinculado')}"></label></div>${history}<div class="dialog-actions"><button type="button" class="button secondary" data-action="close-document">Cancelar</button><button class="button primary">Guardar datos</button></div>`;
  document.getElementById('documentForm').dataset.id = item.id;
  documentDialog.showModal();
}

function showUserDialog(identifier) {
  if (!can('manageUsers')) return showToast('Solo el administrador puede gestionar usuarios.');
  const existing = identifier ? findUser(identifier) : null;
  const isEdit = Boolean(existing);
  const roleOptions = Object.entries(ROLE_DEFINITIONS).map(([roleId, role]) => `<option value="${roleId}"${existing?.role === roleId ? ' selected' : ''}>${role.label}</option>`).join('');
  document.getElementById('dialogContent').innerHTML = `<p class="dialog-eyebrow">ADMINISTRACIÓN</p><h2>${isEdit ? 'Editar usuario' : 'Nuevo usuario'}</h2><p>Configura identidad, estado, rol y credenciales locales.</p><div class="form-grid"><label class="field full">Nombre<input name="name" required value="${escapeHTML(existing?.name || '')}"></label><label class="field full">Correo electrónico<input name="email" type="email" required value="${escapeHTML(existing?.email || '')}"></label><label class="field">Rol<select name="role">${roleOptions}</select></label><label class="field">Estado<select name="status"><option${!existing || existing.status === 'Activo' ? ' selected' : ''}>Activo</option><option${existing?.status === 'Inactivo' ? ' selected' : ''}>Inactivo</option></select></label><label class="field full">${isEdit ? 'Nueva contraseña (opcional)' : 'Contraseña'}<input name="password" type="password" ${isEdit ? '' : 'required'} minlength="8" placeholder="Mínimo 8 caracteres"></label></div><div class="dialog-actions"><button type="button" class="button secondary" data-action="close-entity">Cancelar</button><button class="button primary">${isEdit ? 'Guardar usuario' : 'Crear usuario'}</button></div>`;
  const form = document.getElementById('entityForm');
  form.dataset.type = 'user';
  form.dataset.id = existing?.id || '';
  entityDialog.showModal();
}

function showPasswordDialog() {
  document.getElementById('securityDialogContent').innerHTML = `<p class="dialog-eyebrow">SEGURIDAD</p><h2>Cambiar contraseña</h2><p>La contraseña se almacena como hash SHA-256 en el perfil local de la aplicación.</p><div class="form-grid"><label class="field full">Contraseña actual<input name="currentPassword" type="password" required></label><label class="field">Nueva contraseña<input name="newPassword" type="password" minlength="8" required></label><label class="field">Confirmar contraseña<input name="confirmPassword" type="password" minlength="8" required></label></div><div class="dialog-actions"><button type="button" class="button secondary" data-action="close-security">Cancelar</button><button class="button primary">Actualizar contraseña</button></div>`;
  securityDialog.showModal();
}

async function saveEntity(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  const type = form.dataset.type;
  const id = form.dataset.id;
  if (type === 'user') {
    const duplicate = state.data.users.find((user) => normalize(user.email) === normalize(values.email) && user.id !== id);
    if (duplicate) return showToast('Ya existe un usuario con ese correo.');
    if (!id) {
      const passwordHash = await hashPassword(values.password);
      state.data.users.unshift({ id: 'u' + Date.now(), name: values.name, email: values.email, role: values.role, status: values.status, passwordHash, lastAccess: '' });
      recordActivity('♙', 'Se registró un usuario', values.email);
      audit('Crear usuario', values.email);
    } else {
      const item = findUser(id);
      if (!item) return showToast('El usuario ya no existe.');
      if (id === state.currentUserId && (values.role !== item.role || values.status !== item.status)) {
        return showToast('No puedes cambiar tu propio rol o estado mientras tienes la sesión activa.');
      }
      if (item.role === 'admin' && item.status === 'Activo' && !(values.role === 'admin' && values.status === 'Activo') && activeAdminCount(id) === 0) {
        return showToast('Debe existir al menos un administrador activo.');
      }
      Object.assign(item, { name: values.name, email: values.email, role: values.role, status: values.status });
      if (values.password) item.passwordHash = await hashPassword(values.password);
      recordActivity('♙', 'Se actualizó un usuario', values.email);
      audit('Editar usuario', values.email);
    }
  } else if (type === 'client') {
    const item = Object.assign({ id: id || 'c' + Date.now() }, values);
    state.data.clients = id ? state.data.clients.map((client) => client.id === id ? item : client) : [item, ...state.data.clients];
    recordActivity('♧', id ? 'Se actualizó un cliente' : 'Se registró un cliente', item.name);
    audit(id ? 'Editar cliente' : 'Crear cliente', item.name);
  } else if (type === 'case') {
    const existingCase = id ? findCase(id) : null;
    const duplicateNumber = state.data.cases.find((caseItem) => normalize(caseItem.number) === normalize(values.number) && caseItem.id !== id);
    if (duplicateNumber) return showToast('Ya existe un expediente con ese número.');
    const item = Object.assign({ id: id || 'e' + Date.now(), history: existingCase?.history || [] }, values);
    if (!id) recordCaseHistory(item, 'Creación', 'Expediente creado.'); else recordCaseHistory(item, 'Actualización', `Estado: ${item.status}`);
    state.data.cases = id ? state.data.cases.map((caseItem) => caseItem.id === id ? item : caseItem) : [item, ...state.data.cases];
    recordActivity('▣', id ? 'Se actualizó un expediente' : 'Se creó un expediente', item.number);
    audit(id ? 'Editar expediente' : 'Crear expediente', item.number);
  } else {
    const existingProcedure = id ? state.data.procedures.find((procedure) => procedure.id === id) : null;
    const item = Object.assign({ id: id || 't' + Date.now(), history: existingProcedure?.history || [] }, values);
    recordProcedureHistory(item, id ? 'Actualización' : 'Creación', `Estado: ${item.status} · Vencimiento: ${item.due}`);
    state.data.procedures = id ? state.data.procedures.map((procedure) => procedure.id === id ? item : procedure) : [item, ...state.data.procedures];
    recordActivity('▤', id ? 'Se actualizó un trámite' : 'Se registró un trámite', item.name);
    audit(id ? 'Editar trámite' : 'Crear trámite', item.name);
  }
  persist();
  entityDialog.close();
  render();
  showToast('Registro guardado correctamente.');
}

async function savePassword(event) {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.currentTarget).entries());
  const user = currentUser();
  const currentHash = await hashPassword(values.currentPassword);
  if (currentHash !== user.passwordHash) return showToast('La contraseña actual no es correcta.');
  if (values.newPassword !== values.confirmPassword) return showToast('Las contraseñas nuevas no coinciden.');
  if (values.newPassword.length < 8) return showToast('La nueva contraseña debe tener al menos 8 caracteres.');
  user.passwordHash = await hashPassword(values.newPassword);
  audit('Cambio de contraseña', `Se actualizó la contraseña de ${user.email}.`);
  persist();
  securityDialog.close();
  showToast('Contraseña actualizada correctamente.');
}

function saveDocument(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.dataset.id;
  const values = Object.fromEntries(new FormData(form).entries());
  const item = state.data.documents.find((doc) => doc.id === id);
  if (!item) return;
  item.versions = Array.isArray(item.versions) ? item.versions : [];
  item.versions.unshift({ version: Number(item.version || 1), modifiedAt: item.modifiedAt, size: item.size, name: item.name, reason: 'Metadatos anteriores' });
  item.version = Number(item.version || 1) + 1;
  Object.assign(item, values, { status: 'Actualizado', favorite: form.querySelector('[name="favorite"]')?.checked === true, tags: String(values.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean).slice(0, 20) });
  recordActivity('▧', 'Se actualizó la clasificación documental', `${item.name} · v${item.version}`);
  audit('Clasificar documento', item.name);
  persist();
  documentDialog.close();
  render();
  showToast('Datos del documento actualizados.');
}

function activeAdminCount(excludingId = '') {
  return state.data.users.filter((user) => user.id !== excludingId && user.role === 'admin' && user.status === 'Activo').length;
}

function toggleUser(id) {
  if (!can('manageUsers')) return showToast('Acceso restringido.');
  const user = findUser(id);
  if (!user) return;
  if (user.id === state.currentUserId && user.status === 'Activo') return showToast('No puedes desactivar la cuenta con la que has iniciado sesión.');
  if (user.role === 'admin' && user.status === 'Activo' && activeAdminCount(id) === 0) return showToast('Debe existir al menos un administrador activo.');
  user.status = user.status === 'Activo' ? 'Inactivo' : 'Activo';
  audit(user.status === 'Activo' ? 'Activar usuario' : 'Desactivar usuario', user.email);
  persist();
  render();
}

function deleteUser(id) {
  if (!can('manageUsers')) return showToast('Acceso restringido.');
  if (id === state.currentUserId) return showToast('No puedes eliminar tu propia cuenta.');
  const user = findUser(id);
  if (!user) return;
  if (user.role === 'admin' && user.status === 'Activo' && activeAdminCount(id) === 0) return showToast('Debe existir al menos un administrador activo.');
  if (!window.confirm(`¿Eliminar definitivamente a ${user.name}?`)) return;
  state.data.users = state.data.users.filter((item) => item.id !== id);
  audit('Eliminar usuario', user.email);
  persist();
  render();
  showToast('Usuario eliminado.');
}

function toggleClient(id) {
  if (!can('clients')) return;
  const client = findClient(id);
  if (!client) return;
  client.status = client.status === 'Activo' ? 'Inactivo' : 'Activo';
  audit(client.status === 'Activo' ? 'Activar cliente' : 'Desactivar cliente', client.name);
  persist();
  render();
}

function fileFailureMessage(code, action) {
  if (code === 'UNAVAILABLE' || code === 'ENOENT') return 'El archivo no está disponible en su ubicación original.';
  if (code === 'IGNORED') return 'El archivo es temporal o de bloqueo y no puede registrarse.';
  if (code === 'UNSUPPORTED_TYPE') return 'El formato del archivo no es compatible con el catálogo.';
  if (code === 'OPEN_FAILED') return 'No fue posible abrir el documento. Verifica la aplicación asociada en Windows.';
  if (action === 'reveal') return 'No fue posible mostrar la ubicación del documento.';
  return 'No fue posible completar la operación. Verifica la disponibilidad del archivo.';
}

function synchronizeDocuments(files, sourceWorkspace) {
  const summary = { added: 0, updated: 0, unavailable: 0 };
  const scannedPaths = new Set();
  files.forEach((file) => {
    scannedPaths.add(file.filePath);
    const existingIndex = state.data.documents.findIndex((item) => item.filePath && item.filePath === file.filePath);
    if (existingIndex < 0) {
      state.data.documents.unshift(Object.assign({}, file, { sourceWorkspace: sourceWorkspace || '', status: 'Disponible' }));
      summary.added += 1;
      return;
    }
    const existing = state.data.documents[existingIndex];
    const preserved = { category: existing.category, clientId: existing.clientId, caseId: existing.caseId, favorite: Boolean(existing.favorite), tags: Array.isArray(existing.tags) ? existing.tags : [] };
    const changed = existing.size !== file.size || existing.modifiedAt !== file.modifiedAt || existing.name !== file.name;
    state.data.documents[existingIndex] = Object.assign({}, existing, file, preserved, { sourceWorkspace: sourceWorkspace || existing.sourceWorkspace || '', status: changed ? 'Actualizado' : 'Disponible' });
    if (changed) summary.updated += 1;
  });
  if (sourceWorkspace) {
    state.data.documents = state.data.documents.map((item) => {
      if (item.sourceWorkspace === sourceWorkspace && !scannedPaths.has(item.filePath)) {
        if (item.status !== 'No disponible') summary.unavailable += 1;
        return Object.assign({}, item, { status: 'No disponible' });
      }
      return item;
    });
  }
  return summary;
}

function finishDocumentSync(summary, ignored = 0, unreadable = 0) {
  persist();
  state.view = 'documents';
  render();
  recordActivity('▧', 'Escaneo documental completado', `Nuevos: ${summary.added} · Actualizados: ${summary.updated} · No disponibles: ${summary.unavailable}`);
  audit('Escaneo documental', `Nuevos ${summary.added}, actualizados ${summary.updated}, no disponibles ${summary.unavailable}.`);
  persist();
  showToast(`Escaneo completado. Nuevos: ${summary.added} · Actualizados: ${summary.updated} · No disponibles: ${summary.unavailable} · Ignorados: ${ignored}${unreadable ? ` · Sin acceso: ${unreadable}` : ''}`);
}

function addNativeDocuments(files) {
  if (!files?.length) return showToast('No se encontraron archivos compatibles para registrar.');
  finishDocumentSync(synchronizeDocuments(files, ''), 0);
}

async function chooseFolder() {
  const result = await window.desktopAPI.chooseFolder();
  if (result.canceled) return;
  const folder = result.folderPath;
  if (!state.data.linkedFolders.includes(folder)) state.data.linkedFolders.push(folder);
  state.data.workspace = folder;
  finishDocumentSync(synchronizeDocuments(result.files, folder), result.ignored, result.unreadable);
  audit('Conectar carpeta', folder);
  persist();
}

function markWorkspaceUnavailable(folder) {
  const affected = state.data.documents.filter((item) => item.sourceWorkspace === folder && item.status !== 'No disponible');
  affected.forEach((item) => { item.status = 'No disponible'; });
  return affected.length;
}

async function rescanFolder(folder) {
  const target = folder || state.data.workspace;
  if (!target) return showToast('Primero conecta una carpeta de documentos.');
  const result = await window.desktopAPI.rescanFolder(target);
  if (!result.ok) {
    const unavailable = markWorkspaceUnavailable(target);
    audit('Carpeta no disponible', `${pathTail(target)} · ${unavailable} documento(s) marcados como no disponibles.`);
    persist();
    render();
    return showToast(`La carpeta no está disponible. ${unavailable} registro(s) quedaron como No disponible.`);
  }
  finishDocumentSync(synchronizeDocuments(result.files, target), result.ignored, result.unreadable);
}

async function rescanAllFolders() {
  const folders = state.data.linkedFolders || [];
  if (!folders.length) return showToast('No hay carpetas vinculadas.');
  let aggregate = { added: 0, updated: 0, unavailable: 0 };
  let ignored = 0, unreadable = 0;
  for (const folder of folders) {
    const result = await window.desktopAPI.rescanFolder(folder);
    if (!result.ok) {
      aggregate.unavailable += markWorkspaceUnavailable(folder);
      unreadable += 1;
      continue;
    }
    const summary = synchronizeDocuments(result.files, folder);
    aggregate.added += summary.added; aggregate.updated += summary.updated; aggregate.unavailable += summary.unavailable;
    ignored += result.ignored || 0; unreadable += result.unreadable || 0;
  }
  finishDocumentSync(aggregate, ignored, unreadable);
}

function disconnectFolder(folder) {
  const target = folder || '';
  if (!target || !(state.data.linkedFolders || []).includes(target)) return showToast('La carpeta ya no está vinculada.');
  const affected = state.data.documents.filter((item) => item.sourceWorkspace === target);
  if (!window.confirm(`Se desconectará "${pathTail(target)}" y ${affected.length} registro(s) pasarán a la papelera lógica. Los archivos físicos permanecerán intactos. ¿Deseas continuar?`)) return;
  const now = new Date().toISOString();
  state.data.trash = affected.map((item) => Object.assign({}, item, { removedAt: now, removedBy: currentUser()?.name || 'Sistema' })).concat(state.data.trash);
  state.data.documents = state.data.documents.filter((item) => item.sourceWorkspace !== target);
  state.data.linkedFolders = state.data.linkedFolders.filter((item) => item !== target);
  state.selectedFolderPaths.delete(target);
  state.data.workspace = state.data.linkedFolders[0] || '';
  audit('Desconectar carpeta', target);
  persist(); render(); showToast(`Carpeta desconectada. ${affected.length} registro(s) movidos a la papelera.`);
}

function disconnectSelectedFolders() {
  const folders = Array.from(state.selectedFolderPaths);
  if (!folders.length) return showToast('Selecciona al menos una carpeta.');
  const affected = state.data.documents.filter((item) => folders.includes(item.sourceWorkspace));
  if (!window.confirm(`Se desconectarán ${folders.length} carpeta(s) y ${affected.length} registro(s) pasarán a la papelera lógica. Los archivos físicos permanecerán intactos. ¿Deseas continuar?`)) return;
  const now = new Date().toISOString();
  state.data.trash = affected.map((item) => Object.assign({}, item, { removedAt: now, removedBy: currentUser()?.name || 'Sistema' })).concat(state.data.trash);
  state.data.documents = state.data.documents.filter((item) => !folders.includes(item.sourceWorkspace));
  state.data.linkedFolders = state.data.linkedFolders.filter((folder) => !folders.includes(folder));
  state.data.workspace = state.data.linkedFolders[0] || '';
  state.selectedFolderPaths.clear();
  audit('Desconexión múltiple de carpetas', `${folders.length} carpetas y ${affected.length} registros.`);
  persist(); render(); showToast(`${folders.length} carpeta(s) desconectadas. ${affected.length} registro(s) disponibles en la papelera.`);
}

function disconnectAllFolders() {
  const folders = state.data.linkedFolders || [];
  if (!folders.length) return showToast('No hay carpetas vinculadas.');
  const affected = state.data.documents.filter((item) => folders.includes(item.sourceWorkspace));
  if (!window.confirm(`Se desconectarán ${folders.length} carpeta(s) y ${affected.length} registro(s) pasarán a la papelera lógica. Los archivos físicos permanecerán intactos. ¿Deseas continuar?`)) return;
  const now = new Date().toISOString();
  state.data.trash = affected.map((item) => Object.assign({}, item, { removedAt: now, removedBy: currentUser()?.name || 'Sistema' })).concat(state.data.trash);
  state.data.documents = state.data.documents.filter((item) => !folders.includes(item.sourceWorkspace));
  state.data.linkedFolders = [];
  state.data.workspace = '';
  state.selectedFolderPaths.clear();
  audit('Desconectar todas las carpetas', `${folders.length} carpetas y ${affected.length} registros.`);
  persist(); render(); showToast(`${folders.length} carpeta(s) desconectadas. ${affected.length} registro(s) disponibles en la papelera.`);
}

function bulkClassifyDocuments() {
  const docs = selectedDocuments();
  if (!docs.length) return showToast('Selecciona documentos primero.');
  const category = window.prompt(`Selecciona una categoría:\n${DOCUMENT_CATEGORIES.join(', ')}`, docs[0].category || 'General');
  if (!category) return;
  const normalized = DOCUMENT_CATEGORIES.find((item) => normalize(item) === normalize(category));
  if (!normalized) return showToast('Categoría no válida.');
  docs.forEach((doc) => { doc.category = normalized; doc.status = 'Actualizado'; });
  audit('Clasificación masiva', `${docs.length} documentos → ${normalized}`); persist(); render(); showToast(`${docs.length} documento(s) categorizado(s).`);
}

function bulkAssociateDocuments() {
  const docs = selectedDocuments();
  if (!docs.length) return showToast('Selecciona documentos primero.');
  const caseNumberInput = window.prompt('Escribe el número del expediente al que se asociarán, por ejemplo EXP-2026-001:');
  if (!caseNumberInput) return;
  const caseItem = state.data.cases.find((item) => normalize(item.number) === normalize(caseNumberInput));
  if (!caseItem) return showToast('No se encontró ese expediente.');
  docs.forEach((doc) => { doc.caseId = caseItem.id; doc.clientId = caseItem.clientId; doc.status = 'Actualizado'; });
  audit('Asociación masiva de documentos', `${docs.length} documentos → ${caseItem.number}`); persist(); render(); showToast(`${docs.length} documento(s) asociados a ${caseItem.number}.`);
}

function bulkDownloadDocuments() {
  const docs = selectedDocuments();
  if (!docs.length) return showToast('Selecciona documentos primero.');
  if (docs.some((doc) => !doc.filePath)) return showToast('La selección contiene documentos sin archivo físico vinculado.');
  (async () => { for (const doc of docs) { await downloadDocument(doc.id); } })();
}

function removeSelectedDocuments() {
  const docs = selectedDocuments();
  if (!docs.length) return showToast('Selecciona documentos primero.');
  if (!window.confirm(`Se retirarán ${docs.length} documento(s) a la papelera lógica. Los archivos físicos permanecerán intactos.`)) return;
  const now = new Date().toISOString();
  state.data.trash = docs.map((item) => Object.assign({}, item, { removedAt: now, removedBy: currentUser()?.name || 'Sistema' })).concat(state.data.trash);
  const ids = new Set(docs.map((item) => item.id));
  state.data.documents = state.data.documents.filter((item) => !ids.has(item.id));
  state.selectedDocumentIds.clear(); audit('Retiro masivo de documentos', `${docs.length} registros movidos a papelera.`); persist(); render(); showToast(`${docs.length} documento(s) retirados del catálogo.`);
}

function clearCatalog() {
  if (!can('documents')) return;
  const count = state.data.documents.length;
  if (!count) return showToast('El catálogo ya está vacío.');
  const confirmed = window.confirm(`Se retirarán ${count} registros a la papelera lógica. Los documentos físicos NO serán eliminados. ¿Deseas continuar?`);
  if (!confirmed) return;
  const now = new Date().toISOString();
  state.data.trash = state.data.documents.map((item) => Object.assign({}, item, { removedAt: now, removedBy: currentUser()?.name || 'Sistema' })).concat(state.data.trash);
  state.data.documents = [];
  audit('Limpiar catálogo', `${count} registros movidos a la papelera; archivos físicos conservados.`);
  persist(); render(); showToast('Catálogo limpiado sin eliminar archivos físicos. Los registros se pueden recuperar.');
}

async function toggleFavoriteDocument(id) {
  if (!can('documents')) return;
  const item = state.data.documents.find((doc) => doc.id === id);
  if (!item) return;
  item.favorite = !Boolean(item.favorite);
  item.tags = Array.isArray(item.tags) ? item.tags : [];
  audit(item.favorite ? 'Marcar documento como favorito' : 'Quitar documento de favoritos', item.name);
  persist();
  render();
}

function removeDocument(id) {
  const item = state.data.documents.find((doc) => doc.id === id);
  if (!item) return;
  const confirmed = window.confirm(`Quitar \"${item.name}\" del catálogo lo moverá a la papelera lógica. El archivo físico NO será eliminado. ¿Deseas continuar?`);
  if (!confirmed) return;
  state.data.documents = state.data.documents.filter((doc) => doc.id !== id);
  state.data.trash.unshift(Object.assign({}, item, { removedAt: new Date().toISOString(), removedBy: currentUser()?.name || 'Sistema' }));
  audit('Quitar documento del catálogo', item.name);
  persist();
  render();
  showToast('Documento retirado del catálogo. Puedes recuperarlo desde la papelera.');
}

function restoreTrash(id) {
  const item = state.data.trash.find((doc) => doc.id === id);
  if (!item) return;
  state.data.trash = state.data.trash.filter((doc) => doc.id !== id);
  const existing = item.filePath ? state.data.documents.find((doc) => doc.filePath === item.filePath) : null;
  if (existing) {
    Object.assign(existing, item, { status: item.filePath ? 'Disponible' : item.status || 'Nuevo' });
    delete existing.removedAt;
    delete existing.removedBy;
  } else {
    const restored = Object.assign({}, item, { status: item.filePath ? 'Disponible' : item.status || 'Nuevo' });
    delete restored.removedAt;
    delete restored.removedBy;
    state.data.documents.unshift(restored);
  }
  audit('Restaurar documento', item.name);
  persist(); render(); showToast('Registro restaurado al catálogo.');
}

function purgeTrash(id) {
  const item = state.data.trash.find((doc) => doc.id === id);
  if (!item) return;
  if (!window.confirm(`Quitar definitivamente el registro de \"${item.name}\"? El archivo físico seguirá intacto.`)) return;
  state.data.trash = state.data.trash.filter((doc) => doc.id !== id);
  audit('Purgar papelera', item.name); persist(); render(); showToast('Registro eliminado de la papelera.');
}

async function refreshDocument(id) {
  const item = state.data.documents.find((doc) => doc.id === id);
  if (!item?.filePath) return showToast('Este documento no tiene una ruta local para actualizar.');
  const result = await window.desktopAPI.inspectFile(item.filePath);
  if (!result.ok) {
    item.status = 'No disponible';
    persist();
    render();
    return showToast('Archivo no disponible. El registro se conserva.');
  }
  item.versions = Array.isArray(item.versions) ? item.versions : [];
  const previous = { version: Number(item.version || 1), modifiedAt: item.modifiedAt, size: item.size, name: item.name, reason: 'Estado anterior' };
  item.versions.unshift(previous);
  item.version = Number(item.version || 1) + 1;
  const preserved = { category: item.category, clientId: item.clientId, caseId: item.caseId, favorite: Boolean(item.favorite), tags: Array.isArray(item.tags) ? item.tags : [] };
  Object.assign(item, result.file, preserved, { status: 'Actualizado' });
  audit('Actualizar documento', `${item.name} → v${item.version}`);
  persist();
  render();
  showToast('Información del documento actualizada.');
}

async function previewDocument(id) {
  const item = state.data.documents.find((doc) => doc.id === id);
  if (!item?.filePath) return showToast('Este documento no tiene un archivo local vinculado.');
  if (item.extension !== 'pdf') return showToast('La vista previa está disponible para PDF.');
  const result = await window.desktopAPI.previewFile(item.filePath);
  if (!result.ok) return showToast('No fue posible abrir la vista previa del PDF.');
  audit('Vista previa PDF', item.name); persist();
}

async function openDocument(id, reveal) {
  const item = state.data.documents.find((doc) => doc.id === id);
  if (!item?.filePath) return showToast('Este documento de demostración no tiene un archivo local vinculado.');
  const result = reveal ? await window.desktopAPI.revealFile(item.filePath) : await window.desktopAPI.openFile(item.filePath);
  if (!result.ok) {
    if (result.code === 'UNAVAILABLE') item.status = 'No disponible';
    persist();
    render();
    return showToast(fileFailureMessage(result.code, reveal ? 'reveal' : 'open'));
  }
  audit(reveal ? 'Mostrar ubicación de documento' : 'Abrir documento', item.name);
  persist();
}

async function downloadDocument(id) {
  const item = state.data.documents.find((doc) => doc.id === id);
  if (!item?.filePath) return showToast('Este documento de demostración no tiene un archivo local para copiar.');
  const result = await window.desktopAPI.copyFile(item.filePath);
  if (result.canceled) return;
  if (!result.ok) return showToast('No fue posible guardar una copia del documento.');
  audit('Guardar copia de documento', item.name);
  persist();
  showToast('Copia guardada correctamente.');
}

function updateFromBridge(status) {
  state.updateStatus = status;
  if (state.view === 'settings') render();
}

async function checkUpdates() {
  const status = await window.desktopAPI.checkUpdates();
  state.updateStatus = status;
  if (state.view === 'settings') render();
}

async function showAbout() {
  const status = await window.desktopAPI.getUpdateStatus();
  state.updateStatus = status;
  const detail = `Versión instalada: ${status.currentVersion || VERSION_LABEL}\nEstado: ${updateLabel(status.state)}${status.availableVersion ? `\nNueva versión: ${status.availableVersion}` : ''}`;
  window.alert(`app_juridica\n\n${detail}`);
}

async function exportReportCSV() {
  if (!can('exportReports')) return showToast('Tu rol no tiene permisos para exportar reportes.');
  const rows = [['Tipo', 'Nombre', 'Detalle', 'Estado', 'Fecha']];
  state.data.clients.forEach((item) => rows.push(['Cliente', item.name, item.email, item.status, '']));
  state.data.cases.forEach((item) => rows.push(['Expediente', item.number, item.subject, item.status, item.date]));
  state.data.procedures.forEach((item) => rows.push(['Trámite', item.name, caseNumber(item.caseId), item.status, item.due]));
  state.data.documents.forEach((item) => rows.push(['Documento', item.name, `${item.category} · ${caseNumber(item.caseId)}`, item.status, item.modifiedAt]));
  const csv = rows.map((row) => row.map((value) => `"${String(value ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
  const result = await window.desktopAPI.saveTextFile({ title: 'Exportar reporte', defaultPath: 'app_juridica_reporte.csv', content: csv, filters: [{ name: 'CSV', extensions: ['csv'] }] });
  if (result.ok) { audit('Exportar reporte', result.filePath); persist(); showToast('Reporte exportado correctamente.'); }
}

async function backupData() {
  const result = await window.desktopAPI.exportBackup(state.data);
  if (result.ok) { audit('Exportar respaldo', result.filePath); persist(); showToast('Respaldo generado correctamente.'); }
}

async function restoreData() {
  const result = await window.desktopAPI.importBackup();
  if (result.canceled) return;
  if (!result.ok) return showToast('El respaldo seleccionado no es válido.');
  if (!window.confirm('Se reemplazará el catálogo local por el respaldo seleccionado. ¿Deseas continuar?')) return;
  state.data = migrateData(result.data);
  audit('Restaurar respaldo', 'Se restauró un respaldo local.');
  persist();
  render();
  showToast('Respaldo restaurado correctamente.');
}

function saveSettings() {
  const fields = ['organizationName', 'email', 'phone', 'address'];
  fields.forEach((key) => {
    const element = document.querySelector(`[name="setting-${key}"]`);
    if (element) state.data.settings[key] = element.value.trim();
  });
  audit('Actualizar configuración', 'Se actualizaron los datos institucionales.');
  persist();
  render();
  showToast('Configuración guardada.');
}

function handleAction(action, identifier) {
  switch (action) {
    case 'new-client': return showEntityDialog('client');
    case 'new-case': return showEntityDialog('case');
    case 'new-procedure': return showEntityDialog('procedure');
    case 'edit-client': return showEntityDialog('client', identifier);
    case 'toggle-client': return toggleClient(identifier);
    case 'edit-case':
    case 'view-case': return showCaseDetails(identifier);
    case 'edit-procedure': return showEntityDialog('procedure', identifier);
    case 'register-files': return window.desktopAPI.pickFiles().then(addNativeDocuments);
    case 'choose-folder': return chooseFolder();
    case 'rescan-all': return rescanAllFolders();
    case 'rescan-folder': return rescanFolder(identifier);
    case 'disconnect-all': return disconnectAllFolders();
    case 'clear-catalog': return clearCatalog();
    case 'edit-document': return showDocumentDialog(identifier);
    case 'toggle-favorite-document': return toggleFavoriteDocument(identifier);
    case 'open-document': return openDocument(identifier, false);
    case 'preview-document': return previewDocument(identifier);
    case 'reveal-document': return openDocument(identifier, true);
    case 'download-document': return downloadDocument(identifier);
    case 'refresh-document': return refreshDocument(identifier);
    case 'remove-document': return removeDocument(identifier);
    case 'bulk-classify': return bulkClassifyDocuments();
    case 'bulk-associate': return bulkAssociateDocuments();
    case 'bulk-download': return bulkDownloadDocuments();
    case 'remove-selected': return removeSelectedDocuments();
    case 'clear-document-selection': state.selectedDocumentIds.clear(); return render();
    case 'clear-doc-filters': state.documentFilters = { type: '', category: '', clientId: '', caseId: '', status: '', from: '', to: '', favorite: '', tag: '' }; return render();
    case 'view-trash': state.view = 'trash'; state.query = ''; return render();
    case 'return-documents': return openView('documents');
    case 'restore-trash': return restoreTrash(identifier);
    case 'purge-trash': return purgeTrash(identifier);
    case 'disconnect-folder': return disconnectFolder(identifier);
    case 'disconnect-selected-folders': return disconnectSelectedFolders();
    case 'view-audit': state.view = 'audit'; state.query = ''; return render();
    case 'new-user': return showUserDialog();
    case 'edit-user': return showUserDialog(identifier);
    case 'toggle-user': return toggleUser(identifier);
    case 'delete-user': return deleteUser(identifier);
    case 'change-password': return showPasswordDialog();
    case 'save-settings': return saveSettings();
    case 'export-report-csv': return exportReportCSV();
    case 'backup-data': return backupData();
    case 'restore-data': return restoreData();
    case 'check-updates': return checkUpdates();
    case 'about': return showAbout();
    case 'logout': return logout();
    case 'clear-search': state.query = ''; globalSearch.value = ''; return render();
    case 'close-entity': return entityDialog.close();
    case 'close-document': return documentDialog.close();
    case 'close-security': return securityDialog.close();
    default: return null;
  }
}

document.querySelectorAll('.nav-item').forEach((button) => button.addEventListener('click', () => openView(button.dataset.view)));
document.addEventListener('click', (event) => {
  const actionButton = event.target.closest('[data-action]');
  if (actionButton) { handleAction(actionButton.dataset.action, actionButton.dataset.id); return; }
  const viewButton = event.target.closest('[data-view-link]');
  if (viewButton) openView(viewButton.dataset.viewLink);
});
document.addEventListener('input', (event) => {
  if (event.target.id === 'pageFilter') { state.query = event.target.value; globalSearch.value = state.query; render(); }
});
document.addEventListener('change', (event) => {
  const target = event.target;
  if (target.matches('[data-doc-check]')) { if (target.checked) state.selectedDocumentIds.add(target.value); else state.selectedDocumentIds.delete(target.value); render(); return; }
  if (target.matches('[data-doc-select-all]')) {
    const visible = state.data.documents.filter((item) => documentMatchesFilters(item) && matchesQuery(`${item.name} ${item.extension} ${item.category} ${clientName(item.clientId)} ${caseNumber(item.caseId)}`));
    visible.forEach((item) => target.checked ? state.selectedDocumentIds.add(item.id) : state.selectedDocumentIds.delete(item.id)); render(); return;
  }
  if (target.matches('[data-folder-check]')) { if (target.checked) state.selectedFolderPaths.add(target.value); else state.selectedFolderPaths.delete(target.value); render(); return; }
  const filterMap = { docFilterType: 'type', docFilterCategory: 'category', docFilterClient: 'clientId', docFilterCase: 'caseId', docFilterStatus: 'status', docFilterFavorite: 'favorite', docFilterTag: 'tag', docFilterFrom: 'from', docFilterTo: 'to' };
  if (filterMap[target.id]) { state.documentFilters[filterMap[target.id]] = target.value; render(); }
});
globalSearch.addEventListener('input', () => { state.query = globalSearch.value; render(); });
loginForm.addEventListener('submit', login);
document.getElementById('entityForm').addEventListener('submit', saveEntity);
document.getElementById('documentForm').addEventListener('submit', saveDocument);
document.getElementById('securityForm').addEventListener('submit', savePassword);
document.getElementById('closeDialogButton').addEventListener('click', () => entityDialog.close());
document.getElementById('closeDocumentDialogButton').addEventListener('click', () => documentDialog.close());
document.getElementById('closeSecurityDialogButton').addEventListener('click', () => securityDialog.close());
document.addEventListener('keydown', (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); globalSearch.focus(); }
});
window.desktopAPI.onSelectFilesFromMenu(() => window.desktopAPI.pickFiles().then(addNativeDocuments));
window.desktopAPI.onUpdateStatus(updateFromBridge);

(function init() {
  const remembered = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
  if (remembered && state.data.users.some((user) => user.id === remembered && user.status === 'Activo')) {
    state.currentUserId = remembered;
    showApp();
  } else {
    showLogin();
  }
  window.desktopAPI.getUpdateStatus().then((status) => { state.updateStatus = status; if (state.view === 'settings') render(); });
})();
