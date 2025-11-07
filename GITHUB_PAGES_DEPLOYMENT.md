# GitHub Pages Deployment Guide for Optimal Light Website

## Prerequisites
- GitHub account
- Git installed on your computer

## Step-by-Step Deployment Instructions

### 1. Initialize Git Repository (if not already done)
```bash
cd /Users/jjaha00/Personal/optimalLights
git init
```

### 2. Create GitHub Repository
1. Go to [GitHub.com](https://github.com)
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name it `optimalLights` (or any name you prefer)
5. Make sure it's **Public** (required for free GitHub Pages)
6. Don't initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

### 3. Connect Local Repository to GitHub
Replace `YOUR_USERNAME` with your actual GitHub username:
```bash
git remote add origin https://github.com/YOUR_USERNAME/optimalLights.git
git branch -M main
```

### 4. Add and Commit All Files
```bash
git add .
git commit -m "Initial commit - Optimal Light website with floating chat"
git push -u origin main
```

### 5. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "GitHub Actions"
5. The workflow will automatically trigger

### 6. Wait for Deployment
- Go to the "Actions" tab in your repository
- You'll see the deployment workflow running
- Wait for it to complete (usually 2-3 minutes)
- Once complete, your site will be available at: `https://YOUR_USERNAME.github.io/optimalLights/`

## Important Notes

### Domain Structure
- Your website will be available at: `https://YOUR_USERNAME.github.io/optimalLights/`
- All links and assets are configured to work with this path structure

### Automatic Updates
- Every time you push changes to the `main` branch, the site will automatically rebuild and deploy
- No manual intervention needed after initial setup

### Custom Domain (Optional)
If you want to use your own domain (like `www.optimallight.sa`):
1. Add a `CNAME` file in the `public` folder with your domain
2. Configure your domain's DNS to point to GitHub Pages
3. Enable HTTPS in repository settings

### Making Updates
To update your website:
```bash
# Make your changes to the code
git add .
git commit -m "Description of your changes"
git push
```

The site will automatically update within 2-3 minutes.

## Troubleshooting

### If Build Fails
- Check the "Actions" tab for error details
- Common issues:
  - Missing dependencies (run `npm install` locally first)
  - TypeScript errors (fix before pushing)
  - Image optimization issues (already handled in config)

### If Links Don't Work
- All internal links use Next.js `Link` component (already implemented)
- External links (WhatsApp, PDF) work as expected

### File Structure
Your deployed site will have:
- Static HTML, CSS, and JavaScript files
- All images optimized for web
- PDF catalog available for download
- Favicon properly configured

## Repository Structure
```
optimalLights/
├── .github/workflows/deploy.yml    # Auto-deployment
├── public/
│   ├── .nojekyll                   # Prevents Jekyll processing
│   ├── favicon.ico                 # Custom favicon
│   └── assets/                     # PDF and other assets
├── src/                            # Source code
└── out/                            # Built files (auto-generated)
```

## Next Steps
1. Follow steps 1-6 above
2. Share the GitHub Pages URL: `https://YOUR_USERNAME.github.io/optimalLights/`
3. Test all functionality (WhatsApp links, PDF download, floating chat)
4. Consider setting up a custom domain if needed

Your website is fully optimized for GitHub Pages deployment with automatic builds and all interactive features working perfectly!