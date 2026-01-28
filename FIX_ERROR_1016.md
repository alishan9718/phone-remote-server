# 🔧 Fix Error 1016 - Origin DNS Error

## ❌ Problem
Cloudflare Error 1016 dikha raha hai - "Origin DNS error"

**Kya matlab?**
- Tunnel URL se connect nahi ho raha
- Server ya Tunnel running nahi hai
- Tunnel URL expire ho gaya

---

## ✅ Solution (Step-by-Step)

### Step 1: Server + Tunnel Start Karo

**Option A: Using Batch File (Easiest)**
```powershell
cd C:\apk
START_SERVER_TUNNEL.bat
```

**Option B: Manual Start**

**Terminal 1 - Server:**
```powershell
cd C:\apk\server
npm start
```
Wait for: `Server API: http://localhost:3000`

**Terminal 2 - Tunnel (5 seconds baad):**
```powershell
cd C:\apk\server
.\cloudflared tunnel --url http://localhost:3000
```

---

### Step 2: Tunnel URL Check Karo

**Tunnel window me ye dikhega:**
```
+--------------------------------------------------------------------------------------------+
|  Thank you for trying Cloudflare Tunnel. Doing so, without a Cloudflare account, is a     |
|  quick way to experiment and try it out. However, be aware that these account-less Tunnels  |
|  have no uptime guarantee. If you intend to use Tunnels in production you should use a    |
|  pre-created named tunnel by following: https://developers.cloudflare.com/cloudflare-one/  |
|  connections/connect-apps/install-and-setup/tunnel-guide                                    |
+--------------------------------------------------------------------------------------------+

2026-01-28T05:24:00Z INF +--------------------------------------------------------------------------------------------+
2026-01-28T05:24:00Z INF |  Your quick Tunnel has been created! Visit it:                    |
2026-01-28T05:24:00Z INF |  https://NEW-URL-HERE.trycloudflare.com                            |
2026-01-28T05:24:00Z INF +--------------------------------------------------------------------------------------------+
```

**⚠️ IMPORTANT:** Ye URL **copy karo**!

---

### Step 3: Naya Tunnel URL Set Karo

**Option A: Using Batch File**
```powershell
cd C:\apk
GET_TUNNEL_URL.bat
```
Fir prompt me **naya URL paste karo**

**Option B: Manual Update**

**File 1:** `mobile/services/SocketService.js`
```javascript
const DEFAULT_SERVER_URL = 'https://NEW-URL-HERE.trycloudflare.com';
```

**File 2:** `web/src/App.jsx`
```javascript
const SERVER_URL = process.env.VITE_SERVER_URL || 'https://NEW-URL-HERE.trycloudflare.com';
```

**Fir dashboard rebuild karo:**
```powershell
cd C:\apk\web
npm run build
```

---

### Step 4: Dashboard Access Karo

**Browser me naya tunnel URL open karo:**
```
https://NEW-URL-HERE.trycloudflare.com
```

**✅ Ab dashboard open ho jayega!**

---

## 🔍 Verification Checklist

- [ ] Server running hai? (Terminal me `Server API: http://localhost:3000` dikhega)
- [ ] Tunnel running hai? (Tunnel window open hai aur URL dikha raha hai)
- [ ] Tunnel URL copy kiya? (Tunnel window se)
- [ ] Tunnel URL code me set kiya? (`GET_TUNNEL_URL.bat` se)
- [ ] Dashboard rebuild kiya? (`cd web && npm run build`)
- [ ] Browser me naya URL open kiya?

---

## ⚠️ Common Issues

### Issue 1: "Server already running"
**Fix:**
```powershell
# Kill old server process
Get-Process -Name "node" | Where-Object { $_.Path -like "*apk*" } | Stop-Process -Force

# Kill old tunnel
Get-Process -Name "cloudflared" | Stop-Process -Force

# Start fresh
START_SERVER_TUNNEL.bat
```

### Issue 2: "Port 3000 already in use"
**Fix:**
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill that process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Start server again
cd C:\apk\server
npm start
```

### Issue 3: "Tunnel URL keeps changing"
**Solution:**
- Har baar tunnel restart pe URL change hota hai
- Isliye har baar `GET_TUNNEL_URL.bat` se update karo
- Ya permanent tunnel setup karo (advanced)

---

## 🎯 Quick Fix Commands

```powershell
# 1. Kill old processes
Get-Process -Name "node","cloudflared" -ErrorAction SilentlyContinue | Stop-Process -Force

# 2. Start fresh
cd C:\apk
START_SERVER_TUNNEL.bat

# 3. Wait 10 seconds, then check tunnel window for URL

# 4. Set new URL
GET_TUNNEL_URL.bat

# 5. Rebuild dashboard
cd C:\apk\web
npm run build

# 6. Open dashboard in browser (new tunnel URL)
```

---

## ✅ Success Indicators

**Server Running:**
```
========================================
   Phone Remote Server Started!
========================================
Server API: http://localhost:3000/api
Dashboard:  http://localhost:3000
```

**Tunnel Running:**
```
Your quick Tunnel has been created! Visit it:
https://xxxx-xxxx-xxxx.trycloudflare.com
```

**Dashboard Working:**
- Browser me dashboard open ho jayega
- "Connected Devices" section dikhega
- Error 1016 nahi dikhega

---

**Ab try karo aur batao! 🚀**

