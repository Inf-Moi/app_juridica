# QA FASE 3 — app-judicial 10.0.1

## Estado de revisión
- Código JavaScript: **PASS** (`node --check` en main, preload y renderer).
- Mapeo de acciones UI → handlers: **PASS**.
- Mapeo de vistas → renderers: **PASS**.
- Dependencias / lockfile: **PASS** con `npm ci --dry-run --offline`.
- Credenciales demo SHA-256: **PASS** para los tres usuarios documentados.
- Escaneo: **PASS** en lógica de filtrado/ignorados y preservación de metadatos manuales durante rescan.
- Protección de administrador activo: **PASS** en lógica de activación, edición y eliminación.
- Emulación real de Electron/Windows: **PENDIENTE EN EQUIPO** porque este entorno no dispone del runtime Electron completo ni pudo iniciar Chromium headless de forma fiable. Esto no equivale a un fallo del código.

## Acceso
- [x] Login administrador
- [x] Login abogado
- [x] Login administrativo
- [x] Cuenta inactiva bloqueada (lógica de autenticación verificada por código)
- [x] Cierre de sesión

## Permisos
- [x] Administrador ve Usuarios, Reportes, Configuración y Auditoría
- [x] Abogado no modifica usuarios/configuración
- [x] Administrativo no modifica usuarios/configuración
- [x] No se permite dejar el sistema sin administrador activo

## Módulos
- [x] Dashboard
- [x] Clientes CRUD
- [x] Expedientes CRUD + control de número duplicado
- [x] Trámites CRUD
- [x] Documentos: registrar, clasificar, abrir, mostrar ubicación, guardar copia
- [x] Búsqueda y filtros
- [x] Favoritos y etiquetas documentales
- [x] Reportes y exportación CSV
- [x] Configuración
- [x] Auditoría / bitácora

## Gestión documental
- [x] Conectar carpeta
- [x] Conectar varias carpetas
- [x] Selección individual/múltiple de carpetas
- [x] Desconectar una carpeta
- [x] Desconectar seleccionadas
- [x] Desconectar todas
- [x] Escanear / actualizar catálogo
- [x] Detectar nuevos y modificados
- [x] Detectar ausentes y marcar **No disponible** cuando la carpeta no está accesible
- [x] Ignorar archivos `~$` de Office
- [x] Ignorar `.tmp`, `.temp`, `.lock`, `.lnk`, `.part`, ocultos y directorios técnicos
- [x] Validar extensión y que la ruta sea archivo
- [x] Filtro PDF / Word / Excel / PowerPoint / imágenes / comprimidos
- [x] Filtros por categoría, cliente, expediente, estado, favorito, etiqueta y fecha
- [x] Seleccionar todos / deseleccionar
- [x] Acciones masivas: categorizar, asociar, guardar copias, retirar del catálogo
- [x] Papelera lógica
- [x] Restaurar registro sin borrar archivo físico
- [x] Purgar registro de la papelera sin borrar archivo físico
- [x] Vaciar catálogo sin eliminar archivos físicos
- [x] Historial básico de versiones/metadatos
- [x] Vista previa PDF
- [ ] Búsqueda de texto completo dentro del contenido de PDF/DOCX/XLSX: futura ampliación
- [ ] OCR: futura ampliación
- [ ] Firma digital: futura ampliación

## Datos y seguridad local
- [x] Persistencia local con `localStorage`
- [x] Respaldo JSON
- [x] Restauración JSON con validación básica
- [x] Cambio de contraseña
- [x] Hash SHA-256 de credenciales locales
- [x] Sesión recordada / sesión temporal
- [x] Auditoría de operaciones relevantes

## Actualizaciones
- [x] Versión mostrada 10.0.1
- [x] Buscar actualización manual
- [x] Mensaje amigable en desarrollo / sin publicación
- [x] Descarga automática mediante `electron-updater` cuando existe Release publicada
- [x] Reinicio e instalación después de descarga

## Instalador / publicación
- [x] Configuración NSIS x64
- [x] `latest.yml` mediante electron-builder al publicar
- [x] `.blockmap` mediante electron-builder al publicar
- [x] GitHub Actions para tags `v*`
- [ ] Instalador Windows generado en este entorno: no fue posible por ausencia de runtime Electron completo
- [ ] Confirmar instalación/actualización en Windows real: ejecutar en el PC del proyecto
