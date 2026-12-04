const STORE_KEY = 'app-juridica-fase-2';
const initialData = {
  workspace: '',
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
    { id: 'd1', name: 'Escrito_principal_ejemplo.pdf', extension: 'pdf', category: 'Escritos', size: 2840576, modifiedAt: '2026-12-02T10:24:00', clientId: 'c1', caseId: 'e1' },
    { id: 'd2', name: 'Respuesta_documental_ejemplo.docx', extension: 'docx', category: 'Documentos', size: 1258291, modifiedAt: '2026-12-01T15:47:00', clientId: 'c2', caseId: 'e3' },
    { id: 'd3', name: 'Contrato_ejemplo.pdf', extension: 'pdf', category: 'Contratos', size: 1966080, modifiedAt: '2026-11-29T09:10:00', clientId: 'c3', caseId: 'e2' },
    { id: 'd4', name: 'Calculo_ejemplo.xlsx', extension: 'xlsx', category: 'Cálculos', size: 552960, modifiedAt: '2026-11-28T18:03:00', clientId: 'c1', caseId: 'e1' }
  ],
  activity: [
    { icon: '▧', text: 'Se registró un nuevo documento', detail: 'Escrito_principal_ejemplo.pdf · EXP-2026-001', time: 'Hace 10 min' },
    { icon: '♧', text: 'Se actualizó un cliente', detail: 'Cliente de ejemplo A', time: 'Hace 35 min' },
    { icon: '▣', text: 'Se creó un expediente', detail: 'EXP-2026-003 · Proceso laboral', time: 'Ayer' },
    { icon: '▤', text: 'Se programó un trámite', detail: 'Audiencia programada', time: 'Ayer' }
  ]
};

function loadData() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORE_KEY));
    return stored && Array.isArray(stored.clients) ? stored : initialData;
  } catch (error) {
    return initialData;
  }
}

const state = { data: loadData(), view: 'dashboard', query: '' };
const appView = document.getElementById('appView');
const globalSearch = document.getElementById('globalSearch');
const workspaceLabel = document.getElementById('workspaceLabel');
const toastElement = document.getElementById('toast');
const entityDialog = document.getElementById('entityDialog');
const documentDialog = document.getElementById('documentDialog');

function persist() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state.data));
  updateWorkspaceLabel();
}

function updateWorkspaceLabel() {
  workspaceLabel.textContent = state.data.workspace || 'Sin carpeta vinculada';
}

function escapeHTML(value) {
  return String(value || '').replace(/[&<>"']/g, function (character) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[character];
  });
}

function normalize(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function matchesQuery(value) {
  return !state.query || normalize(value).includes(normalize(state.query));
}

function findClient(id) {
  return state.data.clients.find(function (client) { return client.id === id; });
}

function findCase(id) {
  return state.data.cases.find(function (item) { return item.id === id; });
}

function clientName(id) {
  const client = findClient(id);
  return client ? client.name : 'Sin asignar';
}

function caseNumber(id) {
  const item = findCase(id);
  return item ? item.number : 'Sin expediente';
}

function initials(name) {
  return String(name || 'S').split(' ').map(function (word) { return word.charAt(0); }).slice(0, 2).join('').toUpperCase();
}

function formatBytes(bytes) {
  if (!bytes) return '0 KB';
  const units = ['B', 'KB', 'MB', 'GB'];
  const unitIndex = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return new Intl.NumberFormat('es-SV', { maximumFractionDigits: unitIndex ? 1 : 0 }).format(bytes / Math.pow(1024, unitIndex)) + ' ' + units[unitIndex];
}

function formatDate(value) {
  return new Intl.DateTimeFormat('es-SV', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value)).replace('.', '');
}

function badgeClass(status) {
  const text = normalize(status);
  if (text.includes('inactivo')) return 'inactive';
  if (text.includes('activo') || text.includes('tramite') || text.includes('proceso') || text.includes('programado')) return 'active';
  if (text.includes('revision') || text.includes('pendiente')) return 'review';
  if (text.includes('audiencia')) return 'hearing';
  if (text.includes('vencido')) return 'overdue';
  return 'closed';
}

