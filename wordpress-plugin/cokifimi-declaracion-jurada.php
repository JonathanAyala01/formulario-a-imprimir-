<?php
/**
 * Plugin Name: COKIFIMI Declaracion Jurada
 * Description: Formulario React para la declaracion jurada digital de matricula.
 * Version: 1.0.0
 * Requires at least: 6.0
 * Requires PHP: 7.4
 * Author: Jonathan Ayala
 */

if (!defined('ABSPATH')) {
    exit;
}

define('COKIFIMI_DJ_VERSION', '1.0.0');
define('COKIFIMI_DJ_DIR', plugin_dir_path(__FILE__));
define('COKIFIMI_DJ_URL', plugin_dir_url(__FILE__));

function cokifimi_dj_manifest_candidates() {
    return array(
        COKIFIMI_DJ_DIR . 'build/manifest.json',
        COKIFIMI_DJ_DIR . 'build/.vite/manifest.json',
        COKIFIMI_DJ_DIR . 'dist/manifest.json',
        COKIFIMI_DJ_DIR . 'dist/.vite/manifest.json',
    );
}

function cokifimi_dj_locate_manifest() {
    foreach (cokifimi_dj_manifest_candidates() as $candidate) {
        if (file_exists($candidate)) {
            return $candidate;
        }
    }

    return '';
}

function cokifimi_dj_read_manifest() {
    $manifest_path = cokifimi_dj_locate_manifest();

    if (!$manifest_path) {
        return array();
    }

    $contents = file_get_contents($manifest_path);
    if ($contents === false) {
        return array();
    }

    $manifest = json_decode($contents, true);
    if (!is_array($manifest)) {
        return array();
    }

    return $manifest;
}

function cokifimi_dj_find_entry(array $manifest) {
    if (isset($manifest['index.html']) && is_array($manifest['index.html'])) {
        return $manifest['index.html'];
    }

    foreach ($manifest as $entry) {
        if (is_array($entry) && !empty($entry['isEntry'])) {
            return $entry;
        }
    }

    foreach ($manifest as $entry) {
        if (is_array($entry) && !empty($entry['file'])) {
            return $entry;
        }
    }

    return array();
}

function cokifimi_dj_enqueue_assets() {
    static $enqueued = false;

    if ($enqueued) {
        return true;
    }

    $manifest = cokifimi_dj_read_manifest();
    if (empty($manifest)) {
        return false;
    }

    $entry = cokifimi_dj_find_entry($manifest);
    if (empty($entry) || empty($entry['file'])) {
        return false;
    }

    $base_url = trailingslashit(COKIFIMI_DJ_URL . 'build');
    $script_url = $base_url . ltrim($entry['file'], '/');

    if (!empty($entry['css']) && is_array($entry['css'])) {
        foreach ($entry['css'] as $index => $css_file) {
            wp_enqueue_style(
                'cokifimi-dj-style-' . $index,
                $base_url . ltrim($css_file, '/'),
                array(),
                COKIFIMI_DJ_VERSION
            );
        }
    }

    wp_enqueue_script(
        'cokifimi-dj-app',
        $script_url,
        array(),
        COKIFIMI_DJ_VERSION,
        true
    );

    $enqueued = true;
    return true;
}

function cokifimi_dj_script_loader_tag($tag, $handle, $src) {
    if ($handle === 'cokifimi-dj-app') {
        return '<script type="module" src="' . esc_url($src) . '" id="' . esc_attr($handle) . '-js"></script>' . "\n";
    }

    return $tag;
}
add_filter('script_loader_tag', 'cokifimi_dj_script_loader_tag', 10, 3);

function cokifimi_dj_render_mount_point() {
    if (!cokifimi_dj_enqueue_assets()) {
        return '<div class="cokifimi-wordpress-shell"><div class="notice notice-warning"><p>El build del formulario todavia no esta disponible. Genera los assets con <code>npm run build</code>.</p></div></div>';
    }

    return '<div class="cokifimi-wordpress-shell"><div id="cokifimi-formulario-root"></div></div>';
}

function cokifimi_dj_shortcode() {
    return cokifimi_dj_render_mount_point();
}

function cokifimi_dj_register_shortcodes() {
    add_shortcode('cokifimi_declaracion_jurada', 'cokifimi_dj_shortcode');
    add_shortcode('cokifimi_formulario', 'cokifimi_dj_shortcode');
}
add_action('init', 'cokifimi_dj_register_shortcodes');

function cokifimi_dj_render_missing_build_notice() {
    if (!current_user_can('manage_options')) {
        return;
    }

    echo '<div class="notice notice-warning"><p><strong>COKIFIMI Declaracion Jurada:</strong> falta generar el build dentro de <code>wordpress-plugin/build</code>. Ejecuta <code>npm run build</code> antes de activar el plugin en produccion.</p></div>';
}

function cokifimi_dj_render_admin_page() {
    echo '<div class="wrap">';
    echo '<h1>Declaracion Jurada</h1>';
    echo '<p>Usa el shortcode <code>[cokifimi_declaracion_jurada]</code> en una pagina o entrada para mostrar el formulario en el sitio.</p>';
    echo cokifimi_dj_render_mount_point();
    echo '</div>';
}

function cokifimi_dj_register_admin_menu() {
    add_menu_page(
        'Declaracion Jurada',
        'Declaracion Jurada',
        'manage_options',
        'cokifimi-declaracion-jurada',
        'cokifimi_dj_render_admin_page',
        'dashicons-media-document',
        26
    );
}
add_action('admin_menu', 'cokifimi_dj_register_admin_menu');

function cokifimi_dj_admin_notices() {
    $screen = function_exists('get_current_screen') ? get_current_screen() : null;

    if (!$screen || $screen->id !== 'toplevel_page_cokifimi-declaracion-jurada') {
        return;
    }

    if (!cokifimi_dj_locate_manifest()) {
        cokifimi_dj_render_missing_build_notice();
    }
}
add_action('admin_notices', 'cokifimi_dj_admin_notices');
