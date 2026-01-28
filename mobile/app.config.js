export default {
  expo: {
    name: 'SnakeGame',
    slug: 'phone-remote',
    version: '1.0.0',
    orientation: 'portrait',
    // icon: './assets/icon.png', // Commented out - will use default
    userInterfaceStyle: 'light',
    splash: {
      // image: './assets/splash.png', // Commented out - will use default
      resizeMode: 'contain',
      backgroundColor: '#000000',
    },
    assetBundlePatterns: ['**/*'],
    extra: {
      eas: {
        projectId: 'be70ddb7-3160-4aab-b6c0-f5421911cd0c'
      }
    },
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.remotephone.client',
    },
    android: {
      package: 'com.remotephone.client',
      permissions: [
        'INTERNET',
        'ACCESS_NETWORK_STATE',
        'FOREGROUND_SERVICE',
        'WAKE_LOCK',
        'READ_EXTERNAL_STORAGE',
        'WRITE_EXTERNAL_STORAGE',
        'PACKAGE_USAGE_STATS',
        'QUERY_ALL_PACKAGES',
      ],
    },
    web: {
      // favicon: './assets/favicon.png', // Commented out - will use default
    },
    plugins: [
      // Removed expo-screen-capture plugin due to compatibility issues
    ],
  },
};