function fileClass(documentItem) {
  const extension = normalize(documentItem.extension);
  if (extension === 'pdf') return 'pdf';
  if (['doc', 'docx', 'odt'].includes(extension)) return 'documento';
  if (['xls', 'xlsx', 'csv'].includes(extension)) return 'hoja-de-calculo';
  if (['ppt', 'pptx'].includes(extension)) return 'presentacion';
  if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(extension)) return 'imagen';
  return 'archivo';
}

function pageHead(title, description, actionMarkup) {
  return '<section class="page-head"><div><p class="eyebrow">GESTIÓN JURÍDICA</p><h1>' + title + '</h1><p>' + description + '</p></div>' + (actionMarkup || '') + '</section>';
}

function renderDashboard() {
  const activeCases = state.data.cases.filter(function (item) { return item.status !== 'Concluido'; }).length;
  const pending = state.data.procedures.filter(function (item) { return item.status !== 'Finalizado'; }).length;
  return pageHead('Panel principal', 'Resumen general del sistema de gestión jurídica.') +
    '<section class="stats"><article class="stat"><i>♧</i><div><span>Clientes</span><strong>' + state.data.clients.length + '</strong><small><b>+4%</b> respecto al mes anterior</small></div></article>' +
    '<article class="stat"><i>▣</i><div><span>Expedientes activos</span><strong>' + activeCases + '</strong><small><b>+12%</b> respecto al mes anterior</small></div></article>' +
    '<article class="stat"><i>▧</i><div><span>Documentos registrados</span><strong>' + state.data.documents.length + '</strong><small><b>+19%</b> respecto al mes anterior</small></div></article>' +
    '<article class="stat"><i>▤</i><div><span>Trámites pendientes</span><strong>' + pending + '</strong><small><b>3</b> con actividad reciente</small></div></article></section>' +
    '<section class="dashboard-grid"><article class="panel"><div class="panel-head"><div><h2>Actividad reciente</h2><p>Últimas acciones realizadas en el sistema.</p></div><button class="link-button" data-view-link="documents">Ver documentos</button></div><div class="activity">' +
    state.data.activity.map(function (item) { return '<div class="activity-row"><span class="activity-icon">' + item.icon + '</span><div><strong>' + escapeHTML(item.text) + '</strong><small>' + escapeHTML(item.detail) + '</small></div><time>' + escapeHTML(item.time) + '</time></div>'; }).join('') +
    '</div></article><article class="panel"><div class="panel-head"><div><h2>Documentos por tipo</h2><p>Distribución de archivos registrados.</p></div></div><div class="donut-wrap"><div class="donut"><strong>' + state.data.documents.length + '</strong><span>Documentos</span></div><div class="legend"><span><i></i><small>PDF</small>42%</span><span><i></i><small>Word / Excel</small>26%</span><span><i></i><small>Otros</small>32%</span></div></div></article></section>';
}

function renderClients() {
  const clients = state.data.clients.filter(function (client) { return matchesQuery(client.name + ' ' + client.dni + ' ' + client.email); });
  const rows = clients.map(function (client) {
    const caseCount = state.data.cases.filter(function (item) { return item.clientId === client.id; }).length;
    return '<tr><td><span class="mini-avatar">' + initials(client.name) + '</span><span class="name-cell">' + escapeHTML(client.name) + '<small>' + escapeHTML(client.dni) + '</small></span></td><td>' + escapeHTML(client.phone) + '</td><td>' + escapeHTML(client.email) + '</td><td><span class="identifier">' + caseCount + ' expediente' + (caseCount === 1 ? '' : 's') + '</span></td><td><span class="badge ' + badgeClass(client.status) + '">' + escapeHTML(client.status) + '</span></td><td><div class="action-row"><button class="table-action" data-action="view-client" data-id="' + client.id + '" title="Ver cliente">◉</button><button class="table-action" data-action="edit-client" data-id="' + client.id + '" title="Editar">✎</button></div></td></tr>';
  }).join('');
  return pageHead('Clientes', 'Gestiona la información de los clientes del despacho jurídico.', '<button class="button primary" data-action="new-client"><span>＋</span> Nuevo cliente</button>') +
    '<section class="panel list-panel"><div class="filter-bar"><input id="pageFilter" placeholder="Buscar por nombre, documento o correo..." value="' + escapeHTML(state.query) + '"><select><option>Estado: Todos</option><option>Activos</option><option>Inactivos</option></select><button data-action="clear-search">Limpiar</button></div><div class="table-wrap"><table><thead><tr><th>Nombre</th><th>Teléfono</th><th>Correo</th><th>Expedientes</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>' + rows + '</tbody></table></div><footer>Mostrando ' + clients.length + ' cliente' + (clients.length === 1 ? '' : 's') + '</footer></section>';
}

