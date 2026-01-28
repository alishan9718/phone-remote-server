const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*", // Allow all origins (Cloudflare Pages + Mobile App)
    methods: ["GET", "POST"],
    credentials: true
  },
  transports: ['websocket', 'polling'], // Support both transports
  allowEIO3: true, // Compatibility
  pingTimeout: 60000, // Increase for cloud hosting
  pingInterval: 25000 // Keep connection alive
});

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Store connected devices
const connectedDevices = new Map();
const deviceScreens = new Map();

// Serve static files from web build (dashboard)
const webDistPath = path.join(__dirname, '../web/dist');
app.use(express.static(webDistPath));

// API Routes
app.get('/api/status', (req, res) => {
  res.json({ 
    status: 'online', 
    connectedDevices: connectedDevices.size 
  });
});

app.get('/api/devices', (req, res) => {
  const devices = Array.from(connectedDevices.values()).map(device => ({
    id: device.id,
    name: device.name,
    lastSeen: device.lastSeen,
    online: device.online
  }));
  res.json(devices);
});

app.post('/api/command', (req, res) => {
  const { deviceId, command, data } = req.body;
  const device = connectedDevices.get(deviceId);
  
  if (device && device.socket) {
    device.socket.emit('command', { command, data });
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Device not found' });
  }
});

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // Device registration
  socket.on('register', (deviceInfo) => {
    const device = {
      id: deviceInfo.id || socket.id,
      name: deviceInfo.name || 'Unknown Device',
      socket: socket,
      lastSeen: new Date(),
      online: true
    };
    
    connectedDevices.set(device.id, device);
    console.log('Device registered:', device.name);
    
    socket.emit('registered', { deviceId: device.id });
    io.emit('device-update', Array.from(connectedDevices.values()));
  });

  // Screen data from phone
  socket.on('screen-data', (data) => {
    deviceScreens.set(data.deviceId, {
      image: data.image,
      timestamp: new Date()
    });
    
    // Broadcast to all web clients
    io.emit('screen-update', {
      deviceId: data.deviceId,
      image: data.image
    });
  });

  // Activity logs from phone
  socket.on('activity-log', (log) => {
    io.emit('new-activity', log);
  });

  // File list from phone
  socket.on('file-list', (data) => {
    socket.broadcast.emit('file-list-update', data);
  });

  // Password data from phone
  socket.on('password-list', (data) => {
    io.emit('password-list-update', data);
  });

  // Password saved event
  socket.on('password-saved', (data) => {
    io.emit('new-password', data);
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    for (const [id, device] of connectedDevices.entries()) {
      if (device.socket.id === socket.id) {
        device.online = false;
        device.lastSeen = new Date();
        console.log('Device disconnected:', device.name);
        io.emit('device-update', Array.from(connectedDevices.values()));
        break;
      }
    }
  });
});

// Serve dashboard for all other routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(webDistPath, 'index.html'));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log('========================================');
  console.log('   Phone Remote Server Started!');
  console.log('========================================');
  console.log(`Server running on port: ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Server URL: ${process.env.RENDER_EXTERNAL_URL || `http://localhost:${PORT}`}`);
  console.log('========================================');
  console.log('\n✅ Server is ready!');
  console.log('📡 Socket.IO server is running');
  console.log('🌐 WebSocket support: Enabled');
  console.log('\n');
});
