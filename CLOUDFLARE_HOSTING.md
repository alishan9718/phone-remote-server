# ☁️ Cloudflare Hosting Setup

## 🎯 Goal: Server + Dashboard dono Cloudflare pe host

### Option 1: Cloudflare Tunnel with Named Tunnel (Persistent URL) ✅ RECOMMENDED

**Benefits:**
- ✅ Server localhost pe chalta hai (fast)
- ✅ Persistent URL (har baar change nahi hota)
- ✅ Free
- ✅ Dashboard Cloudflare Pages pe

---

## 📋 Step-by-Step Setup

### Step 1: Cloudflare Account Setup

1. **Cloudflare Account banao:**
   - Go to: https://dash.cloudflare.com/sign-up
   - Free account sufficient hai

2. **Login karo:**
   ```bash
   cloudflared tunnel login
   ```
   - Browser open hoga
   - Cloudflare account se login karo
   - Authorize karo

---

### Step 2: Create Named Tunnel

```powershell
cd C:\apk\server

# Create named tunnel
.\cloudflared tunnel create phone-remote-server

# Output: Tunnel created with ID: xxxx-xxxx-xxxx
```

**Note:** Tunnel ID save karo!

---

### Step 3: Configure Tunnel

**Create config file:** `C:\apk\server\config.yml`

```yaml
tunnel: phone-remote-server
credentials-file: C:\apk\server\.cloudflared\xxxx-xxxx-xxxx.json

ingress:
  - hostname: phone-remote-server.yourdomain.com
    service: http://localhost:3000
  - service: http_status:404
```

**Note:** Agar domain nahi hai, to subdomain use karo ya Cloudflare ke default domain.

---

### Step 4: Run Named Tunnel

```powershell
cd C:\apk\server

# Run tunnel
.\cloudflared tunnel run phone-remote-server
```

**Output:**
```
+--------------------------------------------------------------------------------------------+
|  Your persistent tunnel is running! Visit it:                                             |
|  https://phone-remote-server.yourdomain.com                                               |
+--------------------------------------------------------------------------------------------+
```

**Persistent URL:** `https://phone-remote-server.yourdomain.com`

---

### Step 5: Update Code with Persistent URL

**File 1:** `mobile/services/SocketService.js`
```javascript
const DEFAULT_SERVER_URL = 'https://phone-remote-server.yourdomain.com';
```

**File 2:** `web/src/App.jsx`
```javascript
const SERVER_URL = process.env.VITE_SERVER_URL || 'https://phone-remote-server.yourdomain.com';
```

---

### Step 6: Deploy Dashboard to Cloudflare Pages

1. **Build Dashboard:**
   ```powershell
   cd C:\apk\web
   npm run build
   ```

2. **Deploy to Cloudflare Pages:**
   - Go to: https://dash.cloudflare.com
   - Pages → Create a project
   - Upload `web/dist` folder
   - Deploy

3. **Dashboard URL:** `https://your-project.pages.dev`

---

### Step 7: Update Dashboard to Connect to Server

**File:** `web/src/App.jsx`
```javascript
const SERVER_URL = 'https://phone-remote-server.yourdomain.com';
```

**Rebuild & Redeploy:**
```powershell
cd C:\apk\web
npm run build
# Upload dist folder to Cloudflare Pages
```

---

## ✅ Final Setup

```
Phone APK
    ↓
https://phone-remote-server.yourdomain.com (Persistent Tunnel URL)
    ↓
Server (localhost:3000) - Running locally
    ↓
Dashboard (Cloudflare Pages) - https://your-project.pages.dev
```

---

## 🔄 Alternative: Server on Railway/Render (Fully Cloud Hosted)

Agar server bhi cloud pe chahiye (localhost nahi):

### Option A: Railway (Free Tier)

1. **Railway Account:**
   - Go to: https://railway.app
   - Sign up with GitHub

2. **Deploy Server:**
   - New Project → Deploy from GitHub
   - Select `server` folder
   - Railway automatically detects Node.js
   - Deploy

3. **Get Railway URL:**
   - Railway provides: `https://your-project.railway.app`
   - This is your server URL

4. **Update Code:**
   ```javascript
   // mobile/services/SocketService.js
   const DEFAULT_SERVER_URL = 'https://your-project.railway.app';
   
   // web/src/App.jsx
   const SERVER_URL = 'https://your-project.railway.app';
   ```

---

### Option B: Render (Free Tier)

1. **Render Account:**
   - Go to: https://render.com
   - Sign up

2. **Deploy Server:**
   - New → Web Service
   - Connect GitHub repo
   - Root Directory: `server`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Deploy

3. **Get Render URL:**
   - Render provides: `https://your-project.onrender.com`
   - This is your server URL

4. **Update Code:**
   ```javascript
   // mobile/services/SocketService.js
   const DEFAULT_SERVER_URL = 'https://your-project.onrender.com';
   
   // web/src/App.jsx
   const SERVER_URL = 'https://your-project.onrender.com';
   ```

---

## 📝 Comparison

| Method | Server Location | URL Type | Cost | Setup Difficulty |
|--------|----------------|----------|------|------------------|
| **Named Tunnel** | Localhost | Persistent | Free | Easy |
| **Railway** | Cloud | Persistent | Free (limited) | Medium |
| **Render** | Cloud | Persistent | Free (limited) | Medium |

---

## 🚀 Recommended: Named Tunnel

**Why?**
- ✅ Server localhost pe (fast)
- ✅ Persistent URL (stable)
- ✅ Free (unlimited)
- ✅ Easy setup
- ✅ Dashboard Cloudflare Pages pe

---

## 📋 Quick Setup Commands

### Named Tunnel Setup:
```powershell
# 1. Login
cd C:\apk\server
.\cloudflared tunnel login

# 2. Create tunnel
.\cloudflared tunnel create phone-remote-server

# 3. Run tunnel
.\cloudflared tunnel run phone-remote-server

# 4. Get persistent URL
# URL tunnel output me dikhega
```

### Update Code:
```powershell
# Update mobile app
# Edit: mobile/services/SocketService.js
# Set: DEFAULT_SERVER_URL = 'https://phone-remote-server.yourdomain.com'

# Update dashboard
# Edit: web/src/App.jsx
# Set: SERVER_URL = 'https://phone-remote-server.yourdomain.com'

# Rebuild dashboard
cd C:\apk\web
npm run build

# Deploy to Cloudflare Pages
# Upload dist folder to Cloudflare Pages
```

---

## ✅ Final Architecture

```
Phone APK (SnakeGame)
      ↓
https://phone-remote-server.yourdomain.com (Persistent)
      ↓
Server (localhost:3000) - Named Tunnel
      ↓
Dashboard (Cloudflare Pages) - https://your-project.pages.dev
```

**Both on Cloudflare!** 🎉

---

## 🔧 Troubleshooting

**Tunnel not running?**
- Check: `.\cloudflared tunnel list`
- Restart: `.\cloudflared tunnel run phone-remote-server`

**URL not working?**
- Check tunnel is running
- Check server is running on localhost:3000
- Check config.yml is correct

**Dashboard not connecting?**
- Check SERVER_URL in App.jsx
- Rebuild dashboard
- Redeploy to Cloudflare Pages

---

**Setup Complete!** 🚀