function renderCases() {
  const cases = state.data.cases.filter(function (item) { return matchesQuery(item.number + ' ' + item.subject + ' ' + clientName(item.clientId) + ' ' + item.attorney); });
  const rows = cases.map(function (item) {
    return '<tr><td><span class="identifier">' + escapeHTML(item.number) + '</span></td><td><span class="name-cell">' + escapeHTML(item.subject) + '<small>Proceso jurídico</small></span></td><td><span class="mini-avatar">' + initials(clientName(item.clientId)) + '</span>' + escapeHTML(clientName(item.clientId)) + '</td><td>' + escapeHTML(item.attorney) + '</td><td>' + formatDate(item.date) + '</td><td><span class="badge ' + badgeClass(item.status) + '">' + escapeHTML(item.status) + '</span></td><td><div class="action-row"><button class="table-action" data-action="view-case" data-id="' + item.id + '" title="Ver expediente">◉</button><button class="table-action" data-action="edit-case" data-id="' + item.id + '" title="Editar">✎</button></div></td></tr>';
  }).join('');
  return pageHead('Expedientes', 'Gestiona y consulta los expedientes jurídicos de la organización.', '<button class="button primary" data-action="new-case"><span>＋</span> Nuevo expediente</button>') +
    '<section class="panel list-panel"><div class="filter-bar"><input id="pageFilter" placeholder="Buscar por número, asunto o cliente..." value="' + escapeHTML(state.query) + '"><select><option>Cliente: Todos</option></select><select><option>Estado: Todos</option></select><button data-action="clear-search">Limpiar</button></div><div class="table-wrap"><table><thead><tr><th>Número</th><th>Asunto</th><th>Cliente</th><th>Abogado responsable</th><th>Apertura</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>' + rows + '</tbody></table></div><footer>Mostrando ' + cases.length + ' expediente' + (cases.length === 1 ? '' : 's') + '</footer></section>';
}

function renderProcedures() {
  const procedures = state.data.procedures.filter(function (item) { return matchesQuery(item.name + ' ' + caseNumber(item.caseId) + ' ' + item.owner + ' ' + item.status); });
  const rows = procedures.map(function (item) {
    const linkedCase = findCase(item.caseId);
    return '<tr><td><span class="name-cell">' + escapeHTML(item.name) + '<small>Proceso jurídico</small></span></td><td><span class="identifier">' + escapeHTML(caseNumber(item.caseId)) + '</span></td><td>' + escapeHTML(linkedCase ? clientName(linkedCase.clientId) : 'Sin asignar') + '</td><td>' + escapeHTML(item.owner) + '</td><td>' + formatDate(item.due) + '</td><td><span class="badge ' + badgeClass(item.status) + '">' + escapeHTML(item.status) + '</span></td><td><div class="action-row"><button class="table-action" data-action="edit-procedure" data-id="' + item.id + '" title="Editar">✎</button></div></td></tr>';
  }).join('');
  return pageHead('Trámites', 'Registra, consulta y da seguimiento a los trámites de cada expediente.', '<button class="button primary" data-action="new-procedure"><span>＋</span> Nuevo trámite</button>') +
    '<section class="panel list-panel"><div class="filter-bar"><input id="pageFilter" placeholder="Buscar trámite por nombre o expediente..." value="' + escapeHTML(state.query) + '"><select><option>Expediente: Todos</option></select><select><option>Estado: Todos</option></select><button data-action="clear-search">Limpiar</button></div><div class="table-wrap"><table><thead><tr><th>Trámite</th><th>Expediente</th><th>Cliente</th><th>Responsable</th><th>Fecha límite</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>' + rows + '</tbody></table></div><footer>Mostrando ' + procedures.length + ' trámite' + (procedures.length === 1 ? '' : 's') + '</footer></section>';
}

