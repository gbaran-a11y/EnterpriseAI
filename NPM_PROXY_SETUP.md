# NPM Corporate Proxy Setup

## Issue
Getting 403 Forbidden errors when running `npm install` due to corporate firewall.

## Solutions

### Option 1: Contact IT Department
Ask your IT department for:
- Corporate proxy server address and port
- npm registry whitelist/access
- Certificate configuration for npm

### Option 2: Configure npm Proxy
If you have proxy details:

```bash
# Set HTTP proxy
npm config set proxy http://proxy-server:port

# Set HTTPS proxy
npm config set https-proxy http://proxy-server:port

# If proxy requires authentication
npm config set proxy http://username:password@proxy-server:port
npm config set https-proxy http://username:password@proxy-server:port
```

### Option 3: Use Company npm Registry
Some companies have internal npm mirrors:

```bash
# Set custom registry
npm config set registry http://internal-npm-registry.company.com/

# Or use npmrc file
echo "registry=http://internal-npm-registry.company.com/" > .npmrc
```

### Option 4: Work from Home Network
The simplest solution if you have VPN or home network access:

```bash
# From home or personal network
cd C:/Users/gbaran/EnterpriseAI
npm install
npm run build

# Copy dist/ folder back to work machine
# Or commit node_modules (not recommended but works)
```

### Option 5: Use Yarn or pnpm
Sometimes alternative package managers work better with proxies:

```bash
# Install yarn globally
npm install -g yarn

# Or use pnpm
npm install -g pnpm

# Then try
yarn install
# or
pnpm install
```

## Verify Your Setup

```bash
# Test npm access
npm ping

# Check npm configuration
npm config list

# Test registry access
curl https://registry.npmjs.org/react

# Check proxy settings
npm config get proxy
npm config get https-proxy
```

## Current Error Details

```
npm error 403 403 Forbidden - GET https://registry.npmjs.org/@vitejs%2fplugin-react
npm error 403 In most cases, you or one of your dependencies are requesting
npm error 403 a package version that is forbidden by your security policy, or
npm error 403 on a server you do not have access to.
```

This typically means:
- Corporate firewall blocking npm registry
- Need proxy configuration
- Need IT to whitelist npm registry
- Certificate/SSL issues

## Temporary Workarounds

### Disable SSL (not recommended)
```bash
npm config set strict-ssl false
```

### Use different Node version
Some Node versions handle proxies better:
```bash
# Check current version
node --version

# Consider using Node LTS version 20.x if issues persist
```

## After Configuration Works

Once npm is working:
```bash
cd C:/Users/gbaran/EnterpriseAI
npm cache clean --force
npm install
npm run dev
```

## Alternative: Pre-built Version

If npm never works on corporate network, you can:
1. Build on personal machine
2. Commit the `dist/` folder
3. Deploy pre-built files directly to GitHub Pages

Would not be ideal for development but works for deployment.
