# Vercel Deployment Guide

This guide explains how to deploy the Sweet Shop Management System to Vercel.

## Deployment Options

### Option 1: Frontend Only (Recommended for Development)
Deploy just the React frontend to Vercel and keep the backend running locally.

### Option 2: Full Stack on Vercel (Frontend + Backend API)
Deploy both frontend and backend to Vercel using serverless functions.

---

## Prerequisites

1. **Vercel Account** - Create one at https://vercel.com
2. **GitHub Connection** - Link your GitHub account to Vercel
3. **Node.js & npm** - Already installed locally

---

## Deployment Steps

### Step 1: Prepare Your Project

Ensure all changes are committed to GitHub:

```bash
git add -A
git commit -m "chore: Prepare for Vercel deployment"
git push origin main
```

### Step 2: Deploy to Vercel

#### **Option A: Using Vercel CLI (Recommended)**

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy from project root:**
```bash
cd c:\Users\gupta\OneDrive\Desktop\sweet-shop-management
vercel
```

4. **Follow the prompts:**
   - Link to existing project or create new
   - Choose root directory: `./`
   - Build command: `npm run build`
   - Output directory: `frontend/build`

#### **Option B: Using GitHub Integration (Easy)**

1. Go to https://vercel.com/new
2. Select "Import Git Repository"
3. Choose `sanz2105/sweet-shop-management`
4. Configure project settings:
   - **Framework Preset:** Create React App
   - **Root Directory:** ./
   - **Build Command:** `npm run build --prefix frontend`
   - **Output Directory:** `frontend/build`

5. Add Environment Variables:
   ```
   REACT_APP_API_URL=https://your-project.vercel.app
   JWT_SECRET=your-secret-key-change-in-production
   ```

6. Click "Deploy"

### Step 3: Configure Environment Variables

1. Go to your Vercel project dashboard
2. Navigate to **Settings → Environment Variables**
3. Add the following variables:

```
REACT_APP_API_URL=https://your-vercel-project.vercel.app
JWT_SECRET=your-secure-secret-key
```

---

## Database Configuration on Vercel

### ⚠️ Important: SQLite Limitations on Vercel

SQLite has limitations on Vercel because:
- Files are ephemeral (disappear after each deployment/restart)
- No persistent file system between deployments

### Solution: Use PostgreSQL (Recommended)

For production on Vercel, consider migrating to PostgreSQL:

1. **Create a free PostgreSQL database:**
   - Neon (https://neon.tech) - Free tier with persistent storage
   - Railway (https://railway.app) - Free tier available
   - Supabase (https://supabase.com) - PostgreSQL hosting

2. **Example with Neon:**
   ```
   DATABASE_URL=postgresql://user:password@host/database
   ```

3. **Update backend to use PostgreSQL:**
   - Install: `npm install pg`
   - Replace SQLite connection in `backend/db.js`

### Alternative: Keep SQLite Locally, Use API Calls

If you want to keep SQLite for now:
- Deploy frontend to Vercel
- Keep backend running locally on your machine
- Update `REACT_APP_API_URL` to point to local server

---

## Post-Deployment

### Verify Deployment

1. Visit your Vercel project URL
2. Test the following:
   - ✅ Frontend loads correctly
   - ✅ Login/Register pages display
   - ✅ API calls work (if backend is deployed)
   - ✅ Navigation works properly

### Monitor Logs

```bash
vercel logs
```

### Redeploy

To redeploy after code changes:

```bash
vercel --prod
```

Or simply push to GitHub and Vercel will auto-deploy.

---

## Troubleshooting

### Issue: "API calls returning 404"

**Solution:** Ensure `REACT_APP_API_URL` environment variable is set correctly to your backend URL.

### Issue: "Build fails with 'npm not found'"

**Solution:** Ensure `package.json` exists in root directory with proper scripts.

### Issue: "Database errors on production"

**Solution:** Migrate to PostgreSQL as SQLite is not persistent on Vercel.

### Issue: "React build fails"

**Solution:** Check `frontend/package.json` has all dependencies, run locally: `npm run build --prefix frontend`

---

## Production Checklist

- [ ] All code committed to GitHub
- [ ] Environment variables set in Vercel
- [ ] Frontend builds successfully locally
- [ ] Backend API tested locally
- [ ] Database configured for persistence (if not using local SQLite)
- [ ] Security settings reviewed
- [ ] Custom domain configured (optional)
- [ ] SSL certificate enabled (automatic on Vercel)

---

## Next Steps

1. **Deploy to Vercel** using one of the methods above
2. **Test thoroughly** in production environment
3. **Monitor performance** using Vercel Analytics
4. **Set up CI/CD** for automatic deployments
5. **Configure custom domain** (optional)

---

## Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Create React App on Vercel](https://vercel.com/guides/deploying-react-with-vercel)
- [Environment Variables on Vercel](https://vercel.com/docs/concepts/projects/environment-variables)
- [Neon PostgreSQL](https://neon.tech)

---

**Last Updated:** December 14, 2025