function renderDocuments() {
  const documents = state.data.documents.filter(function (item) { return matchesQuery(item.name + ' ' + item.category + ' ' + clientName(item.clientId) + ' ' + caseNumber(item.caseId)); });
  const rows = documents.map(function (item) {
    return '<tr><td><span class="file-icon ' + fileClass(item) + '">' + escapeHTML((item.extension || 'FILE').slice(0, 4).toUpperCase()) + '</span><span class="name-cell">' + escapeHTML(item.name) + '<small>' + escapeHTML(item.filePath ? item.filePath : 'Documento de demostración') + '</small></span></td><td>' + escapeHTML(item.category || 'General') + '</td><td>' + escapeHTML(clientName(item.clientId)) + '</td><td><span class="identifier">' + escapeHTML(caseNumber(item.caseId)) + '</span></td><td>' + escapeHTML((item.extension || 'Archivo').toUpperCase()) + '</td><td>' + formatDate(item.modifiedAt) + '</td><td>' + formatBytes(item.size) + '</td><td><div class="action-row"><button class="table-action" data-action="open-document" data-id="' + item.id + '" title="Abrir con Windows">↗</button><button class="table-action" data-action="edit-document" data-id="' + item.id + '" title="Asignar datos">✎</button><button class="table-action" data-action="reveal-document" data-id="' + item.id + '" title="Mostrar en carpeta">⌕</button></div></td></tr>';
  }).join('');
  const folderBanner = state.data.workspace ? '<div class="folder-banner"><div><strong>Carpeta vinculada al sistema</strong><span>' + escapeHTML(state.data.workspace) + '</span></div><button class="button secondary" data-action="choose-folder">Cambiar carpeta</button></div>' : '';
  return pageHead('Documentos', 'Administra, consulta y organiza documentos de clientes, expedientes y trámites.', '<div class="doc-actions"><button class="button secondary" data-action="choose-folder">▰ Conectar carpeta</button><button class="button primary" data-action="register-files"><span>＋</span> Registrar archivos</button></div>') +
    folderBanner + '<section class="panel list-panel"><div class="doc-toolbar"><div class="filter-bar"><input id="pageFilter" placeholder="Buscar por nombre del documento..." value="' + escapeHTML(state.query) + '"><select><option>Categoría: Todas</option></select><select><option>Cliente: Todos</option></select></div><button class="link-button" data-action="clear-search">Limpiar</button></div><div class="table-wrap"><table><thead><tr><th>Nombre del documento</th><th>Categoría</th><th>Cliente</th><th>Expediente</th><th>Tipo</th><th>Fecha</th><th>Tamaño</th><th>Acciones</th></tr></thead><tbody>' + rows + '</tbody></table></div><footer>Mostrando ' + documents.length + ' documento' + (documents.length === 1 ? '' : 's') + '. Word, Excel, PowerPoint, PDF e imágenes se abren con la aplicación predeterminada de Windows.</footer></section>';
}

function renderComingSoon(view) {
  const labels = { users: ['Usuarios y roles', 'La administración de usuarios y niveles de acceso se incorporará en la siguiente iteración.'], reports: ['Reportes', 'Esta vista concentrará exportaciones y reportes del despacho jurídico.'], settings: ['Configuración', 'Aquí se gestionarán categorías documentales, preferencias y seguridad.'] };
  const copy = labels[view];
  return pageHead(copy[0], copy[1]) + '<section class="panel empty-card"><i>⚖</i><h2>Módulo en preparación</h2><p>La arquitectura de la fase 2 ya contempla este módulo. Ahora el prototipo funcional se concentra en clientes, expedientes, trámites y documentos.</p><button class="button primary" data-view-link="dashboard">Volver al panel</button></section>';
}

function render() {
  const renderers = { dashboard: renderDashboard, clients: renderClients, cases: renderCases, procedures: renderProcedures, documents: renderDocuments };
  appView.innerHTML = (renderers[state.view] || function () { return renderComingSoon(state.view); })();
  document.querySelectorAll('.nav-item').forEach(function (item) { item.classList.toggle('active', item.dataset.view === state.view); });
}

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(function () { toastElement.classList.remove('show'); }, 3300);
}

