# Phone Remote - React Native Mobile App

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Update Server URL
Edit `services/SocketService.js`:
```javascript
const SERVER_URL = 'http://YOUR_LAPTOP_IP:3000';
```

### 3. Run App

**Development (Expo Go):**
```bash
npm start
```
Scan QR code with Expo Go app

**Production Build (APK):**
```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Configure
eas build:configure

# Build APK
eas build --platform android
```

## Features

- ✅ **Snake Game** - Play on app start
- ✅ Visible in app drawer (normal app)
- ✅ Auto-requests all permissions on start
- ✅ Background service
- ✅ Screen sharing
- ✅ File access
- ✅ Activity monitoring
- ✅ Remote control

## Important Files

- `App.js` - Main app entry (invisible UI)
- `services/BackgroundService.js` - Background service manager
- `services/SocketService.js` - Server connection
- `services/ScreenCapture.js` - Screen capture
- `services/ActivityMonitor.js` - Activity logging
- `services/FileManager.js` - File access
- `android/app/src/main/AndroidManifest.xml` - Android config (hidden launcher)

## Notes

- App shows Snake game on start
- All permissions requested automatically on launch
- Background service starts after permissions granted
- App is visible in app drawer (normal app)

