import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Audio as ExpoAV } from 'expo-av';
import * as ExpoAudio from 'expo-audio';

const STREAM_URL = 'http://178.32.146.187:8025/stream'; // your stream

export default function App() {
  const [isPlayingAV, setIsPlayingAV] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const avSoundRef = useRef(null);
  const audioPlayerRef = useRef(null);

  const handleExpoAV = async () => {
    try {
      if (isPlayingAV) {
        await avSoundRef.current.pauseAsync();
        setIsPlayingAV(false);
      } else {
        if (!avSoundRef.current) {
          const { sound } = await ExpoAV.Sound.createAsync(
            { uri: STREAM_URL },
            { shouldPlay: true }
          );
          avSoundRef.current = sound;
        } else {
          await avSoundRef.current.playAsync();
        }
        setIsPlayingAV(true);
      }
    } catch (err) {
      console.error('Expo AV error:', err);
    }
  };

  const handleExpoAudio = async () => {
    try {
      if (!isPlayingAudio) {
        const audio = new ExpoAudio.Audio({
          source: { uri: STREAM_URL },
          onPlaybackStatusUpdate: (status) => {
            console.log('Expo Audio Status:', status);
          }
        });

        audioPlayerRef.current = audio;

        await audio.loadAsync(); // Fails here or does nothing
        await audio.playAsync(); // Expected to fail or do nothing
        setIsPlayingAudio(true);
      } else {
        await audioPlayerRef.current.pauseAsync();
        setIsPlayingAudio(false);
      }
    } catch (err) {
      console.error('Expo Audio error:', err);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Expo AV vs Expo Audio Stream Test</Text>

      <TouchableOpacity style={styles.button} onPress={handleExpoAV}>
        <Text style={styles.buttonText}>
          {isPlayingAV ? 'Pause (expo-av)' : 'Play Stream (expo-av)'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleExpoAudio}>
        <Text style={styles.buttonText}>
          {isPlayingAudio ? 'Pause (expo-audio)' : 'Play Stream (expo-audio)'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        If expo-audio fails, check console output for error.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  title: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 20
  },
  button: {
    backgroundColor: '#1db954',
    padding: 15,
    borderRadius: 10,
    marginVertical: 10,
    width: '100%'
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },
  note: {
    marginTop: 30,
    color: '#aaa',
    fontSize: 12,
    textAlign: 'center'
  }
});