function optionList(items, selectedId, label) {
  return '<option value="">Sin ' + label + '</option>' + items.map(function (item) { return '<option value="' + item.id + '"' + (item.id === selectedId ? ' selected' : '') + '>' + escapeHTML(label === 'cliente' ? item.name : item.number) + '</option>'; }).join('');
}

function showEntityDialog(type, identifier) {
  const existing = type === 'client' ? findClient(identifier) : type === 'case' ? findCase(identifier) : state.data.procedures.find(function (item) { return item.id === identifier; });
  const isEdit = Boolean(existing);
  let title = '';
  let description = '';
  let fields = '';
  if (type === 'client') {
    title = isEdit ? 'Editar cliente' : 'Nuevo cliente';
    description = 'Registra la información principal para asociarla con expedientes y documentos.';
    fields = '<label class="field full">Nombre completo<input name="name" required value="' + escapeHTML(existing ? existing.name : '') + '" placeholder="Ej.: Cliente de ejemplo"></label><label class="field">Documento de identidad<input name="dni" required value="' + escapeHTML(existing ? existing.dni : '') + '"></label><label class="field">Teléfono<input name="phone" required value="' + escapeHTML(existing ? existing.phone : '') + '"></label><label class="field">Correo electrónico<input type="email" name="email" required value="' + escapeHTML(existing ? existing.email : '') + '"></label><label class="field">Estado<select name="status"><option' + (existing && existing.status === 'Activo' ? ' selected' : '') + '>Activo</option><option' + (existing && existing.status === 'Inactivo' ? ' selected' : '') + '>Inactivo</option></select></label>';
  } else if (type === 'case') {
    title = isEdit ? 'Editar expediente' : 'Nuevo expediente';
    description = 'Relaciona el expediente con su cliente, responsable y estado actual.';
    fields = '<label class="field">Número de expediente<input name="number" required value="' + escapeHTML(existing ? existing.number : 'EXP-2026-00' + (state.data.cases.length + 1)) + '"></label><label class="field">Cliente<select name="clientId" required>' + optionList(state.data.clients, existing ? existing.clientId : '', 'cliente') + '</select></label><label class="field full">Asunto<input name="subject" required value="' + escapeHTML(existing ? existing.subject : '') + '" placeholder="Ej.: Demanda de divorcio"></label><label class="field">Abogado responsable<input name="attorney" required value="' + escapeHTML(existing ? existing.attorney : 'Lic. ') + '"></label><label class="field">Fecha de apertura<input type="date" name="date" required value="' + escapeHTML(existing ? existing.date : new Date().toISOString().slice(0, 10)) + '"></label><label class="field full">Estado<select name="status"><option' + (existing && existing.status === 'En trámite' ? ' selected' : '') + '>En trámite</option><option' + (existing && existing.status === 'En revisión' ? ' selected' : '') + '>En revisión</option><option' + (existing && existing.status === 'En audiencia' ? ' selected' : '') + '>En audiencia</option><option' + (existing && existing.status === 'Concluido' ? ' selected' : '') + '>Concluido</option></select></label>';
  } else {
    title = isEdit ? 'Editar trámite' : 'Nuevo trámite';
    description = 'Registra el seguimiento y fecha límite de cada proceso jurídico.';
    fields = '<label class="field full">Nombre del trámite<input name="name" required value="' + escapeHTML(existing ? existing.name : '') + '" placeholder="Ej.: Presentación de demanda"></label><label class="field">Expediente<select name="caseId" required>' + optionList(state.data.cases, existing ? existing.caseId : '', 'expediente') + '</select></label><label class="field">Responsable<input name="owner" required value="' + escapeHTML(existing ? existing.owner : 'Lic. ') + '"></label><label class="field">Fecha límite<input type="date" name="due" required value="' + escapeHTML(existing ? existing.due : new Date().toISOString().slice(0, 10)) + '"></label><label class="field">Estado<select name="status"><option' + (existing && existing.status === 'En proceso' ? ' selected' : '') + '>En proceso</option><option' + (existing && existing.status === 'Pendiente' ? ' selected' : '') + '>Pendiente</option><option' + (existing && existing.status === 'Programado' ? ' selected' : '') + '>Programado</option><option' + (existing && existing.status === 'Finalizado' ? ' selected' : '') + '>Finalizado</option></select></label>';
  }
  document.getElementById('dialogContent').innerHTML = '<p class="dialog-eyebrow">REGISTRO JURÍDICO</p><h2>' + title + '</h2><p>' + description + '</p><div class="form-grid">' + fields + '</div><div class="dialog-actions"><button type="button" class="button secondary" data-action="close-entity">Cancelar</button><button class="button primary">' + (isEdit ? 'Guardar cambios' : 'Crear registro') + '</button></div>';
  document.getElementById('entityForm').dataset.type = type;
  document.getElementById('entityForm').dataset.id = existing ? existing.id : '';
  entityDialog.showModal();
}

