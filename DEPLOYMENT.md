# Deployment Guide

## Current Status
Repository is ready to push to GitHub. npm install is blocked by corporate firewall (403 Forbidden).

## Option 1: Deploy When Network Access is Available

### Prerequisites
- GitHub account
- npm access (from home network or after IT configures proxy)

### Steps

#### 1. Create GitHub Repository
Go to https://github.com/new and create a repository named `EnterpriseAI`
- **Do not** initialize with README, .gitignore, or license
- Choose Public or Private based on your needs

#### 2. Push to GitHub
```bash
cd C:/Users/gbaran/EnterpriseAI

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/EnterpriseAI.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

#### 3. Install Dependencies (requires npm access)
```bash
# From home network or after IT configures npm proxy
npm install
```

If you get npm 403 errors, configure corporate proxy:
```bash
npm config set proxy http://proxy-server:port
npm config set https-proxy http://proxy-server:port
```

#### 4. Test Locally
```bash
npm run dev
```
Visit http://localhost:5173 to see the dashboard

#### 5. Deploy to GitHub Pages
```bash
# Build and deploy
npm run deploy
```

Your site will be available at:
`https://YOUR_USERNAME.github.io/EnterpriseAI/`

## Option 2: Manual GitHub Pages Deployment

If npm is still blocked:

1. Push code to GitHub (Steps 1-2 above)

2. Go to your repository settings on GitHub
   - Navigate to: Settings > Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` (create if needed)
   - Folder: `/ (root)`

3. Create a simple `gh-pages` branch manually:
```bash
git checkout --orphan gh-pages
git rm -rf .
echo "Coming soon" > index.html
git add index.html
git commit -m "Initial gh-pages"
git push origin gh-pages
git checkout main
```

## Option 3: Alternative Deployment Platforms

### Netlify
1. Go to https://netlify.com
2. Connect your GitHub repository
3. Build command: `npm run build`
4. Publish directory: `dist`

### Vercel
1. Go to https://vercel.com
2. Import your GitHub repository
3. Framework preset: Vite
4. Deploy

## Troubleshooting

### npm 403 Errors
- **Cause:** Corporate firewall blocking npm registry
- **Solution:** Use home network or contact IT for proxy configuration

### Certificate Errors
```bash
# Temporary fix (not recommended for production)
npm config set strict-ssl false
```

### Git Push Authentication
If prompted for credentials:
```bash
# Use personal access token instead of password
# Generate at: https://github.com/settings/tokens
```

## Files Ready for Deployment

✅ Source code: `src/App.jsx`, `src/main.jsx`
✅ Configuration: `package.json`, `vite.config.js`
✅ Entry point: `index.html`
✅ Git ready: `.gitignore`, `README.md`
✅ Documentation: `STRUCTURE.md`, `DEPLOYMENT.md`

## Next Steps

1. Create GitHub repository
2. Push code: `git push -u origin main`
3. Install dependencies (when npm access available)
4. Deploy with `npm run deploy`

Need help? Check README.md for more details.
