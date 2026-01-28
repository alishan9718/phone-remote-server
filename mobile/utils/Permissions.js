import { Platform, PermissionsAndroid, Alert, Linking } from 'react-native';
import * as MediaLibrary from 'expo-media-library';

export const requestAllPermissions = async () => {
  if (Platform.OS === 'android') {
    try {
      console.log('Starting permission requests...');
      
      // Show permission request alert FIRST (with timeout to prevent hanging)
      await Promise.race([
        new Promise((resolve) => {
          Alert.alert(
            'Permissions Required',
            'This app needs several permissions to function properly. Please grant all permissions.',
            [{ text: 'OK', onPress: () => resolve() }]
          );
        }),
        new Promise(resolve => setTimeout(resolve, 5000)) // 5 second timeout
      ]);

      // Request storage permissions (Android 13+ uses different permissions)
      let storageGranted = false;
      try {
        if (Platform.Version >= 33) {
          // Android 13+ - use new permissions
          const storageResult = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
            PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
            PermissionsAndroid.PERMISSIONS.READ_MEDIA_AUDIO,
          ]);
          storageGranted = 
            storageResult['android.permission.READ_MEDIA_IMAGES'] === 'granted' ||
            storageResult['android.permission.READ_MEDIA_VIDEO'] === 'granted';
        } else {
          // Android 12 and below
          const storageResult = await PermissionsAndroid.requestMultiple([
            PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
            PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          ]);
          storageGranted = 
            storageResult['android.permission.READ_EXTERNAL_STORAGE'] === 'granted' &&
            storageResult['android.permission.WRITE_EXTERNAL_STORAGE'] === 'granted';
        }
      } catch (error) {
        console.error('Storage permission error:', error);
        storageGranted = false;
      }

      // Request media library permission
      let mediaGranted = false;
      try {
        const mediaResult = await MediaLibrary.requestPermissionsAsync();
        mediaGranted = mediaResult.status === 'granted';
      } catch (error) {
        console.error('Media permission error:', error);
        mediaGranted = false;
      }

      // Request usage stats permission (requires Settings)
      try {
        const usageStatsResult = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.PACKAGE_USAGE_STATS
        );
        
        if (usageStatsResult !== 'granted') {
          Alert.alert(
            'Usage Stats Permission',
            'Please enable "Usage Access" in Settings for activity monitoring.',
            [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Open Settings',
                onPress: () => {
                  Linking.openSettings();
                },
              },
            ]
          );
        }
      } catch (error) {
        console.log('Usage stats permission error:', error);
        Alert.alert(
          'Usage Stats Permission',
          'Please enable "Usage Access" manually in Settings > Apps > System Service > App permissions',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Open Settings',
              onPress: () => {
                Linking.openSettings();
              },
            },
          ]
        );
      }

      // Show result (non-blocking)
      setTimeout(() => {
        if (storageGranted || mediaGranted) {
          // At least some permissions granted - continue
          console.log('Some permissions granted');
        } else {
          // No permissions - show alert but don't block
          Alert.alert(
            'Permissions Needed',
            'Some permissions were denied. App will work with limited features. You can grant permissions later in Settings.',
            [{ text: 'OK' }]
          );
        }
      }, 1000);
      
      // Return true if at least one permission granted (don't block app)
      return storageGranted || mediaGranted;
    } catch (error) {
      console.error('Permission request error:', error);
      Alert.alert(
        'Permission Error',
        'An error occurred while requesting permissions.',
        [{ text: 'OK' }]
      );
      return false;
    }
  }
  
  // iOS permissions
  try {
    const mediaResult = await MediaLibrary.requestPermissionsAsync();
    return mediaResult.status === 'granted';
  } catch (error) {
    return false;
  }
};

// Keep old function for backward compatibility
export const requestPermissions = requestAllPermissions;

