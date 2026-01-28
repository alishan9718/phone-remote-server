# ☁️ Complete Cloud Deployment Guide

## 🎯 Goal: Server permanently on cloud (no laptop needed)

### ✅ Recommended Platform: **Render.com**

**Why Render?**
- ✅ **Free tier:** 750 hours/month (enough for 24/7)
- ✅ **WebSocket support:** Socket.IO works perfectly
- ✅ **Easy setup:** GitHub integration, auto-deploy
- ✅ **Production-ready:** HTTPS, custom domains
- ✅ **No credit card:** Required for free tier

---

## 📋 Step-by-Step Deployment

### Step 1: Verify Server Code

**File: `server/server.js`** ✅ Already configured!
- Uses `process.env.PORT` ✅
- No localhost dependencies ✅
- CORS allows all origins ✅

**File: `server/package.json`** ✅ Already configured!
```json
{
  "scripts": {
    "start": "node server.js"
  }
}
```

---

### Step 2: Push Code to GitHub

**If not already done:**

```powershell
cd C:\apk

# Check if git is initialized
git status

# If not initialized:
git init
git add .
git commit -m "Ready for Render deployment"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/phone-remote-server.git
git branch -M main
git push -u origin main
```

**If already initialized:**
```powershell
cd C:\apk
git add .
git commit -m "Update for cloud deployment"
git push
```

---

### Step 3: Deploy on Render

1. **Go to:** https://render.com
2. **Sign up** (use GitHub login - recommended)
3. **New +** → **Web Service**
4. **Connect GitHub** → Select `phone-remote-server` repository
5. **Configure Service:**
   ```
   Name: phone-remote-server
   Region: Singapore (or closest to you)
   Branch: main
   Root Directory: server
   Runtime: Node
   Build Command: npm install
   Start Command: npm start
   ```
