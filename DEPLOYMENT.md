# Deployment Guide

## Overview

This guide covers deploying the Todo web application to staging and production environments.

## Prerequisites

- Node.js 22+
- npm 10+
- Access to hosting platform (Vercel, Netlify, AWS S3 + CloudFront, etc.)
- Backend API running at a known URL

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_BASE_URL` | Yes | Base URL of the backend API (e.g., `https://api.example.com`) |

**Important**: `VITE_API_BASE_URL` must be set for production builds. The build will fail if it's not set (enforced by `scripts/check-env.mjs`).

## Build Process

```bash
# Development
npm run dev

# Production build (requires VITE_API_BASE_URL)
VITE_API_BASE_URL=https://api.example.com npm run build

# Preview production build locally
npm run preview
```

The build output will be in the `dist/` directory.

## CI/CD Pipeline

The project includes a GitHub Actions workflow (`.github/workflows/ci.yml`) that:

1. **Lint & Typecheck** - Runs ESLint, TypeScript typecheck, and Prettier format check
2. **Unit Tests** - Runs Vitest unit tests
3. **Build** - Creates production build (requires `VITE_API_BASE_URL`)
4. **E2E Tests** - Runs Playwright tests on Chromium
5. **Deploy to Staging** - On push to `develop` branch
6. **Deploy to Production** - On push to `main` branch (requires approval)

### Required Secrets

Configure these in your GitHub repository settings:

| Secret | Description |
|--------|-------------|
| `VITE_API_BASE_URL` | Production API base URL |
| `STAGING_API_BASE_URL` | Staging API base URL (for develop branch deploys) |

## Hosting Options

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set `VITE_API_BASE_URL` in Vercel project settings
3. Vercel will auto-detect Vite and deploy on push

### Netlify

1. Connect your GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Set `VITE_API_BASE_URL` in Netlify environment variables

### AWS S3 + CloudFront

1. Build: `VITE_API_BASE_URL=https://api.example.com npm run build`
2. Sync `dist/` to S3 bucket
3. Configure CloudFront distribution with S3 origin
5. Set up cache behaviors for SPA routing (redirect 404 to `index.html`)

### Docker

```dockerfile
# Dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```nginx
# nginx.conf
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

Build and run:
```bash
docker build --build-arg VITE_API_BASE_URL=https://api.example.com -t todo-web .
docker run -p 80:80 todo-web
```

## SPA Routing

The app uses client-side routing (React Router). Ensure your hosting platform redirects all routes to `index.html`:

- **Vercel/Netlify**: Automatic
- **Apache**: `.htaccess` with `RewriteRule ^ index.html [QSA,L]`
- **Nginx**: `try_files $uri $uri/ /index.html;`
- **AWS S3/CloudFront**: Custom error response 404 → `/index.html` (200)

## Environment-Specific Configuration

### Development
```bash
# .env
VITE_API_BASE_URL=http://localhost:3000
```

### Staging
```bash
# .env.staging
VITE_API_BASE_URL=https://staging-api.example.com
```

### Production
```bash
# .env.production
VITE_API_BASE_URL=https://api.example.com
```

## Health Checks

The app doesn't have a dedicated health endpoint. Use the root path `/` which redirects to `/todos`.

## Rollback

1. Find the previous successful deployment in your hosting platform
2. Promote/redeploy that version
3. Or: `git revert <commit>` and push to trigger new deployment

## Monitoring

Consider adding:
- **Sentry** for error tracking
- **LogRocket** for session replay
- **Google Analytics** or **Plausible** for usage analytics

## Security Headers

Recommended headers (configure in your hosting platform or nginx):

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://api.example.com;
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

## Performance

- Enable gzip/brotli compression
- Set long-term caching for static assets (`Cache-Control: public, max-age=31536000, immutable`)
- Enable HTTP/2 or HTTP/3
- Consider a CDN for global distribution

## Checklist for Production Release

- [ ] `VITE_API_BASE_URL` set correctly
- [ ] All tests pass (`npm test`, `npm run test:e2e`)
- [ ] Typecheck passes (`npm run typecheck`)
- [ ] Lint passes (`npm run lint`)
- [ ] Build succeeds (`npm run build`)
- [ ] Preview build works (`npm run preview`)
- [ ] SPA routing works (test deep links)
- [ ] API integration works (test auth, CRUD operations)
- [ ] Accessibility audit passes (or known issues documented)
- [ ] Performance budget met
- [ ] Security headers configured
- [ ] Error tracking configured
- [ ] Analytics configured
- [ ] Rollback plan documented
