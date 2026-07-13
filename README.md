# COKIFIMI Declaracion Jurada

Este proyecto ahora esta preparado como una aplicacion React que puede compilarse dentro de un plugin de WordPress.

## Desarrollo local

1. Instala dependencias con `npm install`
2. Ejecuta `npm run dev`
3. Abre la app en `http://localhost:3000`

## Plugin de WordPress

El build de produccion se genera dentro de `wordpress-plugin/build/`.

1. Compila con `npm run build`
2. Copia la carpeta `wordpress-plugin/` dentro de `wp-content/plugins/` de tu sitio
3. Activa el plugin en WordPress
4. Usa el shortcode `[cokifimi_declaracion_jurada]`

Tambien tenes disponible el shortcode alternativo `[cokifimi_formulario]`.

## Notas

- El formulario sigue usando `localStorage` para guardar el borrador en el navegador.
- Si el build no existe todavia, el plugin muestra una advertencia en el admin en lugar de romperse.
