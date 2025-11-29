# GitHub Deployment Guide

Your Superside landing page is ready to deploy! Follow these steps to push it to GitHub and enable GitHub Pages.

## ✅ What's Done

- ✅ Git repository initialized
- ✅ All files committed (30 files, 3288 lines)
- ✅ .gitignore configured
- ✅ README.md created

## 🚀 Next Steps

### Step 1: Update Your Git Email (Important!)

First, update your git config with your actual GitHub email:

```bash
cd "C:\Users\barro\Studio\Opus 4.5 Test"

# Replace with your actual GitHub email
git config user.email "YOUR_GITHUB_EMAIL@example.com"

# Optional: Set globally so it applies to all repos
git config --global user.email "YOUR_GITHUB_EMAIL@example.com"
git config --global user.name "Barron Zuo"
```

To verify:
```bash
git config user.email
git config user.name
```

### Step 2: Create GitHub Repository

**Option A: Via GitHub Website (Recommended)**

1. Go to https://github.com/new
2. Repository name: `superside-landing-page` (or any name you prefer)
3. Description: "Modern landing page with dark theme, video backgrounds, and cursor animations"
4. Choose **Public** (required for free GitHub Pages)
5. **DO NOT** initialize with README (we already have one)
6. Click **Create repository**

**Option B: Via GitHub CLI (if you have `gh` installed)**

```bash
cd "C:\Users\barro\Studio\Opus 4.5 Test"
gh repo create superside-landing-page --public --source=. --remote=origin
```

### Step 3: Add Remote and Push

After creating the repository on GitHub, you'll see a page with setup commands. Copy your repository URL, then run:

```bash
cd "C:\Users\barro\Studio\Opus 4.5 Test"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/superside-landing-page.git

# Rename branch to main (GitHub's default)
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub: `https://github.com/YOUR_USERNAME/superside-landing-page`
2. Click **Settings** (top menu)
3. In the left sidebar, click **Pages**
4. Under "Source":
   - Branch: Select **main**
   - Folder: Select **/ (root)**
5. Click **Save**

### Step 5: Access Your Live Site

After a few minutes, your site will be live at:

```
https://YOUR_USERNAME.github.io/superside-landing-page/superside-final.html
```

**Important**: You need to include `superside-final.html` in the URL because that's the main HTML file.

### Step 6: Create Homepage Redirect (Optional)

To make the site accessible at `https://YOUR_USERNAME.github.io/superside-landing-page/`:

**Option A: Rename the file**
```bash
cd "C:\Users\barro\Studio\Opus 4.5 Test"
git mv superside-final.html index.html
git mv superside-final.css style.css
git mv superside-final.js script.js

# Update HTML to reference new CSS/JS names
# Then commit and push
git commit -m "Rename files for GitHub Pages homepage"
git push
```

**Option B: Create index.html redirect**
```bash
cd "C:\Users\barro\Studio\Opus 4.5 Test"
```

Then create a new `index.html`:
```html
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="refresh" content="0; url=superside-final.html">
    <title>Redirecting...</title>
</head>
<body>
    <p>Redirecting to <a href="superside-final.html">landing page</a>...</p>
</body>
</html>
```

Commit and push:
```bash
git add index.html
git commit -m "Add homepage redirect"
git push
```

## 📝 Quick Command Reference

### Check Status
```bash
git status
```

### Add New Files
```bash
git add .
```

### Commit Changes
```bash
git commit -m "Your commit message"
```

### Push to GitHub
```bash
git push
```

### Pull Latest Changes
```bash
git pull
```

### View Remote URL
```bash
git remote -v
```

## 🔧 Troubleshooting

### "Permission denied" error when pushing

You need to authenticate with GitHub:

**Option 1: Using Personal Access Token**
1. Go to https://github.com/settings/tokens
2. Generate new token (classic)
3. Select scopes: `repo`, `workflow`
4. Copy the token
5. When pushing, use token as password

**Option 2: Using GitHub CLI**
```bash
gh auth login
```

**Option 3: Using SSH**
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to GitHub
# Copy the public key and add it to GitHub Settings > SSH Keys
```

### Large file error

GitHub has a 100MB file size limit. If you get an error:

```bash
# Remove large files from git history
git rm --cached assets/LARGE_FILE.mp4
git commit -m "Remove large file"

# Add to .gitignore
echo "assets/LARGE_FILE.mp4" >> .gitignore
git add .gitignore
git commit -m "Update gitignore"
```

Consider hosting large videos elsewhere (YouTube, Vimeo, CDN) and embedding them.

### Site not updating

GitHub Pages can take 5-10 minutes to update. To force a rebuild:

```bash
# Make a small change
git commit --allow-empty -m "Trigger rebuild"
git push
```

## 🎯 Update README with Live URL

After deployment, update your README.md:

```bash
cd "C:\Users\barro\Studio\Opus 4.5 Test"
```

Edit `README.md` and replace:
```markdown
**[View Live Site](https://YOUR-USERNAME.github.io/opus-4.5-test/superside-final.html)** _(Update after deployment)_
```

With:
```markdown
**[View Live Site](https://YOUR-USERNAME.github.io/superside-landing-page/superside-final.html)**
```

Then commit and push:
```bash
git add README.md
git commit -m "Update README with live site URL"
git push
```

## 📊 Repository Stats

Your repository includes:
- **30 files**
- **3,288 lines of code**
- **HTML, CSS, JavaScript**
- **Video and image assets**
- **Complete documentation**

## 🎉 Success Checklist

After completing all steps, verify:

- [ ] Repository created on GitHub
- [ ] Code pushed successfully
- [ ] GitHub Pages enabled
- [ ] Site accessible at live URL
- [ ] All assets loading correctly
- [ ] Cursor animation working
- [ ] Videos playing
- [ ] Responsive on mobile

## 📧 Need Help?

If you encounter issues:
1. Check GitHub's status page: https://www.githubstatus.com/
2. Review GitHub Pages documentation: https://docs.github.com/en/pages
3. Check repository Actions tab for build errors
4. Ensure your repository is Public (required for free GitHub Pages)

---

**Ready to deploy!** 🚀

Follow Steps 1-5 above to get your site live on GitHub Pages.
