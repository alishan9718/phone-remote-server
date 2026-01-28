import { Platform, AppState } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { getSocket } from './SocketService';

let activityLog = [];
let lastAppState = AppState.currentState;

// Monitor app state changes
AppState.addEventListener('change', (nextAppState) => {
  if (lastAppState !== nextAppState) {
    logActivity({
      type: 'app_state_change',
      from: lastAppState,
      to: nextAppState,
      timestamp: Date.now(),
    });
    lastAppState = nextAppState;
  }
});

export const monitorActivity = {
  sendLog: async (sock) => {
    const socket = sock || getSocket();
    if (!socket) return;

    try {
      const deviceId = await DeviceInfo.getUniqueId();
      
      const logData = {
        deviceId,
        activities: activityLog.slice(-100), // Last 100 activities
        timestamp: Date.now(),
      };

      socket.emit('activity-log', logData);
      
      // Clear old logs
      if (activityLog.length > 100) {
        activityLog = activityLog.slice(-100);
      }
    } catch (error) {
      console.error('Activity log error:', error);
    }
  },

  log: (activity) => {
    activityLog.push({
      ...activity,
      timestamp: Date.now(),
    });
  },
};

const logActivity = (activity) => {
  monitorActivity.log(activity);
};

