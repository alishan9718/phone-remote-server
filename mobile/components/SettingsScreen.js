import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen({ onBack }) {
  const [serverUrl, setServerUrl] = useState('https://xxxx.trycloudflare.com');

  React.useEffect(() => {
    loadServerUrl();
  }, []);

  const loadServerUrl = async () => {
    try {
      const savedUrl = await AsyncStorage.getItem('serverUrl');
      if (savedUrl) {
        setServerUrl(savedUrl);
      }
    } catch (error) {
      console.log('Error loading server URL:', error);
    }
  };

  const saveServerUrl = async () => {
    try {
      await AsyncStorage.setItem('serverUrl', serverUrl);
      Alert.alert(
        'Success', 
        'Server URL saved! Reconnecting to server...',
        [
          {
            text: 'OK',
            onPress: () => {
              // Reload app to reconnect
              if (typeof window !== 'undefined') {
                window.location.reload();
              } else {
                // For React Native, restart connection
                onBack();
              }
            }
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to save server URL');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.label}>Server URL:</Text>
        <TextInput
          style={styles.input}
          value={serverUrl}
          onChangeText={setServerUrl}
          placeholder="https://xxxx.trycloudflare.com"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Text style={styles.hint}>
          Enter Cloudflare Tunnel URL (from tunnel window)
        </Text>

        <TouchableOpacity style={styles.saveButton} onPress={saveServerUrl}>
          <Text style={styles.saveButtonText}>Save Server URL</Text>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Connection Methods:</Text>
          <Text style={styles.infoText}>
            <Text style={styles.boldText}>Same WiFi:</Text> Use laptop's local IP{'\n'}
            Example: http://192.168.1.100:3000{'\n\n'}
            <Text style={styles.boldText}>Different Networks:</Text> Use Cloudflare URL{'\n'}
            (Phone SIM + Laptop WiFi){'\n'}
            Example: https://abc-xyz.trycloudflare.com{'\n\n'}
            <Text style={styles.boldText}>Find IP:</Text> CMD में "ipconfig" type करें{'\n\n'}
            <Text style={styles.boldText}>Cloudflare Setup:</Text> See CLOUDFLARE_SETUP.md (Best!)
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    color: '#4CAF50',
    fontSize: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 10,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#1a1a1a',
    color: '#ffffff',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
    fontSize: 16,
    marginBottom: 10,
  },
  hint: {
    color: '#888',
    fontSize: 12,
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#1a1a1a',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333',
  },
  infoTitle: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    color: '#ffffff',
    fontSize: 12,
    lineHeight: 18,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#4CAF50',
  },
});

