# 🐍 SnakeGame - Quick Start Guide

## ⚡ Fast Setup (5 Steps)

### 1️⃣ Build Dashboard
```powershell
cd C:\apk\web
npm run build
```

### 2️⃣ Start Server + Tunnel
```powershell
cd C:\apk
START_SERVER_TUNNEL.bat
```
**⚠️ Tunnel window me URL copy karo!**

### 3️⃣ Set Tunnel URL
```powershell
cd C:\apk
GET_TUNNEL_URL.bat
```
**URL paste karo jab prompt aaye**

### 4️⃣ Build APK
```powershell
cd C:\apk\mobile
npx expo login  # First time only
$env:EAS_NO_VCS=1
$env:EAS_PROJECT_ROOT=$PWD
npx eas build --platform android --profile preview --non-interactive
```

### 5️⃣ Install & Use
1. APK download karo (Expo dashboard se)
2. Phone me install karo
3. Permissions allow karo
4. Dashboard open karo: **Tunnel URL** (browser me)
5. Device select karo → "Start Screen Share"

---

## 🖥️ Dashboard Usage

### Screen Control
1. Device select karo (left sidebar)
2. "Start Screen Share" click karo
3. Live screen dikhega
4. Screen pe click karke phone control karo

### Passwords
1. "Passwords" tab click karo
2. "Start Monitoring" click karo
3. Phone me password type karo → Auto-capture hoga
4. App filter se specific app ke passwords dekh sakte ho

### Activity & Files
- "Activity" tab → "Get Activity Log"
- "Files" tab → "Get Files"

---

## 🔧 Common Issues

**Device nahi dikha?**
- Server + Tunnel running hai check karo
- 30 seconds wait karo (connection time leta hai)

**Screen share nahi ho raha?**
- "Start Screen Share" click kiya hai?
- Device selected hai?

**Passwords capture nahi ho rahe?**
- Pehle "Start Screen Share" karo
- Phir "Start Monitoring" karo

---

## 📱 App Name: **SnakeGame**

APK install hote hi:
- ✅ Auto-connect hoga server se
- ✅ Permissions mangega
- ✅ Snake game screen dikhega (normal hai)
- ✅ Background me service chalega

---

**Full Guide:** `COMPLETE_SETUP_GUIDE.md` me detailed steps hain!

