# Deployment Guide

## 🚀 Complete Deployment Instructions

### Prerequisites
- GitHub account
- MongoDB Atlas account (already set up ✅)
- Railway/Render/Vercel account

---

## Backend API Deployment (Railway - Recommended)

### Step 1: Prepare Backend for Deployment
1. Create `Procfile` in backend folder (already exists)
2. Ensure start script exists in package.json

### Step 2: Deploy to Railway
1. Go to [railway.app](https://railway.app) and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository → Choose `backend` folder
4. Add Environment Variables:
   - `MONGODB_URI`: mongodb+srv://ashokkumarsankar98_db_user:xiGmjBYIu3xgSCJz@cluster0.zzvxezj.mongodb.net/ecommerce?retryWrites=true&w=majority&appName=Cluster0
   - `JWT_SECRET`: ecommerce_jwt_secret_key_2025_secure_token
   - `RAZORPAY_KEY_ID`: (your real Razorpay key or keep test)
   - `RAZORPAY_KEY_SECRET`: (your real Razorpay secret or keep test)
   - `NODE_ENV`: production
   - `PORT`: 5000
5. Deploy! You'll get a URL like: `https://your-app.railway.app`

### Alternative: Render (Also Free)
1. Go to [render.com](https://render.com)
2. New → Web Service
3. Connect GitHub repo
4. Root Directory: `backend`
5. Build Command: `npm install`
6. Start Command: `npm start`
7. Add same environment variables as above
8. Deploy!

---

## Web Frontend Deployment (Vercel - Recommended)

### Step 1: Update API URL in web/.env
```
VITE_API_URL=https://your-backend-url.railway.app/api
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and sign up
2. Click "New Project"
3. Import your GitHub repository
4. Root Directory: `web`
5. Framework Preset: Vite
6. Build Command: `npm run build`
7. Output Directory: `dist`
8. Add Environment Variable:
   - `VITE_API_URL`: https://your-backend-url.railway.app/api
9. Deploy! You'll get a URL like: `https://your-store.vercel.app`

### Alternative: Netlify
1. Go to [netlify.com](https://netlify.com)
2. New Site → Import from Git
3. Build settings:
   - Base directory: `web`
   - Build command: `npm run build`
   - Publish directory: `web/dist`
4. Environment variables: Same as above
5. Deploy!

---

## Mobile App Deployment (Expo)

### Option 1: Use Expo Go (Current Setup - Easiest)
**Already works!** Users just need to:
1. Install Expo Go app
2. Scan your QR code
3. Works immediately

**To keep QR code available:**
- Keep the server running: `npx expo start --tunnel`
- Or publish to Expo: `npx expo publish`

### Option 2: Build Standalone Apps (Production)

#### Prerequisites
- Expo account (free)
- EAS CLI: `npm install -g eas-cli`

#### Build for Android:
```bash
cd mobile
eas login
eas build:configure
eas build --platform android
```
Download APK and distribute, or submit to Google Play Store.

#### Build for iOS:
```bash
eas build --platform ios
```
Submit to Apple App Store (requires Apple Developer account - $99/year).

---

## Quick Deployment Commands

### Backend (Railway CLI)
```bash
cd backend
railway login
railway init
railway up
railway variables set MONGODB_URI="your-mongo-uri"
railway variables set JWT_SECRET="your-secret"
```

### Web (Vercel CLI)
```bash
cd web
npm install -g vercel
vercel login
vercel
# Follow prompts
```

### Mobile (Expo Publish)
```bash
cd mobile
npx expo publish
```

---

## After Deployment Checklist

### ✅ Backend
- [ ] API is accessible at your deployment URL
- [ ] Test with: `curl https://your-api.railway.app/api/products`
- [ ] MongoDB Atlas connection working
- [ ] All 17 products visible

### ✅ Web
- [ ] Website loads at your Vercel URL
- [ ] Products display correctly
- [ ] Add to cart works
- [ ] Checkout works
- [ ] API calls succeed

### ✅ Mobile
- [ ] Update `mobile/app.json` → `extra.API_URL` to production backend URL
- [ ] Rebuild app: `npx expo start --clear`
- [ ] Test all features work

---

## Cost Breakdown

### Free Tier (Recommended for Starting)
- **MongoDB Atlas**: Free (M0 Sandbox)
- **Railway**: Free ($5 credit/month)
- **Vercel**: Free (unlimited websites)
- **Expo**: Free (for Expo Go)

**Total: $0/month** ✅

### Production (Optional)
- **Railway Pro**: $5/month (more resources)
- **Razorpay**: Free until you make sales (then transaction fees)
- **Custom Domain**: $10-15/year (optional)
- **App Store**: $99/year (iOS only, if building native app)

---

## Domain Setup (Optional)

### Custom Domain (e.g., yourstore.com)
1. Buy domain from Namecheap/GoDaddy ($10-15/year)
2. In Vercel: Settings → Domains → Add yourstore.com
3. Update DNS records as instructed
4. SSL certificate auto-configured ✅

---

## Maintenance

### Update Products
```bash
cd backend
node seed.js  # Adds/updates products in MongoDB
```

### Update Code
1. Make changes locally
2. Push to GitHub: `git push`
3. Vercel/Railway auto-deploys ✅

### Monitor
- Railway: Dashboard shows logs, metrics
- Vercel: Analytics tab
- MongoDB Atlas: Monitor database usage

---

## Support Resources

- Railway Docs: https://docs.railway.app
- Vercel Docs: https://vercel.com/docs
- Expo Docs: https://docs.expo.dev
- MongoDB Atlas: https://docs.atlas.mongodb.com

---

## Need Help?

Check the logs:
- Railway: Click project → Deployments → View Logs
- Vercel: Deployment → Function Logs
- Expo: Terminal output during `expo start`
