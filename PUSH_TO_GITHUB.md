# Push to GitHub - Quick Guide

Your GitHub repository: https://github.com/heyvinit/suraah-founders-collective

## Run these commands in your terminal:

```bash
cd /Users/vinitghelani/community-directory

# Add GitHub remote
git remote add origin https://github.com/heyvinit/suraah-founders-collective.git

# Push to GitHub
git branch -M main
git push -u origin main
```

If prompted for credentials, use:
- Username: Your GitHub username
- Password: Your GitHub Personal Access Token (NOT your password)
  - Create token at: https://github.com/settings/tokens
  - Select: repo (full control)

## Alternative: Use SSH (if you have SSH key set up)

```bash
git remote set-url origin git@github.com:heyvinit/suraah-founders-collective.git
git push -u origin main
```

## After successful push, proceed to Vercel deployment!