6. **Environment Variables:**
   - Click "Advanced"
   - Add:
     ```
     NODE_ENV = production
     ```
   - **Note:** `PORT` is auto-set by Render (don't add manually)
7. **Click:** "Create Web Service"
8. **Wait 2-3 minutes** for deployment

---

### Step 4: Get Server URL

**After deployment, Render provides:**
```
https://phone-remote-server.onrender.com
```

**⚠️ IMPORTANT:** Copy this URL! You'll need it for next steps.

---

### Step 5: Update Mobile App

**File: `mobile/services/SocketService.js`**

**Find:**
```javascript
const DEFAULT_SERVER_URL = 'https://fate-investigators-acrylic-ambient.trycloudflare.com';
```

**Replace with:**
```javascript
const DEFAULT_SERVER_URL = 'https://phone-remote-server.onrender.com';
```

---

### Step 6: Update Dashboard

**File: `web/src/App.jsx`**

**Find:**
```javascript
const SERVER_URL = process.env.VITE_SERVER_URL || 'https://fate-investigators-acrylic-ambient.trycloudflare.com';
```

**Replace with:**
```javascript
const SERVER_URL = process.env.VITE_SERVER_URL || 'https://phone-remote-server.onrender.com';
```

**Rebuild Dashboard:**
```powershell
cd C:\apk\web
npm run build
```

---

### Step 7: Deploy Dashboard to Cloudflare Pages

1. **Go to:** https://dash.cloudflare.com
2. **Pages** → **Create a project**
3. **Upload `web/dist` folder** (or connect GitHub)
4. **Deploy**

**Dashboard URL:** `https://your-project.pages.dev`

---

## ✅ Final Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Phone APK (SnakeGame)                 │
│              React Native + Expo                          │
│  - Background service                                     │
│  - Screen capture                                        │
│  - Password monitoring                                    │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ Socket.IO (HTTPS)
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Render.com (Cloud Server)                  │
│    https://phone-remote-server.onrender.com              │
│    - Node.js + Express + Socket.IO                       │
│    - Permanent hosting (24/7)                            │
│    - WebSocket support ✅                                 │
│    - HTTPS included ✅                                    │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ Socket.IO (HTTPS)
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Dashboard (Cloudflare Pages)                │
│              React + Vite (Static)                         │
│    https://your-project.pages.dev                        │
│    - Web interface                                       │
│    - Device management                                   │
└─────────────────────────────────────────────────────────┘
```

---

## 🔧 Required Code Changes

### ✅ Server (No Changes Needed!)

Server already configured for cloud:
- ✅ Uses `process.env.PORT`
- ✅ No localhost dependencies
- ✅ CORS allows all origins
- ✅ WebSocket configured

### 📝 Mobile App

**File: `mobile/services/SocketService.js`**
```javascript
// Change this line:
const DEFAULT_SERVER_URL = 'https://phone-remote-server.onrender.com';
```

### 📝 Dashboard

**File: `web/src/App.jsx`**
```javascript
// Change this line:
const SERVER_URL = process.env.VITE_SERVER_URL || 'https://phone-remote-server.onrender.com';
```

---

## 📝 Deployment Checklist

### Pre-Deployment:
- [ ] Server code uses `process.env.PORT`
- [ ] No localhost hardcoded
- [ ] CORS allows all origins
- [ ] GitHub repo created
- [ ] Code pushed to GitHub

### Render Deployment:
- [ ] Render account created
- [ ] Web Service created
- [ ] GitHub repo connected
- [ ] Root Directory: `server`
- [ ] Build Command: `npm install`
- [ ] Start Command: `npm start`
- [ ] Environment: `NODE_ENV=production`
- [ ] Service deployed successfully
- [ ] Server URL copied

### Code Updates:
- [ ] Mobile app URL updated
- [ ] Dashboard URL updated
- [ ] Dashboard rebuilt (`npm run build`)
- [ ] Dashboard deployed to Cloudflare Pages

### Testing:
- [ ] Server URL accessible in browser (`/api/status`)
- [ ] Mobile app connects to server
- [ ] Dashboard connects to server
- [ ] Socket.IO communication works
- [ ] Screen sharing works
- [ ] Password monitoring works

---

## 🚀 Quick Commands

### Deploy Server:
```powershell
# 1. Push to GitHub
cd C:\apk
git add .
git commit -m "Ready for cloud deployment"
git push

# 2. Deploy on Render (via web interface)
# - Go to render.com
# - Create Web Service
# - Connect GitHub repo
# - Deploy
```

### Update URLs:
```powershell
# Option 1: Use batch file
cd C:\apk
UPDATE_URLS.bat
# Paste: https://phone-remote-server.onrender.com

# Option 2: Manual update
# Edit: mobile/services/SocketService.js
# Edit: web/src/App.jsx
```

### Rebuild & Deploy Dashboard:
```powershell
cd C:\apk\web
npm run build
# Upload dist folder to Cloudflare Pages
```

---

## ⚠️ Important Notes

### Render Free Tier:
- ✅ **750 hours/month** (enough for 24/7)
- ✅ **Auto-sleeps** after 15 min inactivity (wakes on request)
- ✅ **First request** may take 30-50 seconds (cold start)
- ✅ **HTTPS** included
- ✅ **Custom domain** supported

### WebSocket Support:
- ✅ **Fully supported** on Render
- ✅ Socket.IO works perfectly
- ✅ No additional configuration needed

### Environment Variables:
- `PORT` - Auto-set by Render (don't add manually)
- `NODE_ENV=production` - Recommended

---

## 🔍 Troubleshooting

### Server not starting?
- Check Render logs
- Verify `npm start` command
- Check `package.json` scripts

### WebSocket not working?
- Render supports WebSockets ✅
- Check CORS settings
- Verify Socket.IO version

### Slow first request?
- Normal for free tier (cold start)
- Server wakes up automatically
- Subsequent requests are fast

### Connection timeout?
- Check server URL is correct
- Verify server is running (check Render dashboard)
- Check firewall/network settings

---

## 📊 Final URLs

After deployment:

1. **Server:** `https://phone-remote-server.onrender.com`
2. **Dashboard:** `https://your-project.pages.dev`

**Both permanent, no laptop needed!** 🎉

---

## ✅ Verification Steps

1. **Test Server:**
   ```
   Browser: https://phone-remote-server.onrender.com/api/status
   Expected: {"status":"online","connectedDevices":0}
   ```

2. **Test Mobile App:**
   - Install APK
   - App should connect automatically
   - Check logs for connection status

3. **Test Dashboard:**
   - Open Cloudflare Pages URL
   - Should connect to server
   - Devices should appear

---

**Ready to deploy! Follow the steps above!** 🚀

