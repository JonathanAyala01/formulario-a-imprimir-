# COKIFIMI Declaracion Jurada WordPress Plugin

Este directorio contiene el plugin instalable para WordPress.

## Estructura

- `cokifimi-declaracion-jurada.php`: archivo principal del plugin
- `build/`: carpeta principal con los diseños y estilos del formulario

## Instalacion


1. Copia la carpeta `wordpress-plugin/` dentro de `wp-content/plugins/`
2. Activa el plugin desde el admin de WordPress

## Uso

- Shortcode principal: `[cokifimi_declaracion_jurada]`
- Shortcode alternativo: `[cokifimi_formulario]`

## Comportamiento

- El formulario se monta dentro de WordPress sin romper el modo desarrollo local.
- Los borradores siguen guardandose en `localStorage`.
- Si falta el build, el plugin muestra una advertencia en el admin en lugar de fallar.
