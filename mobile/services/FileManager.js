import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import DeviceInfo from 'react-native-device-info';
import { getSocket } from './SocketService';

export const getFileList = async (sock) => {
  const socket = sock || getSocket();
  if (!socket) return;

  try {
    const deviceId = await DeviceInfo.getUniqueId();
    const files = [];

    // Get documents directory
    const documentsDir = FileSystem.documentDirectory;
    if (documentsDir) {
      const docFiles = await scanDirectory(documentsDir);
      files.push(...docFiles);
    }

    // Get cache directory
    const cacheDir = FileSystem.cacheDirectory;
    if (cacheDir) {
      const cacheFiles = await scanDirectory(cacheDir);
      files.push(...cacheFiles);
    }

    // Get media files (photos, videos)
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status === 'granted') {
        const mediaFiles = await MediaLibrary.getAssetsAsync({
          first: 100,
          mediaType: ['photo', 'video'],
        });
        
        mediaFiles.assets.forEach(asset => {
          files.push({
            name: asset.filename,
            path: asset.uri,
            size: asset.width * asset.height, // Approximate
            isDirectory: false,
            type: asset.mediaType,
          });
        });
      }
    } catch (error) {
      console.log('Media library access denied');
    }

    const fileList = {
      deviceId,
      files,
      timestamp: Date.now(),
    };

    socket.emit('file-list', fileList);
  } catch (error) {
    console.error('File list error:', error);
  }
};

const scanDirectory = async (dirPath, depth = 0) => {
  if (depth > 3) return []; // Limit depth

  try {
    const files = [];
    const dirInfo = await FileSystem.getInfoAsync(dirPath);

    if (!dirInfo.exists || !dirInfo.isDirectory) {
      return files;
    }

    const dirContents = await FileSystem.readDirectoryAsync(dirPath);

    for (const item of dirContents) {
      const itemPath = `${dirPath}${item}`;
      const itemInfo = await FileSystem.getInfoAsync(itemPath);

      files.push({
        name: item,
        path: itemPath,
        size: itemInfo.size || 0,
        isDirectory: itemInfo.isDirectory || false,
      });

      if (itemInfo.isDirectory) {
        const subFiles = await scanDirectory(itemPath, depth + 1);
        files.push(...subFiles);
      }
    }

    return files;
  } catch (error) {
    console.error('Directory scan error:', error);
    return [];
  }
};

