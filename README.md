# expo-audio-vs-av-stream-test

This demo project shows that HTTP streaming works using `expo-av`, but fails using `expo-audio`.

## Stream URL used
http://178.32.146.187:8025/

## What this project does

- Button 1: Plays the stream using `expo-av` – works as expected  
- Button 2: Attempts to play the same stream using `expo-audio` – does nothing or silently fails

## Dependencies

Install the following dependencies to run the project:

```bash
npx expo install expo-av expo-audio

## How to Run

npx create-expo-app
# Or clone this repo and run:
npm install
npm start

- Updated to use correct `expo-audio` API (`useAudioPlayer`) based on dev feedback
