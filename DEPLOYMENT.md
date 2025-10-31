# Project Samarth - Deployment Guide

## 🚀 Quick Deployment

This guide will help you deploy Project Samarth to production with just a single click.

## Prerequisites

Before deploying, ensure you have:

1. ✅ **D1 Database Created**
   - Database name: `samarth-production`
   - Database ID: `87f12659-3b70-4543-bae9-48b6d307ea9a`
   - Already configured in `wrangler.jsonc`

2. ✅ **Cloudflare API Token** (for production deployment)
   - Required for: `wrangler pages deploy`
   - Get it from: https://dash.cloudflare.com/profile/api-tokens

3. ✅ **GitHub Authentication** (optional, for GitHub push)
   - Required for: Pushing code to GitHub repository
   - Call `setup_github_environment` tool before git push

## One-Click Deployment Steps

### Step 1: Setup Cloudflare API Key

**In the AI assistant, run:**
```
Call setup_cloudflare_api_key tool
```

If this fails, manually configure your API key in the **Deploy** tab.

### Step 2: Apply Database Migrations to Production

```bash
cd /home/user/webapp
npm run db:migrate:prod
```

This will create all necessary tables in your production D1 database.

### Step 3: Seed Production Database (Optional)

```bash
cd /home/user/webapp

# Execute seed.sql to populate with sample data
npx wrangler d1 execute samarth-production --file=./seed.sql
```

### Step 4: Deploy to Cloudflare Pages

```bash
cd /home/user/webapp

# Single command deployment
npm run deploy
```

This will:
1. Build the project (`npm run build`)
2. Deploy to Cloudflare Pages (`wrangler pages deploy dist --project-name samarth`)

**Expected Output:**
```
✨ Compiled Worker successfully
✨ Success! Uploaded 1 file (X seconds)
✨ Deployment complete! Take a peek over at https://random-id.samarth.pages.dev
```

### Step 5: Access Your Deployment

Your application will be available at:
- **Production URL**: `https://samarth.pages.dev`
- **Branch URL**: `https://main.samarth.pages.dev`

## Verifying Deployment

Test your production deployment:

```bash
# Test health endpoint
curl https://samarth.pages.dev/api/health

# Expected response:
# {"status":"ok","message":"Project Samarth API is running"}

# Test stats endpoint
curl https://samarth.pages.dev/api/stats

# Test a sample query
curl -X POST https://samarth.pages.dev/api/query \
  -H "Content-Type: application/json" \
  -d '{"question":"Compare rainfall in Tamil Nadu and Kerala"}'
```

## Troubleshooting

### Issue: Authentication Failed

**Solution:**
```bash
# Verify authentication
npx wrangler whoami

# If not authenticated, call setup_cloudflare_api_key again
```

### Issue: Database Not Found

**Solution:**
```bash
# Verify D1 database exists
npx wrangler d1 list

# If missing, create it
npx wrangler d1 create samarth-production

# Update wrangler.jsonc with the new database_id
```

### Issue: Migrations Failed

**Solution:**
```bash
# Check migration status
npx wrangler d1 migrations list samarth-production

# Reapply migrations
npm run db:migrate:prod
```

### Issue: Build Errors

**Solution:**
```bash
# Clean and rebuild
rm -rf dist node_modules
npm install
npm run build
```

## GitHub Deployment (Optional)

### Step 1: Setup GitHub Authentication

```bash
# Call setup_github_environment tool in AI assistant
# This configures git credentials globally
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `project-samarth`
3. Keep it public or private as preferred
4. Don't initialize with README (we already have one)

### Step 3: Push to GitHub

```bash
cd /home/user/webapp

# Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/project-samarth.git

# Push code
git push -u origin main
```

## Continuous Deployment

To enable automatic deployment from GitHub to Cloudflare Pages:

1. Go to https://dash.cloudflare.com/
2. Navigate to **Pages** → **Connect to Git**
3. Select your repository: `project-samarth`
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Production branch**: `main`
5. Add environment bindings:
   - D1 Database: `samarth-production`
6. Click **Save and Deploy**

Now, every push to `main` branch will automatically deploy to production!

## Environment Variables (If Needed)

If you need to add API keys or secrets:

```bash
# Add production secrets
npx wrangler pages secret put API_KEY --project-name samarth

# Add local development secrets
# Create .dev.vars file (already in .gitignore)
echo "API_KEY=your-local-key" > .dev.vars
```

## Rollback Deployment

If something goes wrong:

```bash
# View deployment history
npx wrangler pages deployment list --project-name samarth

# Rollback to previous deployment
npx wrangler pages deployment rollback <DEPLOYMENT_ID> --project-name samarth
```

## Monitoring

Monitor your application:

1. **Cloudflare Dashboard**: https://dash.cloudflare.com/
2. **Analytics**: Pages → samarth → Analytics
3. **Logs**: Pages → samarth → Functions → View Logs

## Cost Estimation

**Cloudflare Pages Free Tier:**
- ✅ 500 builds per month
- ✅ Unlimited requests
- ✅ Unlimited bandwidth

**D1 Database Free Tier:**
- ✅ 5 GB storage
- ✅ 5 million reads per day
- ✅ 100,000 writes per day

**Estimated Cost**: $0/month for moderate usage

## Support

If you encounter issues:
- Check logs: `npx wrangler pages deployment tail`
- Review docs: https://developers.cloudflare.com/pages/
- Community: https://community.cloudflare.com/

---

**Deployment Status**: ✅ Ready for Production

**Last Updated**: 2025-10-31
