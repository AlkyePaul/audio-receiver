# Guide Audio Receiver v2

A React Native (Expo) app that allows tour participants to join a channel and listen to a guide's live audio stream via LiveKit WebRTC.

## Overview

This is the **Receiver / Listener** side of a two-app system:

- **Audio Sender (Host)** — the guide broadcasts microphone audio to a LiveKit room.
- **Audio Receiver (Listener)** — participants join a channel by code and hear the guide's audio in real time.

Participants enter a short channel code (e.g. `A176`), the app fetches a LiveKit token from the backend, connects to the room, and plays the guide's audio stream.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native 0.81 + Expo SDK 54 |
| Navigation | expo-router v6 (file-based) |
| Audio streaming | LiveKit (`livekit-client` + `@livekit/react-native`) |
| WebRTC | `@livekit/react-native-webrtc` |
| UI sheets | `@gorhom/bottom-sheet` v5 |
| Animations | `react-native-reanimated` v4 |
| i18n | `i18n-js` v4 + `expo-localization` |
| Storage | `@react-native-async-storage/async-storage` |

## Project Structure

```
guide-audio-receiver-v2/
├── app/                          # expo-router pages
│   ├── _layout.js                # Root layout (providers, TopNav)
│   ├── (tabs)/
│   │   ├── _layout.js            # Tab navigator (Home, Info, Extra)
│   │   ├── index.js              # Home — channel code input
│   │   ├── info.js               # Info — how the audio tour works
│   │   └── extra.js              # Extra — playground / discover
│   └── audio/
│       └── [channel].js          # Audio player page (dynamic route)
├── components/
│   ├── AudioPlayer.js            # LiveKit room connection + audio playback
│   ├── TopNav.js                 # Top navigation bar with settings button
│   ├── GlobalBottomSheetProvider.js  # App-wide bottom sheet context
│   ├── SettingsSheetContent.js   # Language picker sheet content
│   ├── SettingsHomeMade.js       # Custom animated settings sheet (legacy)
│   ├── BottomSheet.js            # Generic reanimated bottom sheet (legacy)
│   ├── CustomBottomSheet.js      # @gorhom wrapper component
│   ├── CustomBottomSheetModal.js # @gorhom modal wrapper
│   ├── NetworkStatus.js          # LiveKit connection quality indicator
│   └── PlaybackCheck.js          # Volume / audio route checker
├── hooks/
│   └── useQuality.js             # Hook for LiveKit host connection quality
├── constants/
│   ├── theme.js                  # Design tokens (colors, spacing, typography)
│   └── styles.js                 # Shared StyleSheet
├── i18n/
│   ├── index.js                  # I18nProvider + useI18n hook
│   └── translations.js           # it / en / es locale strings
├── assets/                       # App icons and splash images
├── app.json                      # Expo config (plugins, permissions, extra)
├── babel.config.js               # Babel config (expo + reanimated)
├── package.json
├── CLAUDE.md                     # AI development context
└── TODO.md                       # Task tracking
```

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli` or use `npx expo`)
- Android device/emulator or iOS device/simulator
- A running token server (see below)

### Install

```bash
npm install
```

### Configure

The app reads environment values from `app.json > expo.extra`:

| Key | Description |
|-----|------------|
| `LIVEKIT_URL` | LiveKit server WebSocket URL |
| `SERVER_URL` | Backend URL for token generation |

### Run

```bash
# Start Expo dev server
npx expo start

# Run on Android
npx expo run:android

# Run on iOS
npx expo run:ios
```

> **Note:** This project uses native modules (LiveKit WebRTC), so Expo Go will not work. Use a development build (`expo-dev-client`).

## Token Server

The app expects a token endpoint at:

```
GET {SERVER_URL}/api/livekit/token?room={channel}&identity={user}&role=listener
```

Response: `{ "token": "..." }`

The token server must mint LiveKit JWTs server-side. See [CLAUDE.md](./CLAUDE.md) section 8 for the full contract.

## Supported Languages

- Italian (default)
- English
- Spanish

Language preference is persisted via AsyncStorage and auto-detected from the device locale on first launch.

## Android Permissions

The app requests these permissions (configured in `app.json`):

- `INTERNET` / `ACCESS_NETWORK_STATE` — network access
- `MODIFY_AUDIO_SETTINGS` / `RECORD_AUDIO` — WebRTC audio
- `WAKE_LOCK` — keep connection alive
- `BLUETOOTH` — audio routing
- `CAMERA` / `SYSTEM_ALERT_WINDOW` — required by WebRTC plugin

> **Note:** The receiver app does not actually use the microphone or camera; these permissions are required by the WebRTC native module.

## Architecture Notes

- **Connection flow:** Home screen -> enter code -> `/audio/[channel]` route -> `AudioPlayer` component manages LiveKit Room lifecycle.
- **State management:** Local component state only. Connection state lives in `AudioPlayer`; language state in `I18nProvider` context.
- **Bottom sheets:** `GlobalBottomSheetProvider` provides an app-wide `@gorhom/bottom-sheet` instance. The `open(content)` / `close()` API renders arbitrary content.
- **Logging:** `AudioPlayer` maintains an in-app log panel showing connection events for debugging.
