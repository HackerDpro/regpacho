# Deployment Guide

## Overview

The Regina Pacis Hove website is built with Next.js 14 and can be deployed to various platforms. This guide covers the most popular deployment options.

## Pre-Deployment Checklist

- [ ] All environment variables are set (.env.local)
- [ ] Website has been thoroughly tested locally
- [ ] All content is current and accurate
- [ ] Contact forms are configured to send emails
- [ ] Google Analytics (if desired) is configured
- [ ] SSL certificate is ready (for custom domain)
- [ ] Domain DNS is configured

## Deployment Options

### 1. Vercel (Recommended for Next.js)

Vercel is the official Next.js hosting platform and is highly recommended.

**Steps:**

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Connect your GitHub repository
5. Configure environment variables
6. Click "Deploy"

**Benefits:**
- Automatic deployments on code push
- Built-in CDN
- Serverless functions
- Free tier available
- Custom domain support

### 2. Netlify

**Steps:**

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Configure environment variables
5. Deploy

**Benefits:**
- Simple setup
- Free tier available
- Good performance
- Form handling support

### 3. AWS (Amplify or EC2)

More complex but highly scalable.

**AWS Amplify:**
1. Connect GitHub repository to AWS Amplify
2. Configure build settings
3. Deploy with custom domain

**AWS EC2:**
1. Launch an EC2 instance (Ubuntu recommended)
2. Install Node.js and npm
3. Clone repository
4. Run `npm install && npm run build`
5. Use PM2 to keep process running
6. Set up Nginx as reverse proxy

### 4. DigitalOcean

Affordable and straightforward VPS hosting.

**Steps:**
1. Create Droplet (Ubuntu 22.04)
2. SSH into droplet
3. Install Node.js:
   ```bash
   curl https://nodejs.org/dist/v18.19.0/node-v18.19.0-linux-x64.tar.xz | tar -xvJ
   ```
4. Clone repository
5. Install dependencies and build
6. Use systemd service to autostart
7. Configure Nginx reverse proxy

### 5. Docker Deployment

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

**Build & Run:**
```bash
docker build -t regina-pacis-hove .
docker run -p 3000:3000 regina-pacis-hove
```

## Production Build

Before deploying, create a production build:

```bash
npm run build
npm start
```

Test locally in production mode:
```bash
npm start
# Visit http://localhost:3000
```

## Environment Variables for Production

Create `.env.production` with:
```
NEXT_PUBLIC_API_URL=https://yourdomain.com
# Add other production-specific variables
```

## Performance Optimization

1. **Enable Compression:**
   - Vercel does this automatically
   - For self-hosted, configure Nginx/Caddy

2. **Enable Caching:**
   - Set appropriate Cache-Control headers
   - CDN setup (CloudFlare, CloudFront)

3. **Monitor Performance:**
   - Set up monitoring and alerts
   - Track Core Web Vitals
   - Monitor error rates

## SSL/HTTPS

1. **Vercel/Netlify:** Automatic SSL
2. **Custom Domain:**
   - Use Let's Encrypt (free)
   - Vercel auto-renews certificates
3. **Self-hosted:**
   - Use Certbot for Let's Encrypt
   - Set up auto-renewal with cron

## Monitoring & Logging

### For Vercel:
- Dashboard shows real-time logs
- Email alerts on failures
- Performance analytics included

### For Self-Hosted:
Install PM2 with logs:
```bash
npm install -g pm2
pm2 start npm --name "regina-pacis" -- start
pm2 logs
```

## Database (If Needed in Future)

Current site has no database. When adding features like:
- Dynamic news
- Blog posts
- User accounts

Consider:
- PostgreSQL with Prisma ORM
- MongoDB with Mongoose
- Firebase Firestore

## Email Configuration

For contact forms to work, set up email service:

### Using SendGrid:
```bash
npm install @sendgrid/mail
```

Create `api/contact` route with SendGrid integration

### Using Gmail SMTP:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=app-specific-password
```

## Backup Strategy

1. Version control with GitHub
2. Regular backups of any database
3. Keep environment variables separately
4. Document all configurations

## Rollback Procedure

### Vercel:
1. Go to Deployments
2. Click the previous deployment
3. Click "Promote to Production"

### Self-hosted:
1. Keep previous build
2. Update systemd service to previous version
3. Restart service

## Performance Benchmarks

Target metrics:
- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Cumulative Layout Shift: < 0.1
- Time to Interactive: < 3.5s

## Support

For deployment issues:
- Check Next.js docs: https://nextjs.org/docs/deployment
- Platform-specific documentation
- Contact hosting provider support

---

**Last Updated**: February 2026
**Version**: 1.0.0
