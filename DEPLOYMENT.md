# Deployment Guide - Sweet Shop Management System

## Pre-Deployment Checklist

- [x] Backend API fully implemented
- [x] Frontend React app complete
- [x] Authentication & Authorization working
- [x] All tests passing (11/11)
- [x] Documentation complete
- [x] Environment variables configured
- [x] Database initialized
- [x] Error handling implemented
- [x] CORS configured
- [x] Password hashing implemented

---

## Deployment Options

### Option 1: Deploy Locally (For Testing)

#### Backend
```bash
cd backend
npm install
npm start
# Server runs on http://localhost:5000
```

#### Frontend
```bash
cd frontend
npm install
npm start
# App opens at http://localhost:3000
```

---

### Option 2: Deploy Frontend to Vercel (Free)

1. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub account

2. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/yourusername/sweet-shop-management.git
   git push -u origin main
   ```

3. **Deploy Frontend**
   - Go to Vercel dashboard
   - Click "New Project"
   - Select your GitHub repository
   - Select `frontend` as root directory
   - Set environment variable:
     ```
     REACT_APP_API_URL=https://your-backend-url.com/api
     ```
   - Click Deploy

4. **Update API URL**
   - Edit `frontend/src/components/*.js`
   - Replace `http://localhost:5000` with your backend URL

---

### Option 3: Deploy Backend to Heroku

⚠️ **Note**: Heroku free tier is deprecated as of Nov 2022. Use alternatives:

#### Alternative 1: Railway.app
1. Go to https://railway.app
2. Sign up with GitHub
3. Create new project
4. Select GitHub repo
5. Set root directory to `backend`
6. Add environment variables:
   ```
   JWT_SECRET=your-secure-secret-key
   NODE_ENV=production
   ```
7. Deploy

#### Alternative 2: Render.com
1. Go to https://render.com
2. Create account
3. New Web Service
4. Connect GitHub repo
5. Settings:
   - Root directory: `backend`
   - Start command: `npm start`
   - Environment variables:
     ```
     JWT_SECRET=your-secure-secret-key
     NODE_ENV=production
     ```

---

### Option 4: Deploy Backend to AWS

#### Using AWS Elastic Beanstalk:

1. **Install AWS CLI**
   ```bash
   pip install awscli
   aws configure
   ```

2. **Initialize Elastic Beanstalk**
   ```bash
   cd backend
   eb init -p node.js-20 sweet-shop
   ```

3. **Create environment**
   ```bash
   eb create sweet-shop-env
   ```

4. **Set environment variables**
   ```bash
   eb setenv JWT_SECRET=your-secret-key NODE_ENV=production
   ```

5. **Deploy**
   ```bash
   eb deploy
   ```

---

### Option 5: Docker Deployment

Create `backend/Dockerfile`:
```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

Create `docker-compose.yml` in root:
```yaml
version: '3'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      JWT_SECRET: your-secret-key
      NODE_ENV: production
    volumes:
      - ./backend/sweets.db:/app/sweets.db
  
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      REACT_APP_API_URL: http://localhost:5000/api
```

Deploy:
```bash
docker-compose up -d
```

---

## Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=production
JWT_SECRET=your-very-secure-secret-key-minimum-32-characters
CORS_ORIGIN=https://your-frontend-domain.com
```

### Frontend (.env)
```env
REACT_APP_API_URL=https://your-backend-api-url.com/api
```

---

## Database Migration (Production)

### Switch from SQLite to PostgreSQL (Recommended for Production)

1. **Install PostgreSQL**
   ```bash
   npm install pg
   ```

2. **Create new db.js for PostgreSQL**
   ```javascript
   const { Pool } = require('pg');
   const pool = new Pool({
     connectionString: process.env.DATABASE_URL
   });
   
   module.exports = pool;
   ```

3. **Update connection in controllers**
   - Replace all `db.run()` with `pool.query()`
   - Use parameterized queries

4. **Set DATABASE_URL**
   ```
   postgresql://user:password@host:5432/sweets
   ```

---

## SSL/TLS Certificate

### For HTTPS:

**Using Let's Encrypt (Free)**
- Use Vercel, Render, or Railway (includes free SSL)
- Or use Certbot for manual servers

```bash
sudo certbot certonly --standalone -d yourdomain.com
```

---

## Monitoring & Logging

### Add Application Monitoring

```javascript
// backend/app.js
const morgan = require('morgan');
app.use(morgan('combined')); // HTTP request logging
```

### Error Tracking
- Sentry.io (free tier available)
- LogRocket (frontend monitoring)
- New Relic (APM)

---

## Security Hardening for Production

1. **Update JWT Secret**
   ```
   Generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. **Enable HTTPS**
   - All platforms above provide free SSL

3. **Update CORS**
   ```javascript
   // Only allow your domain
   cors: { origin: 'https://yourdomain.com' }
   ```

4. **Set Security Headers**
   ```javascript
   app.use(helmet());
   ```

5. **Rate Limiting**
   ```bash
   npm install express-rate-limit
   ```

6. **Validate all inputs** - Already implemented ✓

---

## Performance Optimization

### Frontend
```bash
# Build optimized production bundle
cd frontend
npm run build

# Bundle size analysis
npm install -D source-map-explorer
npm run build
npx source-map-explorer 'build/static/js/*.js'
```

### Backend
- Enable compression: `npm install compression`
- Use connection pooling for database
- Implement caching: `npm install redis`
- CDN for static files

---

## Backup & Recovery

### Database Backups

```bash
# Backup SQLite database
cp backend/sweets.db sweets.backup.db

# Or with timestamp
cp backend/sweets.db "sweets.backup.$(date +%Y%m%d_%H%M%S).db"
```

### Automated Backups (Cron)
```bash
# Linux/macOS: Add to crontab
0 2 * * * cp /path/to/sweets.db /backups/sweets.backup.$(date +\%Y\%m\%d).db
```

---

## Continuous Integration / Continuous Deployment

### GitHub Actions CI/CD

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: cd backend && npm install && npm test
      
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        run: npm install -g vercel && vercel deploy
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

---

## Troubleshooting Deployment

### Issue: CORS errors
**Solution**: Update CORS_ORIGIN environment variable to match frontend domain

### Issue: Database locked
**Solution**: Only one backend instance can access SQLite. Use PostgreSQL for multiple instances.

### Issue: Port already in use
**Solution**: Change PORT environment variable or kill process using port

### Issue: Static files not loading
**Solution**: Ensure `frontend/build` folder exists. Run `npm run build` in frontend

---

## Post-Deployment Checklist

- [ ] Test all auth endpoints
- [ ] Test all sweet CRUD operations
- [ ] Test inventory operations
- [ ] Verify JWT token expiration works
- [ ] Check database backups
- [ ] Monitor error logs
- [ ] Test with real users
- [ ] Verify HTTPS is working
- [ ] Check performance metrics
- [ ] Review security headers

---

## Scaling Considerations

### If you need horizontal scaling:
1. Switch to PostgreSQL (supports multiple connections)
2. Use Redis for session management
3. Implement load balancer
4. Use CDN for static assets
5. Consider microservices architecture

---

## Monitoring URLs After Deployment

- **Frontend**: https://your-frontend-domain.com
- **Backend API**: https://your-backend-domain.com/api
- **Health Check**: https://your-backend-domain.com/api/health (if implemented)

---

## Support Resources

- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Render Docs](https://render.com/docs)
- [AWS Elastic Beanstalk](https://docs.aws.amazon.com/elasticbeanstalk/)
- [Docker Docs](https://docs.docker.com)

---

## Next Steps

1. Choose a deployment platform
2. Set up environment variables
3. Deploy backend
4. Deploy frontend
5. Update frontend API URL
6. Test all features
7. Set up monitoring
8. Configure automated backups
9. Enable CI/CD pipeline
10. Document your deployment

---

**Ready to deploy? Choose your platform above and follow the steps!**
