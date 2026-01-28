# 🚀 Render Deployment - Exact Steps

## ✅ Platform: Render.com

**Reason:** Best free tier with WebSocket support, easy setup, production-ready

---

## 📋 Exact Deployment Steps

### Step 1: GitHub Setup (If Not Done)

```powershell
cd C:\apk
git status

# If not initialized:
git init
git add .
git commit -m "Ready for Render deployment"
git remote add origin https://github.com/YOUR_USERNAME/phone-remote-server.git
git branch -M main
git push -u origin main
```

---

### Step 2: Render Deployment

1. **Go to:** https://render.com
2. **Sign up** → Use "Sign up with GitHub"
3. **Authorize** Render to access GitHub
4. **Dashboard** → Click "New +" → "Web Service"
5. **Connect Repository:**
   - Select: `phone-remote-server`
   - Click "Connect"
6. **Configure Service:**
   ```
   Name: phone-remote-server
   Region: Singapore (or closest)
   Branch: main
   Root Directory: server
   Runtime: Node
   Build Command: npm install
   Start Command: npm start
   ```
7. **Environment Variables:**
   - Click "Advanced"
   - Add:
     ```
     Key: NODE_ENV
     Value: production
     ```
8. **Click:** "Create Web Service"
9. **Wait 2-3 minutes** for deployment

---

### Step 3: Get Server URL

**After deployment:**
- Render dashboard → Your service
- **URL shown at top:** `https://phone-remote-server.onrender.com`
- **Copy this URL!**

---

### Step 4: Update Code

**Files already updated with placeholder URL!**

**Just replace `phone-remote-server.onrender.com` with your actual Render URL if different.**

**Or use batch file:**
```powershell
cd C:\apk
UPDATE_URLS.bat
# Paste your Render URL
```

---

### Step 5: Rebuild & Deploy

**Dashboard:**
```powershell
cd C:\apk\web
npm run build
# Upload dist to Cloudflare Pages
```

**Mobile App:**
```powershell
cd C:\apk\mobile
# Rebuild APK with new URL
eas build --platform android --profile preview
```

---

## ✅ Done!

**Server:** `https://phone-remote-server.onrender.com`  
**Dashboard:** `https://your-project.pages.dev`

**No laptop needed!** 🎉

