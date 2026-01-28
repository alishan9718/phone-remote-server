# ☁️ Cloudflare Quick Setup (No Login Required)

## ✅ Current Setup: Quick Tunnel

**Status:** Server + Tunnel started!

### 📋 What Happened:
1. ✅ Server started on `localhost:3000`
2. ✅ Cloudflare Tunnel started (quick tunnel - no login needed)
3. ⏳ Tunnel URL tunnel window me dikhega

---

## 🔗 Next Steps:

### Step 1: Get Tunnel URL
**Tunnel window me ye dikhega:**
```
Your quick Tunnel has been created! Visit it:
https://xxxx-xxxx-xxxx.trycloudflare.com
```

**⚠️ IMPORTANT:** Ye URL **copy karo**!

---

### Step 2: Update Code with Tunnel URL

**File 1: Mobile App**
```powershell
# Edit: mobile/services/SocketService.js
# Find: const DEFAULT_SERVER_URL = '...'
# Replace with: const DEFAULT_SERVER_URL = 'https://xxxx-xxxx-xxxx.trycloudflare.com';
```

**File 2: Dashboard**
```powershell
# Edit: web/src/App.jsx
# Find: const SERVER_URL = process.env.VITE_SERVER_URL || '...'
# Replace with: const SERVER_URL = process.env.VITE_SERVER_URL || 'https://xxxx-xxxx-xxxx.trycloudflare.com';
```

**Or use batch file:**
```powershell
cd C:\apk
GET_TUNNEL_URL.bat
# Paste tunnel URL when prompted
```

---

### Step 3: Rebuild Dashboard

```powershell
cd C:\apk\web
npm run build
```

---

### Step 4: Deploy Dashboard to Cloudflare Pages

1. **Go to:** https://dash.cloudflare.com
2. **Pages → Create a project**
3. **Upload `web/dist` folder**
4. **Deploy**

**Dashboard URL:** `https://your-project.pages.dev`

---

### Step 5: Update Dashboard to Connect to Server

**After deploying, update:**
```javascript
// web/src/App.jsx
const SERVER_URL = 'https://xxxx-xxxx-xxxx.trycloudflare.com'; // Your tunnel URL
```

**Rebuild & Redeploy:**
```powershell
cd C:\apk\web
npm run build
# Upload dist folder to Cloudflare Pages again
```

---

## 📊 Final Architecture

```
Phone APK (SnakeGame)
      ↓
https://xxxx-xxxx-xxxx.trycloudflare.com (Quick Tunnel)
      ↓
Server (localhost:3000)
      ↓
Dashboard (Cloudflare Pages) - https://your-project.pages.dev
```

---

## ⚠️ Important Notes

### Quick Tunnel (Current):
- ✅ **No login required** - works immediately
- ⚠️ **URL changes** on restart (not persistent)
- ✅ **Free** - unlimited use

### Named Tunnel (For Persistent URL):
- ✅ **Persistent URL** - doesn't change
- ⚠️ **Requires Cloudflare login**
- ✅ **Free** - unlimited use

**To setup named tunnel later:**
1. Run: `.\cloudflared tunnel login`
2. Run: `.\cloudflared tunnel create phone-remote-server`
3. Run: `.\cloudflared tunnel run phone-remote-server`

---

## ✅ Current Status

- ✅ Server: Running on `localhost:3000`
- ✅ Tunnel: Running (URL in tunnel window)
- ⏳ **Next:** Copy tunnel URL and update code

---

**Setup in progress! Check tunnel window for URL!** 🚀

