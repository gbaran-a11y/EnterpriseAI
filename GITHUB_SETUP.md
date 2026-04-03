# GitHub Setup - Step by Step

## Step 1: Create GitHub Repository

### Via Web Browser:

1. **Open GitHub** in your browser: https://github.com/new

2. **Repository settings:**
   - **Repository name:** `EnterpriseAI`
   - **Description:** (optional) "Enterprise AI Activation & Delivery Platform"
   - **Visibility:** Choose Public or Private
   - ⚠️ **IMPORTANT:** Do NOT check these boxes:
     - [ ] Add a README file
     - [ ] Add .gitignore
     - [ ] Choose a license

3. Click **"Create repository"**

## Step 2: Note Your GitHub Username

You'll see a page with setup instructions. Note your username from the URL:
```
https://github.com/YOUR_USERNAME/EnterpriseAI
```

## Step 3: Connect and Push (Run These Commands)

Open your terminal/Git Bash and run:

```bash
# Navigate to project
cd C:/Users/gbaran/EnterpriseAI

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/EnterpriseAI.git

# Verify remote was added
git remote -v

# Rename branch to main (if not already)
git branch -M main

# Push to GitHub
git push -u origin main
```

### If prompted for credentials:

**GitHub no longer accepts passwords!** You need a Personal Access Token (PAT):

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "EnterpriseAI Deployment"
4. Select scopes: ✅ `repo` (full control of private repositories)
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)
7. When prompted for password, **paste the token** instead

## Step 4: Verify Upload

After pushing, go to:
```
https://github.com/YOUR_USERNAME/EnterpriseAI
```

You should see all your files!

## Step 5: Enable GitHub Pages (Manual Setup)

Since npm install is blocked, we'll set up GitHub Pages manually:

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Click **Pages** in left sidebar
4. Under "Build and deployment":
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`
5. Click **Save**

GitHub will attempt to deploy from the main branch. Create a simple index page:

```bash
# Create a simple landing page for now
echo '<!DOCTYPE html>
<html>
<head>
  <title>Enterprise AI Platform</title>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: system-ui, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #009E8A 0%, #007A6E 100%);
      color: white;
    }
    .container {
      text-align: center;
      padding: 40px;
      background: rgba(255,255,255,0.1);
      border-radius: 20px;
      backdrop-filter: blur(10px);
    }
    h1 {
      font-size: 48px;
      margin-bottom: 20px;
    }
    p {
      font-size: 20px;
      margin-bottom: 30px;
    }
    .status {
      background: rgba(255,255,255,0.2);
      padding: 15px 30px;
      border-radius: 10px;
      display: inline-block;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🚀 Enterprise AI Platform</h1>
    <p>Enterprise AI Activation & Delivery Dashboard</p>
    <div class="status">
      <strong>Status:</strong> Awaiting build deployment<br>
      <small>npm install required - see DEPLOYMENT.md</small>
    </div>
  </div>
</body>
</html>' > docs/index.html

# Create docs folder
mkdir -p docs
echo '<!DOCTYPE html>
<html>
<head>
  <title>Enterprise AI Platform</title>
  <meta charset="UTF-8">
  <style>
    body {
      font-family: system-ui, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #009E8A 0%, #007A6E 100%);
      color: white;
    }
    .container {
      text-align: center;
      padding: 40px;
      background: rgba(255,255,255,0.1);
      border-radius: 20px;
      backdrop-filter: blur(10px);
    }
    h1 { font-size: 48px; margin-bottom: 20px; }
    p { font-size: 20px; margin-bottom: 30px; }
    .status {
      background: rgba(255,255,255,0.2);
      padding: 15px 30px;
      border-radius: 10px;
      display: inline-block;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🚀 Enterprise AI Platform</h1>
    <p>Enterprise AI Activation & Delivery Dashboard</p>
    <div class="status">
      <strong>Status:</strong> Awaiting build deployment<br>
      <small>npm install required - see DEPLOYMENT.md</small>
    </div>
  </div>
</body>
</html>' > docs/index.html

# Commit and push
git add docs/
git commit -m "Add GitHub Pages landing page"
git push origin main
```

Then in GitHub Pages settings, change **Folder** to `/docs` instead of `/ (root)`

## Summary

✅ **Completed:**
- Local repository with all code
- Agent framework structure
- React dashboard application
- Documentation files

🔄 **To Complete:**
1. Create GitHub repository (web interface)
2. Run git commands to push code
3. Set up GitHub Pages

⏳ **Waiting on npm access:**
- `npm install` to install dependencies
- `npm run build` to create production build
- Full dashboard deployment

## Your site will be at:
```
https://YOUR_USERNAME.github.io/EnterpriseAI/
```

## Need Help?
- Can't push? See authentication section above
- npm blocked? See NPM_PROXY_SETUP.md
- Want to deploy? See DEPLOYMENT.md
