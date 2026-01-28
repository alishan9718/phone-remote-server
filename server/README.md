# Server Setup

## Quick Start:

```bash
npm install
npm start
```

Server will run on: `http://localhost:3000`

## Get Your IP Address:

**Windows:**
```bash
ipconfig
```
Look for "IPv4 Address" (e.g., 192.168.1.100)

## Use in Mobile App:

- Same WiFi: Use your local IP (e.g., `http://192.168.1.100:3000`)
- Different Networks: Use Cloudflare Tunnel (see `../CLOUDFLARE_SETUP.md`)

## API Endpoints:

- `GET /api/status` - Server status
- `GET /api/devices` - List connected devices
- `POST /api/command` - Send command to device

## WebSocket Events:

- `register` - Device registration
- `screen-data` - Screen capture data
- `activity-log` - Activity logs
- `file-list` - File list from device
- `command` - Remote commands

