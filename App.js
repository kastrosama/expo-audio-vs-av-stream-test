import React, { useRef, useState } from 'react';
import { Button, View, Text } from 'react-native';
import { Audio } from 'expo-av';
import { useAudioPlayer } from 'expo-audio';

const STREAM_URL = 'http://178.32.146.187:8025/';

export default function App() {
  const [isAVPlaying, setIsAVPlaying] = useState(false);
  const avSound = useRef(null);

  const {
    isPlaying: isAudioPlaying,
    play,
    pause,
    error,
  } = useAudioPlayer(STREAM_URL);

  const handleAV = async () => {
    try {
      if (!avSound.current) {
        const { sound } = await Audio.Sound.createAsync(
          { uri: STREAM_URL },
          { shouldPlay: true }
        );
        avSound.current = sound;
        setIsAVPlaying(true);
      } else {
        const status = await avSound.current.getStatusAsync();
        if (status.isPlaying) {
          await avSound.current.pauseAsync();
          setIsAVPlaying(false);
        } else {
          await avSound.current.playAsync();
          setIsAVPlaying(true);
        }
      }
    } catch (e) {
      console.log('expo-av error', e);
    }
  };

  const handleAudio = async () => {
    try {
      if (isAudioPlaying) {
        await pause();
      } else {
        await play();
      }
    } catch (e) {
      console.log('expo-audio error', e);
    }
  };

  return (
    <View style={{ padding: 50 }}>
      <Button
        title={isAVPlaying ? 'Pause (expo-av)' : 'Play (expo-av)'}
        onPress={handleAV}
      />
      <View style={{ height: 20 }} />
      <Button
        title={isAudioPlaying ? 'Pause (expo-audio)' : 'Play (expo-audio)'}
        onPress={handleAudio}
      />
      {error && <Text>expo-audio error: {error.message}</Text>}
    </View>
  );
}
