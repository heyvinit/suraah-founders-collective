# Deploying SURAAH Founders Collective to Vercel

## Quick Deployment Guide

### Option 1: Deploy with Vercel CLI (Easiest)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Deploy to Vercel**:
   ```bash
   vercel
   ```

   Follow the prompts:
   - Login/signup when prompted
   - Confirm project settings (press Enter to accept defaults)
   - Wait for deployment to complete
   - You'll get a URL like: `https://your-project-name.vercel.app`

3. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

---

### Option 2: Deploy via GitHub + Vercel Dashboard

1. **Create a GitHub repository**:
   - Go to https://github.com/new
   - Create a new repository (e.g., "suraah-founders-collective")
   - Don't initialize with README (we already have one)

2. **Push your code to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/suraah-founders-collective.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy on Vercel**:
   - Go to https://vercel.com
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure project (defaults should work)
   - Click "Deploy"

---

## Environment Variables (if needed)

If you add any API keys or secrets later, add them in:
- Vercel Dashboard → Your Project → Settings → Environment Variables

---

## Custom Domain (Optional)

After deployment, you can add a custom domain:
1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

---

## Updating Your Deployment

### Method 1: Git Push (if using GitHub)
```bash
git add .
git commit -m "Update members data"
git push
```
Vercel will auto-deploy on push to main branch.

### Method 2: Vercel CLI
```bash
vercel --prod
```

---

## Sharing Your App

Once deployed, share the URL with your community:
- Production URL: `https://your-project-name.vercel.app`
- You can share this link with anyone!

---

## Troubleshooting

**Build fails?**
- Check that all dependencies are in `package.json`
- Ensure `next build` works locally

**Map not loading?**
- Check browser console for errors
- Ensure the world-atlas CDN is accessible

**Need help?**
- Visit: https://vercel.com/docs
- Check build logs in Vercel dashboard
