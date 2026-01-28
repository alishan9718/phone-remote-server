# 🐍 SnakeGame - Complete Setup & Usage Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Step 1: Build Dashboard](#step-1-build-dashboard)
3. [Step 2: Start Server & Tunnel](#step-2-start-server--tunnel)
4. [Step 3: Set Tunnel URL](#step-3-set-tunnel-url)
5. [Step 4: Build APK](#step-4-build-apk)
6. [Step 5: Install APK on Phone](#step-5-install-apk-on-phone)
7. [Step 6: Use Dashboard](#step-6-use-dashboard)
8. [Troubleshooting](#troubleshooting)

---

## 📦 Prerequisites

### Required Software:
- ✅ Node.js (v16+)
- ✅ npm or yarn
- ✅ Expo CLI (`npm install -g expo-cli eas-cli`)
- ✅ Expo Account (free)
- ✅ Cloudflared (already in `server/cloudflared.exe`)

### Required Accounts:
- ✅ Expo Account: https://expo.dev/signup
- ✅ Login: `npx expo login`

---

## 🚀 Step 1: Build Dashboard

**Location:** `C:\apk\web`

```powershell
cd C:\apk\web
npm install
npm run build
```

**Expected Output:**
```
✓ built in XXXms
```

**Check:** `web/dist/` folder me files honi chahiye.

---

## 🌐 Step 2: Start Server & Tunnel

**Location:** `C:\apk`

### Option A: Using Batch File (Recommended)
```powershell
cd C:\apk
START_SERVER_TUNNEL.bat
```

### Option B: Manual
```powershell
# Terminal 1: Start Server
cd C:\apk\server
npm start

# Terminal 2: Start Tunnel (5 seconds baad)
cd C:\apk\server
.\cloudflared tunnel --url http://localhost:3000
```

**What Happens:**
1. Server start hoga on `http://localhost:3000`
2. Tunnel window open hogi
3. Tunnel URL dikhega: `https://xxxx-xxxx-xxxx.trycloudflare.com`

**⚠️ IMPORTANT:** Tunnel window me jo URL dikhega, wo **COPY KARO**!

**Example URL:**
```
https://fate-investigators-acrylic-ambient.trycloudflare.com
```

---

## 🔗 Step 3: Set Tunnel URL

**Location:** `C:\apk`

### Option A: Using Batch File (Recommended)
```powershell
cd C:\apk
GET_TUNNEL_URL.bat
```

**Fir prompt me tunnel URL paste karo:**
```
Tunnel URL: https://xxxx-xxxx-xxxx.trycloudflare.com
```

### Option B: Manual Update

**File 1:** `mobile/services/SocketService.js`
```javascript
const DEFAULT_SERVER_URL = 'https://xxxx-xxxx-xxxx.trycloudflare.com';
```

**File 2:** `web/src/App.jsx`
```javascript
const SERVER_URL = process.env.VITE_SERVER_URL || 'https://xxxx-xxxx-xxxx.trycloudflare.com';
```

**Fir dashboard rebuild karo:**
```powershell
cd C:\apk\web
npm run build
```

---

## 📱 Step 4: Build APK

**Location:** `C:\apk\mobile`

### Login to Expo (First Time Only)
```powershell
cd C:\apk\mobile
npx expo login
```

### Build APK
```powershell
cd C:\apk\mobile
$env:EAS_NO_VCS=1
$env:EAS_PROJECT_ROOT=$PWD
npx eas build --platform android --profile preview --non-interactive
```

**What Happens:**
1. Code upload hoga Expo servers pe
2. Build start hogi (5-10 minutes)
3. APK download link milega

**Expected Output:**
```
✔ Build finished
📦 APK: https://expo.dev/artifacts/xxxxx
```

**Download APK:**
- Expo dashboard se download karo: https://expo.dev/accounts/[username]/projects/phone-remote/builds
- Ya direct link se download karo

---

## 📲 Step 5: Install APK on Phone

### Method 1: Direct Install
1. APK file phone me transfer karo (USB/Bluetooth/Email)
2. Phone me "Unknown Sources" enable karo:
   - Settings → Security → Unknown Sources ✅
3. APK file open karo
4. Install button click karo

### Method 2: ADB Install (For Developers)
```powershell
adb install path\to\app.apk
```

### After Installation:
1. **App open karo** - "SnakeGame" naam se dikhega
2. **Permissions allow karo:**
   - ✅ Internet
   - ✅ Storage
   - ✅ Background Service
   - ✅ Usage Stats
   - ✅ All other permissions
3. **Snake Game screen dikhega** - ye normal hai
4. **App background me automatically connect hoga** server se

**✅ Check:** App install hone ke 10-15 seconds baad dashboard me device dikhna chahiye.

---

## 🖥️ Step 6: Use Dashboard

### Access Dashboard

Dashboard ko access karne ke **2 tarike** hain:

#### **Option 1: Via Tunnel URL (Recommended) ✅**

**Kya hai?**
- Ye **Cloudflare Tunnel** se milne wala URL hai
- Tunnel window me jo URL dikhega, wo hi use karo
- **Internet se kahi se bhi access kar sakte ho** (phone, laptop, koi bhi device)

**Kaise use kare?**
1. `START_SERVER_TUNNEL.bat` chalao
2. Tunnel window me URL dikhega, jaise:
   ```
   https://fate-investigators-acrylic-ambient.trycloudflare.com
   ```
3. Ye URL **copy karo**
4. Browser me **paste karo** aur Enter press karo
5. Dashboard open ho jayega! 🎉

**Example:**
```
Tunnel window me dikhega:
https://fate-investigators-acrylic-ambient.trycloudflare.com

Browser me ye URL open karo:
https://fate-investigators-acrylic-ambient.trycloudflare.com
```

**⚠️ Important:**
- Har baar tunnel restart karne pe URL **change ho sakta hai**
- Agar URL change ho, to `GET_TUNNEL_URL.bat` se update karo

---

#### **Option 2: Via Localhost (Only if same network) ⚠️**

**Kya hai?**
- Ye sirf **same computer** pe kaam karega
- Ya **same WiFi network** pe (agar phone/laptop same WiFi pe ho)

**Kaise use kare?**
1. Server start karo (`START_SERVER_TUNNEL.bat`)
2. Browser me ye URL open karo:
   ```
   http://localhost:3000
   ```
3. Dashboard open ho jayega

**⚠️ Limitations:**
- ❌ Sirf **same computer** pe kaam karega
- ❌ **Internet se access nahi kar sakte** (dusre network se)
- ❌ Phone se access karne ke liye **same WiFi** chahiye

**Example:**
```
Agar server C:\apk\server pe chal raha hai:
Browser me open karo: http://localhost:3000
```

**💡 Recommendation:**
- **Hamesha Option 1 (Tunnel URL) use karo**
- Ye **zada flexible** hai aur **kahi se bhi access** kar sakte ho
- Phone se bhi access kar sakte ho (agar tunnel URL phone me browser me open karo)
image.png
### Dashboard Features

#### 1. 📱 Screen Tab
- **Start Screen Share:** Phone ka live screen dekh sakte ho
- **Stop Screen Share:** Screen sharing band karo
- **Click on Screen:** Phone me tap kar sakte ho
- **Swipe Controls:** Phone me swipe kar sakte ho

**Usage:**
1. Device select karo (left sidebar se)
2. "Start Screen Share" button click karo
3. Live screen dikhega
4. Screen pe click karke phone control karo

#### 2. 🔐 Passwords Tab
- **All Passwords:** Saare saved passwords
- **Filter by App:** Instagram, Facebook, WhatsApp, etc.
- **Copy Password:** One-click copy
- **Auto-Refresh:** New passwords automatically add hote hain

**Usage:**
1. "Passwords" tab click karo
2. "Start Monitoring" button click karo
3. Phone me jab bhi password enter hoga, automatically capture hoga
4. App-wise filter se specific app ke passwords dekh sakte ho

**Social Media Filters:**
- 📷 Instagram
- 👥 Facebook
- 💬 WhatsApp
- 👻 Snapchat
- 📧 Gmail
- 🐦 Twitter/X
- 📺 YouTube

#### 3. 📊 Activity Tab
- **Activity Log:** Phone ki saari activities
- **App Switches:** Kaunse apps open hue
- **Timestamps:** Har activity ka time

**Usage:**
1. "Activity" tab click karo
2. "Get Activity Log" button click karo
3. Real-time activities dikhengi

#### 4. 📁 Files Tab
- **File List:** Phone ki files
- **File Size:** Har file ka size
- **File Type:** File extension

**Usage:**
1. "Files" tab click karo
2. "Get Files" button click karo
3. File list dikhegi

---

## 🔧 Troubleshooting

### Problem 1: APK Install Hone Ke Baad Device Dashboard Me Nahi Dikha

**Solution:**
1. ✅ Check karo ki server aur tunnel dono chal rahe hain
2. ✅ Tunnel URL sahi hai ya nahi (GET_TUNNEL_URL.bat se update karo)
3. ✅ Phone me Internet connection hai ya nahi
4. ✅ App me permissions allow kiye hain ya nahi
5. ✅ App ko 30 seconds wait karo - connection thoda time leta hai

**Check Connection:**
- App open karo
- Console logs check karo (if debugging)
- Dashboard me "Connected Devices" section check karo

### Problem 2: Screen Share Nahi Ho Raha

**Solution:**
1. ✅ "Start Screen Share" button click kiya hai ya nahi
2. ✅ Device selected hai ya nahi
3. ✅ App background me running hai ya nahi
4. ✅ Phone me screen capture permission hai ya nahi

**Fix:**
- App ko force close karke dobara open karo
- Dashboard me "Start Screen Share" dobara click karo

### Problem 3: Passwords Capture Nahi Ho Rahe

**Solution:**
1. ✅ "Start Monitoring" button click kiya hai ya nahi
2. ✅ Screen Share enabled hai ya nahi (password monitoring screen share ke saath chalta hai)
3. ✅ Phone me password field me typing ho rahi hai ya nahi

**Fix:**
- Pehle "Start Screen Share" karo
- Phir "Start Monitoring" karo
- Phone me login page open karke password type karo

### Problem 4: Tunnel URL Change Ho Gaya

**Solution:**
1. Tunnel restart karo (tunnel window close karke dobara start karo)
2. Naya URL copy karo
3. `GET_TUNNEL_URL.bat` se update karo
4. Dashboard rebuild karo: `cd web && npm run build`
5. APK rebuild karo (agar zarurat ho)

### Problem 5: Dashboard Me "No devices connected"

**Solution:**
1. ✅ Server running hai ya nahi check karo
2. ✅ Tunnel running hai ya nahi check karo
3. ✅ Tunnel URL sahi hai ya nahi check karo
4. ✅ Phone me app install hai aur permissions allow kiye hain
5. ✅ Phone me Internet connection hai

**Quick Fix:**
- Server restart karo
- Tunnel restart karo
- Phone me app restart karo

---

## 📝 Important Notes

### ✅ What Works Automatically:
- App install hote hi automatically connect hoga
- Server URL pehle se set hai (manual setting ki zarurat nahi)
- Background service automatically start hoga
- Password monitoring screen share ke saath automatically start hoga

### ⚠️ What You Need to Do:
- Server + Tunnel start karna hoga
- Tunnel URL set karna hoga (first time)
- Dashboard me "Start Screen Share" click karna hoga
- Dashboard me "Start Monitoring" click karna hoga (passwords ke liye)

### 🔒 Security:
- Tunnel URL har baar change hota hai (tunnel restart pe)
- APK me URL hardcoded hai (tunnel URL set karke rebuild karna padega)
- Dashboard password protected nahi hai (add kar sakte ho agar chahiye)

---

## 🎮 Quick Start Checklist

- [ ] Dashboard build kiya (`cd web && npm run build`)
- [ ] Server start kiya (`START_SERVER_TUNNEL.bat`)
- [ ] Tunnel URL copy kiya
- [ ] Tunnel URL set kiya (`GET_TUNNEL_URL.bat`)
- [ ] Dashboard rebuild kiya (agar URL change hua)
- [ ] APK build kiya (`cd mobile && eas build`)
- [ ] APK download kiya
- [ ] APK phone me install kiya
- [ ] Permissions allow kiye
- [ ] Dashboard open kiya (tunnel URL se)
- [ ] Device select kiya
- [ ] Screen Share start kiya
- [ ] Password Monitoring start kiya

---

## 🆘 Support

Agar koi problem ho:
1. Server logs check karo
2. Tunnel logs check karo
3. Phone me app logs check karo (if debugging enabled)
4. Dashboard console check karo (F12)

---

## 📞 Quick Commands Reference

```powershell
# Build Dashboard
cd C:\apk\web && npm run build

# Start Server + Tunnel
cd C:\apk && START_SERVER_TUNNEL.bat

# Set Tunnel URL
cd C:\apk && GET_TUNNEL_URL.bat

# Build APK
cd C:\apk\mobile
$env:EAS_NO_VCS=1
$env:EAS_PROJECT_ROOT=$PWD
npx eas build --platform android --profile preview --non-interactive
```

---

**✅ Setup Complete! Ab dashboard use karo aur phone control karo! 🎉**

