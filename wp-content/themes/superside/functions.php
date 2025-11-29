<?php
/**
 * Superside Theme Functions
 */

// Enqueue styles and scripts
function superside_enqueue_assets() {
    // Enqueue Google Fonts
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Raleway:wght@400;500;600;700;800;900&display=swap', array(), null);

    // Enqueue main stylesheet
    wp_enqueue_style('superside-style', get_template_directory_uri() . '/superside-final.css', array(), '1.0');

    // Enqueue JavaScript
    wp_enqueue_script('superside-script', get_template_directory_uri() . '/superside-final.js', array(), '1.0', true);
}
add_action('wp_enqueue_scripts', 'superside_enqueue_assets');

// Theme support
function superside_theme_support() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
}
add_action('after_setup_theme', 'superside_theme_support');

// Remove admin bar for cleaner frontend
add_filter('show_admin_bar', '__return_false');
