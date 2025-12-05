# Deployment Guide

This guide walks you through deploying your Naruli Kishore Club website to various hosting platforms.

## 📦 Before Deployment

### 1. Build the Project
```bash
npm run build
```

This creates optimized production files in `dist/club-website/browser/`

### 2. Test the Build Locally
```bash
# Install a simple HTTP server
npm install -g http-server

# Serve the build
cd dist/club-website/browser
http-server -p 8080
```

Visit `http://localhost:8080` to verify everything works.

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

**Why Vercel?**
- Free for personal projects
- Automatic deployments from Git
- Built-in CI/CD
- Great Angular support

**Steps:**

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/club-website.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Sign up/Login with GitHub
4. Click "New Project"
5. Import your repository
6. Configure:
   - Framework Preset: Angular
   - Build Command: `npm run build`
   - Output Directory: `dist/club-website/browser`
7. Click "Deploy"

**Done!** Your site will be live at `your-project.vercel.app`

### Option 2: Netlify

**Why Netlify?**
- Free tier with generous limits
- Easy drag-and-drop deployment
- Custom domains
- Form handling

**Steps:**

#### Method A: Drag & Drop (Simplest)
1. Build the project: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Sign up/Login
4. Drag `dist/club-website/browser` folder to Netlify
5. Done!

#### Method B: GitHub Integration
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect GitHub and select repository
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist/club-website/browser`
6. Click "Deploy"

### Option 3: Firebase Hosting

**Why Firebase?**
- Google's infrastructure
- Fast global CDN
- Free SSL certificate
- Custom domains

**Steps:**

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize Firebase in your project:
```bash
firebase init hosting
```

Select:
- Use existing project or create new one
- Public directory: `dist/club-website/browser`
- Single-page app: Yes
- Automatic builds: No

4. Build and deploy:
```bash
npm run build
firebase deploy
```

Your site is live at `your-project.web.app`

### Option 4: GitHub Pages

**Why GitHub Pages?**
- Free hosting for GitHub repos
- Easy to set up
- Great for public projects

**Steps:**

1. Install angular-cli-ghpages:
```bash
npm install -g angular-cli-ghpages
```

2. Build with base href:
```bash
npm run build -- --base-href=/club-website/
```

3. Deploy:
```bash
npx angular-cli-ghpages --dir=dist/club-website/browser
```

Visit: `https://yourusername.github.io/club-website/`

### Option 5: Traditional Web Hosting (cPanel/FTP)

**For shared hosting providers:**

1. Build the project:
```bash
npm run build
```

2. Upload files from `dist/club-website/browser/` to your web hosting:
   - Via FTP (FileZilla, WinSCP)
   - Via cPanel File Manager

3. Configure `.htaccess` for Angular routing:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## 🌐 Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify
1. Go to Domain settings
2. Add custom domain
3. Configure DNS or use Netlify DNS

### Firebase
1. Go to Firebase Console → Hosting
2. Click "Add custom domain"
3. Follow DNS verification steps

## ⚙️ Environment Configuration

### For Different Environments

Create environment files:

**`src/environments/environment.prod.ts`:**
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.yourdomain.com'
};
```

**`src/environments/environment.ts`:**
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

## 🔒 Important Pre-Deployment Checklist

- [ ] Update all JSON files with real data
- [ ] Add all images to assets folder
- [ ] Test all pages and functionality
- [ ] Verify responsive design on mobile
- [ ] Update club contact information
- [ ] Test the join form
- [ ] Check for console errors
- [ ] Optimize images (< 500KB each)
- [ ] Update social media links
- [ ] Test in multiple browsers
- [ ] Set up analytics (Google Analytics - optional)

## 📊 Post-Deployment

### Add Analytics (Optional)

1. Create Google Analytics account
2. Get tracking ID
3. Add to `src/index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### SSL Certificate

Most platforms (Vercel, Netlify, Firebase) provide free SSL automatically.

For traditional hosting:
- Use Let's Encrypt (free)
- Or provider's SSL certificate

## 🔄 Continuous Deployment

Set up automatic deployments when you push to Git:

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - uses: actions/setup-node@v2
      with:
        node-version: '18'
    - run: npm ci
    - run: npm run build
    # Add deployment steps here
```

## 🐛 Common Deployment Issues

### Issue: 404 on Page Refresh
**Solution**: Configure server for SPA routing (see .htaccess above)

### Issue: Images Not Loading
**Solution**: Ensure image paths start with `/assets/`

### Issue: Build Fails
**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Issue: Environment Variables Not Working
**Solution**: Use Angular environment files, not `.env`

## 💡 Performance Optimization

### Before Deployment:

1. **Optimize Images**:
```bash
# Use online tools or ImageOptim
```

2. **Enable Production Mode**: Already enabled in build

3. **Lazy Loading**: Already implemented with route-based code splitting

4. **Compression**: Most hosting platforms handle this automatically

## 📈 Monitoring

### Free Monitoring Tools:
- Google Analytics (traffic)
- Vercel/Netlify Analytics (built-in)
- Google Search Console (SEO)
- Lighthouse (performance)

## 🎉 You're Live!

After deployment:
1. Share the URL with club members
2. Monitor for any issues
3. Collect feedback
4. Make updates as needed

## 📞 Support

For deployment issues:
- Check platform documentation
- Review build logs
- Search Stack Overflow
- Contact hosting support

---

**Congratulations!** Your club website is now live and accessible to the world! 🎊

