# app_judicial

Aplicación de escritorio para Windows orientada a la gestión de expedientes y documentos jurídicos.

## Versión final del proyecto

**10.0.1**

El identificador técnico del proyecto y del repositorio se conserva como `app_juridica` para mantener compatibilidad con GitHub y las actualizaciones. La marca visible de la aplicación es **app-judicial**.

## Módulos funcionales

- Panel principal y actividad reciente.
- Clientes.
- Expedientes.
- Trámites.
- Gestión documental.
- Usuarios.
- Roles y permisos.
- Reportes y exportación CSV.
- Configuración institucional.
- Respaldo y restauración de datos.
- Comprobación y descarga de actualizaciones.

## Gestión documental

La aplicación funciona como un archivero jurídico digital sobre el sistema de archivos de Windows: los documentos originales permanecen en sus carpetas y la aplicación administra sus rutas, metadatos, categorías y relaciones con clientes, expedientes y trámites.

Las operaciones normales son no destructivas:

- **Conectar carpeta:** incorpora la carpeta al catálogo sin mover sus archivos.
- **Actualizar catálogo:** vuelve a leer las carpetas vinculadas.
- **Desconectar todas:** elimina la relación con las carpetas y retira los registros asociados sin borrar archivos físicos.
- **Limpiar catálogo:** elimina únicamente los registros internos del catálogo.
- **Quitar documento:** elimina solo la referencia interna.
- **Abrir:** utiliza la aplicación predeterminada de Windows.
- **Mostrar ubicación:** abre el Explorador de Windows en la carpeta del documento.
- **Guardar copia:** permite guardar una copia mediante un cuadro de diálogo del sistema.

Se ignoran archivos temporales de Office como `~$archivo.docx`, archivos ocultos y artefactos técnicos (`node_modules`, `release`, `dist`, `build`, `.git`, entre otros).

## Acceso y roles

Se incluyen tres roles locales:

| Rol | Alcance |
|---|---|
| Administrador | Todos los módulos, usuarios, roles, configuración, respaldos y reportes. |
| Abogado | Clientes, expedientes, trámites, documentos y reportes. |
| Administrativo | Gestión operativa de clientes, expedientes, trámites, documentos y reportes. |

Credenciales iniciales de demostración:

- **Administrador:** `admin@app-juridica.local` / `Admin123!`
- **Abogado:** `abogado@app-juridica.local` / `Abogado123!`
- **Administrativo:** `administrativo@app-juridica.local` / `AdminOperativo123!`

Se recomienda cambiar las contraseñas desde **Configuración → Seguridad** después del primer acceso.

## Almacenamiento

La aplicación utiliza almacenamiento local del perfil de Electron para el catálogo, configuración, usuarios, auditoría y metadatos. Los archivos jurídicos continúan en las carpetas de Windows seleccionadas por el usuario.

No se requiere PostgreSQL, IIS ni un servidor web para ejecutar el prototipo de escritorio.

## Desarrollo local

```powershell
npm install
npm start
```

Durante el desarrollo el actualizador automático permanece desactivado.

## Generar el instalador

```powershell
npm run package
```

La configuración genera un instalador Windows NSIS y los artefactos necesarios para actualización. El script de empaquetado utiliza `--publish never`, por lo que generar el instalador no publica automáticamente una Release.

## Actualización automática

La aplicación utiliza `electron-updater` con GitHub Releases como proveedor.

Flujo:

```text
App instalada
   ↓
Buscar actualización
   ↓
GitHub Releases
   ↓
Nueva versión disponible
   ↓
Descarga automática
   ↓
Usuario reinicia
   ↓
Nueva versión instalada
```

También existe **Ayuda → Buscar actualizaciones** y el botón de actualización en la interfaz.

La versión publicada debe coincidir con `package.json`. Para esta entrega la versión objetivo es:

`10.0.1`

La Release correspondiente debe utilizar el tag:

`v10.0.1`

## Publicación de una nueva versión

1. Cambiar la versión de `package.json` y `package-lock.json`.
2. Ejecutar `npm install`.
3. Ejecutar `npm run package`.
4. Crear la GitHub Release correspondiente.
5. Adjuntar el instalador NSIS, `latest.yml` y el `.blockmap` de la misma compilación.
6. Publicar la Release, no como Draft.

No se incluyen tokens de GitHub dentro de la aplicación.

## Respaldo y restauración

Desde **Reportes** o **Configuración** se puede exportar un respaldo JSON del catálogo, configuración, usuarios y auditoría. También puede restaurarse un respaldo válido desde el mismo módulo.

## Control de calidad

Antes de cada publicación se recomienda verificar:

- Inicio de sesión con los tres roles.
- Permisos por rol.
- CRUD de clientes, expedientes, trámites y usuarios.
- Registro y clasificación de documentos.
- Archivos temporales `~$` ignorados.
- Apertura de PDF, Word y Excel cuando estén disponibles.
- Desconexión de carpetas sin eliminación física.
- Limpieza del catálogo sin eliminación física.
- Exportación y restauración de respaldo.
- Búsqueda manual de actualizaciones.
- Instalación y actualización del instalador NSIS.

## Cierre Fase 3

La versión 10.0.1 integra autenticación, roles, administración, gestión documental avanzada, papelera, versionado, historial de expedientes, reportes, respaldo/restauración y actualización automática.

### Publicación
Las releases de Windows se publican mediante GitHub Actions al enviar una etiqueta `v*`. Ejemplo:

```powershell
git tag v10.0.1
git push origin v10.0.1
```

GitHub Actions genera el instalador NSIS y publica el artefacto junto con `latest.yml` y el `.blockmap`.

## Cierre de QA 10.0.1

La revisión de cierre agregó favoritos y etiquetas documentales, preservación de clasificación/relaciones durante los reescaneos, manejo de carpetas no disponibles y protección para mantener al menos un administrador activo. También se verificó el mapeo de acciones/vistas y la consistencia del lockfile.

La única validación pendiente es la ejecución física de Electron/NSIS en Windows real. Este entorno no pudo completar la descarga/instalación del runtime de Electron ni ejecutar de forma fiable una emulación gráfica headless. La construcción final debe hacerse en el equipo Windows del proyecto o mediante el workflow de GitHub Actions incluido.
