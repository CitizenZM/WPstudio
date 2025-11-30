# Cell Digital - Hostinger Deployment Guide

## 📦 Package Contents

This WordPress installation includes:
- ✅ Cell Digital custom theme (wp-content/themes/superside)
- ✅ Minimal WordPress core files
- ✅ Database SQL file (celldigital-database.sql)
- ✅ All theme assets (images, videos, CSS, JS)

**Removed for optimization:**
- ❌ Default WordPress themes (Twenty Twenty Three, Four, Five)
- ❌ Default plugins (Akismet, Hello Dolly)

---

## 🚀 Hostinger Deployment Steps

### Step 1: Prepare Your Hostinger Account

1. Log in to your Hostinger account
2. Go to **Hosting** → Select your hosting plan
3. Open **File Manager** or connect via **FTP**

### Step 2: Upload WordPress Files

#### Option A: Using File Manager (Recommended)
1. In Hostinger File Manager, navigate to `public_html`
2. Delete any existing files in `public_html` (if fresh install)
3. Upload ALL WordPress files from your local directory:
   ```
   - wp-admin/
   - wp-content/
   - wp-includes/
   - All root PHP files (index.php, wp-config.php, etc.)
   ```
4. Wait for upload to complete (this may take 5-10 minutes)

#### Option B: Using FTP
1. Use an FTP client (FileZilla recommended)
2. Connect to your Hostinger account:
   - Host: Your domain or FTP hostname
   - Username: Your FTP username
   - Password: Your FTP password
   - Port: 21
3. Upload all WordPress files to `public_html`

### Step 3: Create MySQL Database

1. In Hostinger control panel, go to **Databases** → **MySQL Databases**
2. Click **Create New Database**
3. Fill in:
   - **Database Name**: `celldigital_wp` (or your preference)
   - **Database Username**: Create a new user
   - **Password**: Create a strong password
4. Click **Create**
5. **IMPORTANT**: Note down these credentials:
   ```
   Database Name: ___________________
   Database User: ___________________
   Database Password: ___________________
   Database Host: localhost (usually)
   ```

### Step 4: Import Database

1. Go to **phpMyAdmin** (found in Databases section)
2. Select your newly created database from the left sidebar
3. Click the **Import** tab
4. Click **Choose File** and select `celldigital-database.sql`
5. Click **Go** at the bottom
6. Wait for "Import has been successfully finished"

### Step 5: Configure wp-config.php

1. Open `wp-config.php` file (in public_html root)
2. Update the following lines with your database credentials:

```php
// ** Database settings ** //
define( 'DB_NAME', 'celldigital_wp' );     // Your database name
define( 'DB_USER', 'your_db_username' );   // Your database username
define( 'DB_PASSWORD', 'your_db_password' ); // Your database password
define( 'DB_HOST', 'localhost' );          // Usually 'localhost'
define( 'DB_CHARSET', 'utf8mb4' );
define( 'DB_COLLATE', '' );
```

3. Update the site URL (replace with your actual domain):

```php
define( 'WP_HOME', 'https://yourdomain.com' );
define( 'WP_SITEURL', 'https://yourdomain.com' );
```

