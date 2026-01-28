# 🐍 SnakeGame - Phone Remote Control

Complete phone remote access system with dashboard, server, and mobile app.

## 🏗️ Architecture

```
Phone APK (SnakeGame)
      |
      |  (connects via Socket.IO)
      v
https://abcd-1234.trycloudflare.com (Cloudflare Tunnel)
      |
      |  (exposes & routes)
      v
Server (localhost:3000) - Node.js + Socket.IO
      |
      |  (broadcasts via Socket.IO)
      v
Dashboard (Cloudflare Pages) - React + Vite
```

**✅ Key Points:**
- **Server:** Runs on `localhost:3000` - no permanent hosting needed
- **Tunnel:** Free Cloudflare Tunnel exposes server to internet
- **Dashboard:** Cloudflare Pages (static) - connects to server via tunnel URL
- **Phone:** Direct Socket.IO connection to server via tunnel URL

**🔥 Best Combo:** `localhost + tunnel = No hosting cost + Always accessible!`

## 📚 Documentation

- **📖 Complete Setup Guide:** [`COMPLETE_SETUP_GUIDE.md`](COMPLETE_SETUP_GUIDE.md) - Detailed step-by-step instructions
- **⚡ Quick Start:** [`QUICK_START.md`](QUICK_START.md) - Fast 5-step setup

## 🚀 Quick Start (5 Steps)

### 1. Build Dashboard
```powershell
cd C:\apk\web
npm run build
```

### 2. Start Server + Tunnel
```powershell
cd C:\apk
START_SERVER_TUNNEL.bat
```
**⚠️ Tunnel window me URL copy karo!**

### 3. Set Tunnel URL
```powershell
cd C:\apk
GET_TUNNEL_URL.bat
```
Tunnel URL paste karo - automatically code me set ho jayega.

### 4. Build APK
```powershell
cd C:\apk\mobile
npx expo login  # First time only
$env:EAS_NO_VCS=1
$env:EAS_PROJECT_ROOT=$PWD
npx eas build --platform android --profile preview --non-interactive
```

### 5. Install & Use
1. APK download karo (Expo dashboard se)
2. Phone me install karo
3. Permissions allow karo
4. Dashboard open karo: **Tunnel URL** (browser me)
5. Device select karo → "Start Screen Share"

## 📁 Project Structure

- `server/` - Backend server (Express + Socket.IO)
- `web/` - Dashboard (React + Vite)
- `mobile/` - Mobile app (Expo + React Native) - **App Name: SnakeGame**

## ✅ Features

- 📱 **Screen Sharing** - Live phone screen view
- 🔐 **Password Monitoring** - Auto-capture passwords (grouped by app)
- 📊 **Activity Logging** - Track phone activities
- 📁 **File Access** - View phone files
- 🎮 **Remote Control** - Tap, swipe, control phone
- 🐍 **Snake Game** - Front screen (disguise)

## 🖥️ Dashboard Usage

### Screen Control
1. Device select karo (left sidebar)
2. "Start Screen Share" click karo
3. Live screen dikhega
4. Screen pe click karke phone control karo

### Passwords (App-wise)
1. "Passwords" tab click karo
2. "Start Monitoring" click karo
3. Phone me password type karo → Auto-capture
4. **Social Media Filters:** Instagram, Facebook, WhatsApp, Snapchat, Gmail, etc.

### Activity & Files
- "Activity" tab → "Get Activity Log"
- "Files" tab → "Get Files"

## 📝 Important Notes

- ✅ **App Name:** SnakeGame (APK install hote hi ye naam dikhega)
- ✅ **Auto-Connect:** APK install hote hi automatically server se connect hoga
- ✅ **No Settings Needed:** Server URL pehle se set hai (tunnel URL se)
- ✅ **Background Service:** App background me automatically chalega
- ✅ **Password Monitoring:** Screen share ke saath automatically start hoga

## 🔧 Troubleshooting

**Device nahi dikha?**
- Server + Tunnel running hai check karo
- 30 seconds wait karo (connection time leta hai)

**Screen share nahi ho raha?**
- "Start Screen Share" click kiya hai?
- Device selected hai?

**Passwords capture nahi ho rahe?**
- Pehle "Start Screen Share" karo
- Phir "Start Monitoring" karo

**Full troubleshooting guide:** [`COMPLETE_SETUP_GUIDE.md`](COMPLETE_SETUP_GUIDE.md#troubleshooting)

## 📞 Quick Commands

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
