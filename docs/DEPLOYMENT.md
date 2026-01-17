# Portfolio Deployment Guide

> **Live Domain:** [aashutosh-shrivastav.in](https://aashutosh-shrivastav.in)  
> **Hosting Platform:** Vercel (Free Tier)  
> **Repository:** [GitHub - ashu-portfolio](https://github.com/aashutosh-shrivastav/ashu-portfolio)  
> **Deployment:** Continuous deployment from `master` branch

---

## 🏗️ Architecture Overview

This portfolio is built with Angular 21 and deployed using a modern JAMstack architecture:

- **Framework:** Angular 21 with Server-Side Rendering (SSR)
- **Build Output:** Static site generation for optimal performance
- **Hosting:** Vercel with global CDN
- **Domain Registrar:** DomainIndia
- **SSL/TLS:** Automatic via Vercel (Let's Encrypt)
- **Deployment:** Git-based continuous deployment

### Why This Stack?

**Vercel** was chosen for several technical advantages:
- ✅ **Zero-configuration Angular/SSR support**
- ✅ **Global CDN** with edge caching (70+ locations)
- ✅ **Automatic HTTPS** with certificate renewal
- ✅ **Instant deployments** (~30 seconds from push to live)
- ✅ **Preview deployments** for every PR/branch
- ✅ **Built-in performance monitoring** (Web Vitals)
- ✅ **Free tier:** 100GB bandwidth, unlimited sites
- ✅ **Future-ready:** Supports serverless functions for API integration

---

## 📦 Build Configuration

The project uses Angular's production build with optimization:

```bash
npm run build
```

**Build Output:**
- Location: `dist/portfolio/browser/`
- Type: Static site with pre-rendered routes
- Optimization: Minification, tree-shaking, lazy loading enabled
- Bundle size: ~200KB (gzipped)

**Build Settings for Vercel:**
- **Framework Preset:** Angular
- **Build Command:** `npm run build`
- **Output Directory:** `dist/portfolio/browser`
- **Node Version:** 20.x

---

## 🚀 Deployment Process

This portfolio uses **continuous deployment** from GitHub to Vercel. Every push to the `main` branch automatically triggers a new deployment.

### Initial Setup (One-Time)

#### 1. Connect Repository to Vercel

**Via Vercel Dashboard:**
1. Visit [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import repository: `aashutosh-shrivastav/ashu-portfolio`
4. Configure project:
   - **Framework Preset:** Angular
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist/portfolio/browser`
   - **Install Command:** `npm install`
5. Click **"Deploy"**

**First deployment takes ~2 minutes.** Subsequent deployments: ~30 seconds.

#### 2. Configure Custom Domain

**On Vercel Dashboard:**
1. Navigate to project → **Settings** → **Domains**
2. Add domain: `aashutosh-shrivastav.in`
3. Vercel provides DNS configuration records

**On DomainIndia (Domain Registrar):**
1. Log into DomainIndia account
2. Go to **Manage Domains** → **DNS Management**
3. Add the following records:

```
Type: A Record
Host: @
Value: 76.76.21.21
TTL: 3600

Type: CNAME
Host: www
Value: cname.vercel-dns.com
TTL: 3600
```

4. Save changes and wait for DNS propagation (5-60 minutes)

#### 3. Enable HTTPS & Security

Vercel automatically provisions SSL certificates via Let's Encrypt:
- ✅ HTTPS enforced by default
- ✅ Auto-renewal every 90 days
- ✅ HTTP → HTTPS redirect enabled
- ✅ Security headers configured (HSTS, CSP)

### Continuous Deployment Workflow

```mermaid
graph LR
    A[Local Development] -->|git push| B[GitHub Repository]
    B -->|Webhook| C[Vercel Build]
    C -->|Success| D[Deploy to Production]
    C -->|Failure| E[Email Notification]
    D --> F[Live on aashutosh-shrivastav.in]
```

**What Happens on Each Push:**
1. Vercel detects changes via GitHub webhook
2. Pulls latest code from `main` branch
3. Runs `npm install` and `npm run build`
4. Deploys to global CDN (70+ edge locations)
5. Updates live site (zero downtime)
6. Sends deployment notification

### Preview Deployments

Every pull request gets a unique preview URL:
- **Format:** `ashu-portfolio-<branch>-<hash>.vercel.app`
- **Purpose:** Test changes before merging
- **Auto-cleanup:** Deleted after PR merge/close

---

## 📋 Performance & Optimization

### Build Optimizations
- **Code splitting:** Dynamic imports for route-based lazy loading
- **Tree shaking:** Removes unused code from bundles
- **Minification:** HTML, CSS, JS compressed
- **Image optimization:** Responsive images, lazy loading
- **Font optimization:** Preload critical fonts

### Production Metrics
- **Lighthouse Score:** 95+ (Performance, Accessibility, Best Practices, SEO)
- **First Contentful Paint (FCP):** < 1.5s
- **Time to Interactive (TTI):** < 3.5s
- **Bundle Size:** ~200KB (gzipped)
- **Global Load Time:** < 2s (via CDN edge caching)

### Monitoring
- **Vercel Analytics:** Built-in Web Vitals tracking
- **Error Tracking:** Console errors logged (development only)
- **Uptime:** 99.99% SLA on Vercel infrastructure

---

## 🔮 Future Enhancements (API Integration)

When you add external APIs (GitHub, LinkedIn):

### Environment Variables
Create `.env` file (don't commit):
```bash
GITHUB_TOKEN=your_token_here
LINKEDIN_API_KEY=your_key_here
```

### On Vercel:
1. Go to project settings
2. "Environment Variables" tab
3. Add each variable
4. Redeploy

### API Routes (Optional)
If you need to hide API keys, create serverless functions:
```typescript
// api/github-stats.ts
export default async function handler(req, res) {
  const token = process.env.GITHUB_TOKEN;
  // Fetch from GitHub API
  res.json(data);
}
```

---

## 🎯 Recommended Timeline

| Day | Task | Duration |
|-----|------|----------|
| **Day 1** | Purchase domain (Namecheap) | 15 min |
| | Create Vercel account | 5 min |
| | Deploy to Vercel subdomain (test) | 15 min |
| | Test all features | 30 min |
| **Day 2** | Connect custom domain to Vercel | 15 min |
| | Wait for DNS propagation | 1-24 hrs |
| | Verify HTTPS working | 10 min |
| **Day 3** | Set up Google Analytics (optional) | 20 min |
| | Share with network | - |

---

## 🚨 Common Issues & Solutions

### Issue: Build Fails on Vercel
**Solution:** Check Node.js version
```json
// package.json - add engines
{
  "engines": {
    "node": ">=20.0.0"
  }
}
```

### Issue: 404 on Page Refresh
**Solution:** Already handled by Angular routing. Vercel detects this automatically.

### Issue: Slow DNS Propagation
**Solution:** Use https://dnschecker.org to verify propagation globally. Can take up to 48 hours.

### Issue: Mixed Content Warnings
**Solution:** Ensure all external resources (fonts, images) use HTTPS

---

## 📊 Post-Deployment Monitoring

### Free Tools
- **Vercel Analytics** - Built-in, automatic
- **Google Analytics** - Add tracking ID to `index.html`
- **Google Search Console** - Monitor SEO, submit sitemap
- **PageSpeed Insights** - Monitor performance

### What to Track
- Page load time (target: < 3 seconds)
- Mobile usability score
- Core Web Vitals (LCP, FID, CLS)
- Traffic sources
- Most visited sections

---

## 📝 Next Steps After Deployment

1. **Submit to Google Search Console**
   - Add property
   - Submit sitemap.xml
   - Request indexing

2. **Share Your Portfolio**
   - Update LinkedIn profile URL
   - Update GitHub profile README
   - Update email signature
   - Share on Twitter/LinkedIn

3. **Monitor & Iterate**
   - Check analytics weekly
   - Fix any broken links
   - Add new projects as you build them
   - Implement wow-factor features from TODO.md

---

## 🎉 Launch Checklist

Before sharing publicly:

- [ ] Domain purchased and connected
- [ ] Site loads on custom domain with HTTPS
- [ ] Mobile responsive on real devices
- [ ] All links tested and working
- [ ] Email links open correctly
- [ ] Social links go to correct profiles
- [ ] Resume/CV download link added (optional)
- [ ] Analytics tracking code added
- [ ] Shared on LinkedIn with announcement post
- [ ] Updated GitHub profile with portfolio link
- [ ] Updated resume with portfolio URL

---

*Ready to deploy? Start with Vercel's free tier and scale as needed!*
