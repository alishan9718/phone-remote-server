import io from 'socket.io-client';
import DeviceInfo from 'react-native-device-info';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Default server URL - can be changed in Settings
// IMPORTANT: Use Cloudflare Tunnel URL (NOT Cloudflare Pages URL)
// App install ke baad Settings me URL set karo (tunnel window se copy karke)
// Example: https://xxxx.trycloudflare.com
// Server URL - Update this after deploying to Render
// After deployment, replace with: https://phone-remote-server.onrender.com
const DEFAULT_SERVER_URL = 'https://phone-remote-server.onrender.com';

let socket = null;
let connectionCallback = null;

export const connectToServer = async (callback) => {
  if (socket && socket.connected) {
    if (callback) callback(true);
    return socket;
  }

  try {
    // Get server URL from storage or use default
    let serverUrl = DEFAULT_SERVER_URL;
    try {
      const savedUrl = await AsyncStorage.getItem('serverUrl');
      if (savedUrl && savedUrl !== 'https://xxxx.trycloudflare.com') {
        serverUrl = savedUrl;
      }
    } catch (error) {
      console.log('Using default server URL');
    }

    // If still using placeholder, try localhost (for development) or show alert
    if (serverUrl === 'https://xxxx.trycloudflare.com') {
      console.log('Server URL not set. Trying localhost for development...');
      // Try localhost first (if on same network)
      serverUrl = 'http://localhost:3000';
      // Note: This won't work from phone unless on same WiFi
      // User must set tunnel URL in Settings
    }

    const deviceId = await DeviceInfo.getUniqueId();
    const deviceName = DeviceInfo.getModel();
    const osVersion = Platform.OS === 'android' 
      ? `Android ${Platform.Version}` 
      : `iOS ${Platform.Version}`;

    socket = io(serverUrl, {
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      transports: ['websocket', 'polling'], // Support both for Cloudflare Tunnel
      timeout: 20000, // Increase timeout for tunnel
    });

    socket.on('connect', () => {
      console.log('Connected to server');
      
      // Register device
      socket.emit('register', {
        id: deviceId,
        name: deviceName,
        os: osVersion,
        platform: Platform.OS,
      });

      if (callback) callback(true);
      if (connectionCallback) connectionCallback(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
      if (callback) callback(false);
      if (connectionCallback) connectionCallback(false);
    });

    socket.on('connect_error', (error) => {
      console.error('Connection error:', error);
      if (callback) callback(false);
      if (connectionCallback) connectionCallback(false);
    });

    return socket;
  } catch (error) {
    console.error('Socket connection error:', error);
    if (callback) callback(false);
    return null;
  }
};

export const getSocket = () => socket;

export const disconnect = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

