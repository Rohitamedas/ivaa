# Deployment Guide - Nailed with Ivaa Website

## 🚀 Quick Deployment Options

### Option 1: Vercel (Recommended - Free & Easy)

Vercel offers the easiest deployment with automatic builds and free hosting.

#### Steps:

1. **Create a Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub, GitLab, or Bitbucket

2. **Install Vercel CLI** (Optional)
   ```bash
   npm install -g vercel
   ```

3. **Deploy via CLI**
   ```bash
   cd d:/application/nailed-with-ivaa
   vercel
   ```
   - Follow the prompts
   - Your site will be live in minutes!

4. **Or Deploy via Web Interface**
   - Push your code to GitHub
   - Import project on Vercel dashboard
   - Vercel will auto-detect Vite and deploy

**Custom Domain**: You can add your own domain (e.g., nailedbyvaa.com) in Vercel settings.

---

### Option 2: Netlify (Free & Popular)

#### Steps:

1. **Create Netlify Account**
   - Go to [netlify.com](https://netlify.com)
   - Sign up for free

2. **Build Your Site**
   ```bash
   npm run build
   ```

3. **Deploy via Drag & Drop**
   - Go to Netlify dashboard
   - Drag the `dist` folder to the deploy zone
   - Your site is live!

4. **Or Deploy via CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

---

### Option 3: GitHub Pages (Free)

#### Steps:

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add these scripts:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.js**
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/nailed-with-ivaa/'  // Your repo name
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

---

### Option 4: Firebase Hosting (Free)

#### Steps:

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```
   - Select "Use an existing project" or create new
   - Set public directory to `dist`
   - Configure as single-page app: Yes
   - Don't overwrite index.html

4. **Build and Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

---

## 📋 Pre-Deployment Checklist

Before deploying, make sure:

- [ ] All images are added to `public/` folder
- [ ] Logo is in place (`public/logo.png`)
- [ ] Hero and gallery images are added
- [ ] Contact information is correct
- [ ] WhatsApp number is correct (9967274032)
- [ ] Instagram link works
- [ ] Google Maps location is correct
- [ ] Test the website locally (`npm run dev`)
- [ ] Build succeeds without errors (`npm run build`)
- [ ] All links work properly
- [ ] Mobile responsiveness is tested

---

## 🔧 Build Commands

### Development Server
```bash
npm run dev
```
Opens at `http://localhost:5173`

### Production Build
```bash
npm run build
```
Creates optimized files in `dist/` folder

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally

---

## 🌐 Custom Domain Setup

### For Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. SSL certificate is automatic

### For Netlify:
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records
4. SSL is automatic

### DNS Records Example:
```
Type: A
Name: @
Value: [Provider's IP]

Type: CNAME
Name: www
Value: [your-site].vercel.app
```

---

## 📊 Performance Optimization

Already included in the build:
- ✅ Code splitting
- ✅ Minification
- ✅ Tree shaking
- ✅ Asset optimization
- ✅ Lazy loading

### Additional Tips:
1. **Compress Images**: Use TinyPNG before uploading
2. **Enable Caching**: Most platforms do this automatically
3. **Use CDN**: Vercel/Netlify provide this by default
4. **Monitor Performance**: Use Google PageSpeed Insights

---

## 🔒 Environment Variables

If you need to add API keys or secrets:

1. **Create `.env` file** (already in .gitignore)
   ```
   VITE_WHATSAPP_NUMBER=919967274032
   VITE_INSTAGRAM_HANDLE=nailed_by_ivaa
   ```

2. **Use in code**
   ```javascript
   const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
   ```

3. **Add to hosting platform**
   - Vercel: Project Settings → Environment Variables
   - Netlify: Site Settings → Build & Deploy → Environment

---

## 📱 Testing After Deployment

1. **Functionality Test**
   - [ ] All navigation links work
   - [ ] WhatsApp button opens correctly
   - [ ] Instagram link works
   - [ ] Contact form submits to WhatsApp
   - [ ] All images load
   - [ ] Animations work smoothly

2. **Device Testing**
   - [ ] Desktop (Chrome, Firefox, Safari, Edge)
   - [ ] Mobile (iOS Safari, Chrome)
   - [ ] Tablet

3. **Performance Test**
   - Run Google PageSpeed Insights
   - Target: 90+ score

---

## 🆘 Troubleshooting

### Images not loading?
- Check file paths (use `/` not `\`)
- Ensure images are in `public/` folder
- Clear browser cache

### Build fails?
- Run `npm install` again
- Check for syntax errors
- Review error messages

### WhatsApp not working?
- Verify phone number format: 919967274032
- Check URL encoding in Contact.jsx

### Animations not smooth?
- Check browser compatibility
- Ensure JavaScript is enabled
- Try different browser

---

## 📞 Support

For deployment help:
- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Netlify Docs: [docs.netlify.com](https://docs.netlify.com)
- Vite Docs: [vitejs.dev](https://vitejs.dev)

---

## 🎉 Post-Deployment

After successful deployment:

1. **Share Your Website**
   - Update Instagram bio with website link
   - Share on WhatsApp status
   - Add to Google My Business

2. **SEO Setup**
   - Submit to Google Search Console
   - Create Google My Business listing
   - Add meta descriptions (already included)

3. **Analytics** (Optional)
   - Add Google Analytics
   - Track visitor behavior
   - Monitor performance

4. **Maintenance**
   - Update gallery regularly with new work
   - Keep pricing current
   - Respond to inquiries promptly

---

**Recommended**: Start with Vercel for the easiest deployment experience!
