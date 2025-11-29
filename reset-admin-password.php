<?php
/**
 * Reset Admin Password
 */

// Load WordPress
require_once(__DIR__ . '/wp-load.php');

// Set new password
$username = 'admin';
$new_password = 'Superside2025!';

$user = get_user_by('login', $username);

if ($user) {
    wp_set_password($new_password, $user->ID);

    echo "=== Admin Password Reset Successful ===\n\n";
    echo "Login URL: https://columbiapr-gufjp-studio.wp.build/wp-admin\n";
    echo "Username: " . $username . "\n";
    echo "Password: " . $new_password . "\n\n";
    echo "IMPORTANT: After logging in, please change this password!\n";
    echo "\nNext steps:\n";
    echo "1. Go to: https://columbiapr-gufjp-studio.wp.build/wp-admin\n";
    echo "2. Login with the credentials above\n";
    echo "3. Navigate to: Appearance → Themes\n";
    echo "4. Activate the 'Superside' theme\n";
} else {
    echo "Error: User '$username' not found!\n";
}
