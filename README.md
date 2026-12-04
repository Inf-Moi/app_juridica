# app_juridica - Fase 2

Prototipo de escritorio para Windows del Sistema de Gestión de Expedientes y Documentos Jurídicos. Esta entrega implementa el avance técnico solicitado para la fase 2.

## Módulos disponibles

- Panel principal con indicadores y actividad reciente.
- Registro y consulta de clientes.
- Registro y consulta de expedientes.
- Registro y seguimiento de trámites.
- Registro, búsqueda y clasificación de documentos.
- Asociación de documentos con clientes y expedientes.
- Almacenamiento local de los datos de demostración.

## Archivos locales y documentos Office

Desde el módulo Documentos se puede:

1. Usar Registrar archivos para seleccionar uno o varios archivos del equipo.
2. Usar Conectar carpeta para registrar los archivos de una carpeta local y sus subcarpetas.
3. Abrir un archivo registrado con la aplicación predeterminada de Windows. Por ejemplo, un archivo DOCX se abre con Word, XLSX con Excel y PPTX con PowerPoint cuando esos programas estén instalados.

La aplicación solamente lee los metadatos de archivos elegidos por el usuario y guarda sus referencias locales. No copia, modifica ni elimina los archivos originales.

## Ejecutar y empaquetar

1. Ejecuta npm install.
2. Inicia el prototipo con npm start.
3. Genera el instalador de Windows con npm run package.

El instalador resultante se guarda en release/app_juridica-Setup.exe.

## Alcance pendiente para fase 3

La fase final debe completar usuarios y roles, reportes, seguridad, validaciones más amplias, persistencia de base de datos, manuales y documentación técnica.
