<?php
/**
 * Get WordPress Admin Information
 */

// Load WordPress
require_once(__DIR__ . '/wp-load.php');

echo "=== WordPress Admin Information ===\n\n";

// Get all admin users
$admin_users = get_users(array('role' => 'administrator'));

if (!empty($admin_users)) {
    echo "Found " . count($admin_users) . " administrator(s):\n\n";

    foreach ($admin_users as $user) {
        echo "Username: " . $user->user_login . "\n";
        echo "Email: " . $user->user_email . "\n";
        echo "Display Name: " . $user->display_name . "\n";
        echo "---\n";
    }

    echo "\nTo log in, go to: " . wp_login_url() . "\n";
    echo "\nIf you don't know the password, you can:\n";
    echo "1. Use 'Lost your password?' link on the login page\n";
    echo "2. Or I can create a new admin user for you\n";
} else {
    echo "No administrator users found!\n";
    echo "Would you like me to create an admin user? (Run create-admin-user.php)\n";
}

echo "\nSite URL: " . get_site_url() . "\n";
echo "Admin URL: " . admin_url() . "\n";
