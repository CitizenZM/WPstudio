<?php
/**
 * Activate Superside Theme
 * Run this file to activate the Superside theme
 */

// Load WordPress
require_once(__DIR__ . '/wp-load.php');

// Activate the Superside theme
$theme = 'superside';

if (switch_theme($theme)) {
    echo "Success! The Cell Digital theme has been activated.\n";
    echo "Site URL: " . get_site_url() . "\n";
    echo "Active Theme: " . wp_get_theme()->get('Name') . "\n";
} else{
    // Try using the direct method
    update_option('template', $theme);
    update_option('stylesheet', $theme);
    echo "Theme activation attempted via options update.\n";
    echo "Current template: " . get_option('template') . "\n";
    echo "Current stylesheet: " . get_option('stylesheet') . "\n";
}

// Update the site title to Cell Digital
update_option('blogname', 'Cell Digital');
update_option('blogdescription', 'Paid to Perform. Partners to Scale.');

echo "\nSite title updated to: " . get_option('blogname') . "\n";
echo "Done!\n";