4. Add these security keys (generate at: https://api.wordpress.org/secret-key/1.1/salt/):

```php
define('AUTH_KEY',         'put your unique phrase here');
define('SECURE_AUTH_KEY',  'put your unique phrase here');
define('LOGGED_IN_KEY',    'put your unique phrase here');
define('NONCE_KEY',        'put your unique phrase here');
define('AUTH_SALT',        'put your unique phrase here');
define('SECURE_AUTH_SALT', 'put your unique phrase here');
define('LOGGED_IN_SALT',   'put your unique phrase here');
define('NONCE_SALT',       'put your unique phrase here');
```

5. Save the file

### Step 6: Update Database URLs

1. Go to **phpMyAdmin** → Select your database
2. Click **SQL** tab
3. Run these queries (replace `yourdomain.com` with your actual domain):

```sql
-- Update site URL
UPDATE wp_options SET option_value = 'https://yourdomain.com' WHERE option_name = 'siteurl';
UPDATE wp_options SET option_value = 'https://yourdomain.com' WHERE option_name = 'home';

-- Update admin email (optional)
UPDATE wp_options SET option_value = 'your-email@domain.com' WHERE option_name = 'admin_email';
```

4. Click **Go**

### Step 7: Access Your Website

1. Visit: `https://yourdomain.com`
2. Your Cell Digital website should now be live! 🎉

### Step 8: WordPress Admin Login

1. Visit: `https://yourdomain.com/wp-admin`
2. Default credentials (CHANGE IMMEDIATELY):
   - **Username**: `admin`
   - **Password**: `changeme123` (or use password reset)
3. Go to **Users** → **Your Profile** and change password

---

## 🔧 Post-Deployment Configuration

### Update Permalinks
1. Log into WordPress Admin
2. Go to **Settings** → **Permalinks**
3. Select **Post name** (recommended)
4. Click **Save Changes**

### Verify Theme Activation
1. Go to **Appearance** → **Themes**
2. Ensure **Cell Digital** theme is active
3. If not, click **Activate**

### Create Homepage
1. Go to **Pages** → **All Pages**
2. Find the "Home" page
3. Go to **Settings** → **Reading**
4. Set "Your homepage displays" to **A static page**
5. Select "Home" as the homepage
6. Click **Save Changes**

---

## 🔒 Security Recommendations

1. **Change Admin Username**: Create a new admin user and delete the default "admin" user
2. **Strong Password**: Use a password manager to generate strong passwords
3. **SSL Certificate**: Enable SSL in Hostinger (usually free with Let's Encrypt)
4. **File Permissions**:
   - Directories: 755
   - Files: 644
   - wp-config.php: 600
5. **Disable File Editing**: Add to wp-config.php:
   ```php
   define( 'DISALLOW_FILE_EDIT', true );
   ```

---

## 📁 File Structure

```
public_html/
├── wp-admin/                 # WordPress admin files
├── wp-content/
│   ├── themes/
│   │   └── superside/        # Cell Digital theme
│   ├── uploads/              # Media uploads folder
│   ├── database/             # SQLite database (not used with MySQL)
│   └── mu-plugins/           # SQLite integration (not needed)
├── wp-includes/              # WordPress core files
├── index.php                 # Main entry point
├── wp-config.php             # Configuration file (UPDATE THIS!)
└── [other WP core files]
```

---

## ⚠️ Troubleshooting

### "Error establishing database connection"
- Check wp-config.php database credentials
- Verify database exists in phpMyAdmin
- Confirm database user has proper permissions

### "Page not found" or 404 errors
- Go to Settings → Permalinks and click Save Changes
- Check .htaccess file exists and is writable

### White screen or errors
- Enable WP_DEBUG in wp-config.php:
  ```php
  define( 'WP_DEBUG', true );
  define( 'WP_DEBUG_LOG', true );
  ```
- Check error logs in wp-content/debug.log

### Theme not displaying correctly
- Verify all theme files uploaded correctly
- Check wp-content/themes/superside/ folder exists
- Clear browser cache

---

## 📞 Support Resources

- **Hostinger Support**: https://support.hostinger.com
- **WordPress Codex**: https://codex.wordpress.org
- **Cell Digital Theme**: All files in wp-content/themes/superside/

---

## ✅ Deployment Checklist

- [ ] All WordPress files uploaded to public_html
- [ ] MySQL database created in Hostinger
- [ ] Database SQL file imported successfully
- [ ] wp-config.php updated with database credentials
- [ ] Site URL updated in wp-config.php
- [ ] Database URLs updated via SQL queries
- [ ] Website loads at your domain
- [ ] WordPress admin accessible
- [ ] Admin password changed
- [ ] Cell Digital theme activated
- [ ] Homepage set to static "Home" page
- [ ] Permalinks updated
- [ ] SSL certificate enabled

---

**Default Admin Credentials** (CHANGE IMMEDIATELY):
- Username: `admin`
- Password: Reset via wp-login.php?action=lostpassword

**Site Info**:
- Theme: Cell Digital (superside)
- Tagline: Paid to Perform. Partners to Scale.
- Database: celldigital-database.sql

---

Good luck with your deployment! 🚀
