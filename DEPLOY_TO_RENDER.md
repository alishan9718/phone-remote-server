# 🚀 Quick Deploy to Render.com

## ⚡ Fast Setup (5 Minutes)

### Step 1: Push Code to GitHub

```powershell
cd C:\apk
git init
git add .
git commit -m "Ready for Render deployment"
git remote add origin https://github.com/YOUR_USERNAME/phone-remote-server.git
git push -u origin main
```

---

### Step 2: Deploy on Render

1. **Go to:** https://render.com
2. **Sign up** (GitHub login recommended)
3. **New +** → **Web Service**
4. **Connect GitHub** → Select your repo
5. **Configure:**
   ```
   Name: phone-remote-server
   Root Directory: server
   Build Command: npm install
   Start Command: npm start
   ```
6. **Create Web Service**
7. **Wait 2-3 minutes** for deployment

---

### Step 3: Get Server URL

**After deployment:**
```
https://phone-remote-server.onrender.com
```

**Copy this URL!**

---

### Step 4: Update Code

**Mobile App:**
```javascript
// mobile/services/SocketService.js
const DEFAULT_SERVER_URL = 'https://phone-remote-server.onrender.com';
```

**Dashboard:**
```javascript
// web/src/App.jsx
const SERVER_URL = 'https://phone-remote-server.onrender.com';
```

**Rebuild Dashboard:**
```powershell
cd C:\apk\web
npm run build
```

---

### Step 5: Deploy Dashboard

1. **Cloudflare Pages** → Upload `web/dist`
2. **Done!**

---

## ✅ Done!

**Server:** `https://phone-remote-server.onrender.com`  
**Dashboard:** `https://your-project.pages.dev`

**No laptop needed!** 🎉