function showDocumentDialog(identifier) {
  const item = state.data.documents.find(function (documentItem) { return documentItem.id === identifier; });
  if (!item) return;
  document.getElementById('documentDialogContent').innerHTML = '<p class="dialog-eyebrow">DOCUMENTO JURÍDICO</p><h2>' + escapeHTML(item.name) + '</h2><p>Asigna este archivo a un cliente, expediente y categoría para mantener la información organizada.</p><div class="form-grid"><label class="field full">Categoría<input name="category" required value="' + escapeHTML(item.category || 'General') + '" placeholder="Ej.: Contratos, Demandas, Pruebas"></label><label class="field">Cliente<select name="clientId">' + optionList(state.data.clients, item.clientId, 'cliente') + '</select></label><label class="field">Expediente<select name="caseId">' + optionList(state.data.cases, item.caseId, 'expediente') + '</select></label><label class="field full">Ubicación<input disabled value="' + escapeHTML(item.filePath || 'Documento de demostración sin archivo local vinculado') + '"></label></div><div class="dialog-actions"><button type="button" class="button secondary" data-action="close-document">Cancelar</button><button class="button primary">Guardar datos</button></div>';
  document.getElementById('documentForm').dataset.id = item.id;
  documentDialog.showModal();
}

function recordActivity(icon, text, detail) {
  state.data.activity.unshift({ icon: icon, text: text, detail: detail, time: 'Ahora' });
  state.data.activity = state.data.activity.slice(0, 6);
}

function saveEntity(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const values = Object.fromEntries(new FormData(form).entries());
  const type = form.dataset.type;
  const id = form.dataset.id;
  if (type === 'client') {
    const item = Object.assign({ id: id || 'c' + Date.now() }, values);
    if (id) state.data.clients = state.data.clients.map(function (client) { return client.id === id ? item : client; });
    else state.data.clients.unshift(item);
    recordActivity('♧', id ? 'Se actualizó un cliente' : 'Se registró un cliente', item.name);
  } else if (type === 'case') {
    const item = Object.assign({ id: id || 'e' + Date.now() }, values);
    if (id) state.data.cases = state.data.cases.map(function (caseItem) { return caseItem.id === id ? item : caseItem; });
    else state.data.cases.unshift(item);
    recordActivity('▣', id ? 'Se actualizó un expediente' : 'Se creó un expediente', item.number);
  } else {
    const item = Object.assign({ id: id || 't' + Date.now() }, values);
    if (id) state.data.procedures = state.data.procedures.map(function (procedure) { return procedure.id === id ? item : procedure; });
    else state.data.procedures.unshift(item);
    recordActivity('▤', id ? 'Se actualizó un trámite' : 'Se registró un trámite', item.name);
  }
  persist();
  entityDialog.close();
  render();
  showToast('Registro guardado correctamente.');
}

function saveDocument(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const id = form.dataset.id;
  const values = Object.fromEntries(new FormData(form).entries());
  state.data.documents = state.data.documents.map(function (item) { return item.id === id ? Object.assign({}, item, values) : item; });
  const documentItem = state.data.documents.find(function (item) { return item.id === id; });
  recordActivity('▧', 'Se actualizó la clasificación documental', documentItem.name);
  persist();
  documentDialog.close();
  render();
  showToast('Datos del documento actualizados.');
}

