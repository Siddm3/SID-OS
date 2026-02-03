# Deployment Guide - SID OS v1.0

## Quick Deploy to Vercel (Recommended - 5 minutes)

### Prerequisites
- GitHub account
- Vercel account (free tier is fine)

### Steps

1. **Push to GitHub**
   ```bash
   cd sid-os
   git init
   git add .
   git commit -m "Initial commit: SID OS v1.0"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel auto-detects Next.js
   - Click "Deploy"
   - Done! Your app is live in ~60 seconds

3. **Access Your Dashboard**
   - Vercel provides a URL: `your-project.vercel.app`
   - Add to home screen on mobile
   - Use daily!

### Custom Domain (Optional)
- Go to Vercel project settings
- Add custom domain
- Update DNS records
- SSL auto-configured

---

## Alternative: Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `.next` folder
   - Or connect GitHub repo
   - Auto-deploys on push

---

## Alternative: Self-Hosted (VPS/Server)

### Using PM2 (Production)

1. **Build**
   ```bash
   npm run build
   ```

2. **Install PM2**
   ```bash
   npm install -g pm2
   ```

3. **Start with PM2**
   ```bash
   pm2 start npm --name "sid-os" -- start
   pm2 save
   pm2 startup
   ```

4. **Setup Nginx (Optional)**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

---

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## Environment Variables (Optional)

Create `.env.local` if needed:
```env
NEXT_PUBLIC_APP_NAME=SID OS v1.0
NEXT_PUBLIC_APP_VERSION=1.0.0
```

---

## Build Commands

- **Development**: `npm run dev`
- **Production Build**: `npm run build`
- **Start Production**: `npm start`
- **Lint**: `npm run lint`

---

## Performance Optimization

Already optimized:
- ✅ Next.js automatic code splitting
- ✅ Image optimization
- ✅ Lazy loading
- ✅ Minification
- ✅ Tree shaking
- ✅ Local storage (no API calls)

---

## Mobile Installation (PWA - Optional Enhancement)

To make it installable as a PWA, add these files:

**public/manifest.json**
```json
{
  "name": "SID OS v1.0",
  "short_name": "SID OS",
  "description": "Personal Execution Dashboard",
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

Then add to `_document.tsx`:
```html
<link rel="manifest" href="/manifest.json" />
```

---

## Monitoring & Analytics (Optional)

Add to `_app.tsx` for analytics:

```typescript
// Google Analytics
import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter()
  
  useEffect(() => {
    const handleRouteChange = (url: string) => {
      // Track page views
      gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: url,
      })
    }
    router.events.on('routeChangeComplete', handleRouteChange)
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router.events])
  
  // ... rest of component
}
```

---

## Backup Strategy

### Automated Backup (Recommended)

1. Export data weekly
2. Save to cloud (Google Drive, Dropbox)
3. Set calendar reminder

### Manual Backup

Browser DevTools → Application → Local Storage → Copy `sid-os-data`

---

## Troubleshooting Deployment

**Build fails?**
```bash
rm -rf node_modules .next
npm install
npm run build
```

**Port already in use?**
```bash
# Change port in package.json
"dev": "next dev -p 3001"
```

**Out of memory during build?**
```bash
# Increase Node memory
NODE_OPTIONS="--max_old_space_size=4096" npm run build
```

---

## Security Checklist

- ✅ No API keys in code
- ✅ Data stored locally only
- ✅ HTTPS enabled (Vercel auto)
- ✅ No user authentication needed
- ✅ No sensitive data transmission

---

## Cost Breakdown

**Vercel Free Tier:**
- Unlimited personal projects ✅
- 100GB bandwidth/month ✅
- Automatic SSL ✅
- Custom domains ✅
- **Cost: $0/month**

**Netlify Free Tier:**
- Similar to Vercel
- **Cost: $0/month**

**Self-Hosted:**
- VPS: $5-10/month
- Domain: $10-15/year
- **Total: ~$70-130/year**

---

## Recommended Setup

1. **For Personal Use**: Vercel free tier (easiest)
2. **For Team/Company**: Vercel Pro ($20/month)
3. **For Full Control**: Self-hosted VPS

---

## Post-Deployment Checklist

- [ ] Test all features
- [ ] Test on mobile
- [ ] Add bookmark/home screen
- [ ] Backup initial data
- [ ] Set up weekly backup reminder
- [ ] Test dark mode
- [ ] Test offline functionality
- [ ] Share with accountability partner (optional)

---

**You're ready! Deploy and start executing.**
