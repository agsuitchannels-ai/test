# Deployment Guide

This guide covers deploying your Next.js dashboard to various platforms.

## 🚀 Quick Deploy

### Vercel (Recommended)

Vercel is the easiest way to deploy Next.js apps (created by Next.js team).

#### Option 1: GitHub Integration

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"

3. **Done!** Your app is live at `your-project.vercel.app`

#### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build your app
npm run build

# Deploy
netlify deploy --prod
```

### Docker

```dockerfile
# Dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

```bash
# Build Docker image
docker build -t nextjs-dashboard .

# Run container
docker run -p 3000:3000 nextjs-dashboard
```

## ⚙️ Platform Configuration

### Environment Variables

If you need environment variables, create a `.env.local` file:

```bash
# .env.local
NEXT_PUBLIC_API_URL=https://api.example.com
DATABASE_URL=postgres://...
API_SECRET_KEY=your-secret-key
```

**Important:**
- Prefix client-side variables with `NEXT_PUBLIC_`
- Never commit `.env.local` to git
- Set environment variables in your deployment platform

### Vercel Environment Variables

1. Go to your project in Vercel
2. Navigate to Settings → Environment Variables
3. Add your variables
4. Redeploy your app

### Build Settings

Most platforms auto-detect Next.js. If needed, use these settings:

| Setting | Value |
|---------|-------|
| **Build Command** | `npm run build` |
| **Output Directory** | `.next` |
| **Install Command** | `npm install` |
| **Development Command** | `npm run dev` |
| **Node Version** | 18.x or higher |

## 🔧 Pre-Deployment Checklist

### 1. Test Production Build Locally

```bash
# Build the app
npm run build

# Start production server
npm start

# Visit http://localhost:3000
# Test all features work correctly
```

### 2. Update Metadata

Edit `src/app/layout.js`:

```javascript
export const metadata = {
  title: "Your App Name",
  description: "Your app description",
  // Add more metadata
}
```

### 3. Configure Robots.txt (Optional)

Create `public/robots.txt`:

```txt
User-agent: *
Allow: /
Sitemap: https://yourdomain.com/sitemap.xml
```

### 4. Add Sitemap (Optional)

Create `src/app/sitemap.js`:

```javascript
export default function sitemap() {
  return [
    {
      url: 'https://yourdomain.com',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: 'https://yourdomain.com/dashboard',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ]
}
```

### 5. Performance Optimization

Ensure these are configured:

- [x] Images use Next.js Image component
- [x] Fonts are optimized (already done with Geist)
- [x] Static pages are pre-rendered
- [x] Components use proper loading states

### 6. Security Headers (Optional)

Add to `next.config.mjs`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
        ],
      },
    ]
  },
}

export default nextConfig
```

## 📊 Monitoring & Analytics

### Vercel Analytics

Add to `src/app/layout.js`:

```bash
npm install @vercel/analytics
```

```javascript
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### Google Analytics

1. **Get your GA4 ID** from Google Analytics

2. **Create a component:**

```javascript
// src/components/analytics.jsx
"use client"

import Script from "next/script"

export function GoogleAnalytics({ gaId }) {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  )
}
```

3. **Add to root layout:**

```javascript
import { GoogleAnalytics } from "@/components/analytics"

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  )
}
```

## 🌐 Custom Domain

### Vercel

1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. Wait for DNS propagation (can take up to 48 hours)

### DNS Records Example

```
Type    Name    Value               TTL
A       @       76.76.21.21         3600
CNAME   www     cname.vercel-dns.com 3600
```

## 🔐 HTTPS/SSL

All modern platforms (Vercel, Netlify, etc.) provide free SSL certificates automatically.

**Manual SSL (if needed):**
- Use Let's Encrypt
- Configure in your server/platform settings
- Ensure HTTPS redirects are enabled

## 📈 Performance Optimization

### 1. Enable Edge Functions (Vercel)

```javascript
// src/app/api/route.js
export const runtime = 'edge'

export async function GET() {
  return new Response('Hello from Edge!')
}
```

### 2. Static Optimization

Routes without dynamic data are automatically static:

```javascript
// This generates a static page
export default function AboutPage() {
  return <div>About Us</div>
}
```

### 3. Image Optimization

Already done! Use Next.js Image:

```javascript
import Image from "next/image"

<Image
  src="/photo.jpg"
  alt="Description"
  width={800}
  height={600}
  priority // For above-the-fold images
/>
```

### 4. Bundle Analysis

```bash
# Install bundle analyzer
npm install @next/bundle-analyzer

# Update next.config.mjs
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)

# Analyze bundle
ANALYZE=true npm run build
```

## 🐛 Troubleshooting

### Build Fails

**Check:**
- All dependencies installed (`npm install`)
- No TypeScript errors (if using TS)
- Build works locally (`npm run build`)
- Node version matches (18+)

**Common issues:**
```bash
# Clear cache and rebuild
rm -rf .next
npm run build

# Update dependencies
npm update

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Environment Variables Not Working

**Ensure:**
- Prefix with `NEXT_PUBLIC_` for client-side
- Set in platform (Vercel, Netlify, etc.)
- Redeploy after adding variables
- Check variable names match exactly

### Images Not Loading

**Verify:**
- Images are in `public/` directory
- Paths start with `/` (e.g., `/logo.png`)
- Using Next.js Image component
- Remote images configured in next.config.mjs

```javascript
// next.config.mjs
const nextConfig = {
  images: {
    domains: ['example.com'],
  },
}
```

### CSS Not Applying

**Check:**
- Tailwind config includes correct paths
- globals.css imported in root layout
- No conflicting CSS
- Build completed successfully

## 📱 Progressive Web App (PWA)

To make your app installable:

```bash
# Install next-pwa
npm install next-pwa
```

```javascript
// next.config.mjs
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
})

module.exports = withPWA(nextConfig)
```

Create `public/manifest.json`:

```json
{
  "name": "Your Dashboard",
  "short_name": "Dashboard",
  "description": "Your dashboard description",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#000000",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

## 🎯 Post-Deployment

### 1. Test Everything

- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Responsive design on mobile
- [ ] Forms submit correctly
- [ ] Images load properly
- [ ] No console errors

### 2. Monitor Performance

Use tools like:
- Google PageSpeed Insights
- Lighthouse
- GTmetrix
- WebPageTest

### 3. Set Up Error Tracking

Consider services like:
- Sentry
- Bugsnag
- LogRocket
- Rollbar

### 4. Enable Analytics

Track:
- Page views
- User interactions
- Performance metrics
- Error rates

## 📚 Additional Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Deployment Guide](https://vercel.com/docs)
- [Netlify Next.js Guide](https://docs.netlify.com/integrations/frameworks/next-js/)
- [Docker Next.js Guide](https://nextjs.org/docs/deployment#docker-image)

## 💡 Tips

- **Start with Vercel** - Easiest for Next.js
- **Use environment variables** - Never hardcode secrets
- **Test locally first** - Always test production build
- **Monitor performance** - Use analytics and monitoring
- **Keep dependencies updated** - Regular updates
- **Enable caching** - For better performance
- **Use CDN** - Most platforms include this

---

**Ready to deploy?** Choose Vercel for the quickest deployment!

**Questions?** Check the troubleshooting section or platform-specific docs.

🚀 Happy deploying!