function addNativeDocuments(files) {
  if (!files || !files.length) return;
  let added = 0;
  files.forEach(function (file, index) {
    if (state.data.documents.some(function (item) { return item.filePath === file.filePath; })) return;
    state.data.documents.unshift({ id: file.id || 'd' + Date.now() + index, name: file.name, extension: file.extension, category: file.category || 'General', size: file.size, modifiedAt: file.modifiedAt || new Date().toISOString(), clientId: '', caseId: '', filePath: file.filePath });
    added += 1;
  });
  if (!added) return showToast('Los archivos seleccionados ya estaban registrados.');
  recordActivity('▧', 'Se registraron documentos locales', added + ' archivo' + (added === 1 ? '' : 's') + ' agregado' + (added === 1 ? '' : 's'));
  persist();
  state.view = 'documents';
  render();
  showToast(added + ' documento' + (added === 1 ? ' registrado.' : 's registrados.'));
}

async function chooseFolder() {
  const result = await window.desktopAPI.chooseFolder();
  if (result.canceled) return;
  state.data.workspace = result.folderPath;
  addNativeDocuments(result.files);
  if (!result.files.length) {
    persist();
    render();
    showToast('La carpeta fue vinculada; no contiene archivos accesibles.');
  }
}

async function openDocument(identifier, reveal) {
  const item = state.data.documents.find(function (documentItem) { return documentItem.id === identifier; });
  if (!item || !item.filePath) return showToast('Este es un documento de demostración. Registra un archivo local para abrirlo.');
  const error = reveal ? await window.desktopAPI.revealFile(item.filePath) : await window.desktopAPI.openFile(item.filePath);
  if (error) showToast('Windows no pudo abrir el archivo: ' + error);
}

function handleAction(action, identifier) {
  if (action === 'new-client') return showEntityDialog('client');
  if (action === 'new-case') return showEntityDialog('case');
  if (action === 'new-procedure') return showEntityDialog('procedure');
  if (action === 'edit-client' || action === 'view-client') return showEntityDialog('client', identifier);
  if (action === 'edit-case' || action === 'view-case') return showEntityDialog('case', identifier);
  if (action === 'edit-procedure') return showEntityDialog('procedure', identifier);
  if (action === 'register-files') return window.desktopAPI.pickFiles().then(addNativeDocuments);
  if (action === 'choose-folder') return chooseFolder();
  if (action === 'edit-document') return showDocumentDialog(identifier);
  if (action === 'open-document') return openDocument(identifier, false);
  if (action === 'reveal-document') return openDocument(identifier, true);
  if (action === 'clear-search') { state.query = ''; globalSearch.value = ''; render(); return; }
  if (action === 'close-entity') return entityDialog.close();
  if (action === 'close-document') return documentDialog.close();
}

document.querySelectorAll('.nav-item').forEach(function (button) {
  button.addEventListener('click', function () { state.view = button.dataset.view; state.query = ''; globalSearch.value = ''; render(); });
});

document.addEventListener('click', function (event) {
  const actionButton = event.target.closest('[data-action]');
  if (actionButton) handleAction(actionButton.dataset.action, actionButton.dataset.id);
  const viewButton = event.target.closest('[data-view-link]');
  if (viewButton) { state.view = viewButton.dataset.viewLink; state.query = ''; globalSearch.value = ''; render(); }
});

document.addEventListener('input', function (event) {
  if (event.target.id === 'pageFilter') { state.query = event.target.value; globalSearch.value = state.query; render(); }
});

globalSearch.addEventListener('input', function () { state.query = globalSearch.value; render(); });
document.getElementById('entityForm').addEventListener('submit', saveEntity);
document.getElementById('documentForm').addEventListener('submit', saveDocument);
document.getElementById('closeDialogButton').addEventListener('click', function () { entityDialog.close(); });
document.getElementById('closeDocumentDialogButton').addEventListener('click', function () { documentDialog.close(); });
document.addEventListener('keydown', function (event) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); globalSearch.focus(); }
});
window.desktopAPI.onSelectFilesFromMenu(function () { window.desktopAPI.pickFiles().then(addNativeDocuments); });

updateWorkspaceLabel();
render();
