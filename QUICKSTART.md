# Quick Start Guide - Sweet Shop Management System

## 🚀 Fastest Way to Get Started

### Option 1: Automated Startup (Recommended for Windows)

1. **Open PowerShell or Command Prompt** in the project root
2. **Double-click `startup.bat`** or run:
   ```bash
   .\startup.bat
   ```
3. Two windows will open automatically:
   - Backend (http://localhost:5000)
   - Frontend (http://localhost:3000)

4. **Wait 10-15 seconds** for servers to initialize
5. **Browser should open automatically** to http://localhost:3000

---

### Option 2: Manual Startup (macOS/Linux or preferred method)

#### Terminal 1 - Start Backend
```bash
cd backend
npm install
npm run dev
```
Output should show: `Server running on port 5000`

#### Terminal 2 - Start Frontend
```bash
cd frontend
npm install
npm start
```
Browser will open automatically to http://localhost:3000

---

### Option 3: Manual Startup (Windows without script)

#### Command Prompt 1
```bash
cd backend
npm install
npm run dev
```

#### Command Prompt 2
```bash
cd frontend
npm install
npm start
```

---

## 📝 Test the Application

### Using Test Account (Admin)
- **Email**: `admin@example.com`
- **Password**: `adminpass`
- **Role**: Admin (can add/edit/delete sweets)

### Create New Account
1. Click "Register" on login page
2. Enter email and password
3. New accounts are regular users (can browse and purchase)

---

## 🧪 Running Tests

```bash
cd backend
npm test
```

All 11 tests should pass (takes ~1.5 seconds)

---

## 📚 Features to Try

### As Admin User:
1. ✅ Login with admin@example.com
2. ✅ Click "Add New Sweet" button
3. ✅ Add: Name, Category, Price, Quantity
4. ✅ View the sweet in the grid
5. ✅ Delete sweets
6. ✅ Purchase sweets

### As Regular User:
1. ✅ Register new account
2. ✅ Login
3. ✅ View all sweets
4. ✅ Search by name or category
5. ✅ Filter by price range
6. ✅ Purchase sweets
7. ✅ See quantity decrease

---

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000 or 3000
# Windows:
netstat -ano | findstr :5000

# Mac/Linux:
lsof -i :5000

# Kill it:
taskkill /PID <PID> /F
```

### npm command not found
- Install Node.js from https://nodejs.org/
- Restart terminal after installation

### "Cannot connect to backend"
- Make sure backend is running on port 5000
- Check firewall settings
- Try `http://localhost:5000/api/auth/login` directly

### Database locked error
- Stop all test processes
- Delete `backend/sweets.db` to reset
- Restart backend

---

## 📖 Project Structure

```
sweet-shop-management/
├── backend/          ← Express API
│   ├── tests/       ← Test suite (11 tests)
│   └── server.js    ← Start here
├── frontend/         ← React UI
│   └── src/
│       ├── components/  ← Login, Register, Dashboard
│       └── styles/      ← CSS styling
└── README.md         ← Full documentation
```

---

## 🌐 API Endpoints

### Public (No Auth Required)
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - Login user

### Protected (Requires Token)
- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search?name=...` - Search sweets
- `POST /api/sweets/:id/purchase` - Purchase sweet

### Admin Only
- `POST /api/sweets` - Add sweet
- `PUT /api/sweets/:id` - Update sweet
- `DELETE /api/sweets/:id` - Delete sweet
- `POST /api/sweets/:id/restock` - Add inventory

---

## 💡 What's Next?

- [ ] Deploy to Vercel (frontend)
- [ ] Deploy to Heroku (backend)
- [ ] Add payment integration
- [ ] Implement order history
- [ ] Add email notifications

---

## 📞 Need Help?

1. **Check TESTING.md** for test-related questions
2. **Check README.md** for complete documentation
3. **Check TESTING.md** for database issues
4. **Check browser console** (F12) for frontend errors
5. **Check terminal output** for backend errors

---

## ✨ Quick Tips

- Admin credentials are preset for testing
- All data is stored in `backend/sweets.db`
- Database resets when you delete `sweets.db`
- Tokens expire in 7 days
- Passwords are hashed with bcryptjs

---

**Ready? Run `startup.bat` on Windows or follow Option 2 above!**
