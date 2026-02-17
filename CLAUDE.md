# CLAUDE.md — Audio Sender + Audio Receiver (LiveKit) Project Context

This document is the canonical onboarding + development context for Claude Code.
It describes the architecture, conventions, constraints, and expected workflows for:

- **Audio Sender (Host / Guide app)**: joins a LiveKit room as publisher and sends microphone audio.
- **Audio Receiver (Listener / Participant app)**: joins as subscriber and plays the audio stream.

If something conflicts between this doc and the code, treat the code as source of truth and update this doc.

---

## 1) High-level product goal

We provide a **reliable, low-friction one-way audio experience** for guided tours:
- A guide starts broadcasting (Sender).
- Participants join a channel (Receiver).
- Participants should quickly hear audio with minimal steps, good UX around network/headphones/permissions, and clear error states.

Key non-functional goals:
- Fast join time (TTFA: time-to-first-audio).
- Robust reconnection behavior.
- Clear diagnostics for common issues (permissions, Bluetooth/headphones, low bandwidth, backgrounding).
- Simple “channel” abstraction: the user thinks in channels, not rooms/tokens.

---

## 2) Repos / directory layout

### Option A — two repos
- `audio-sender/` (Expo React Native app)
- `audio-receiver/` (Expo React Native app)
- optional `backend/` (token generation, room management)

### Option B — monorepo
- `apps/sender/`
- `apps/receiver/`
- `packages/shared/` (common UI + i18n + utils)
- `services/token-server/` (token generation)

Document which one is in use here:
- **Current layout:** Option A — two repos
  - Sender: `../guide-audio-sender-v2/` (separate Expo RN app)
  - Receiver: `../guide-audio-receiver-v2/` (this repo — Expo RN app)
  - Shared: none (no shared package yet)
  - Token server: hosted at `https://guide-app-wine.vercel.app/` (external)

---

## 3) Tech stack

- **React Native (Expo)** for both apps
- **LiveKit** for WebRTC audio streaming
  - `livekit-client` (core SDK)
  - `react-native-webrtc` (WebRTC layer)
- **expo-router** for navigation (if applicable)
- **Internationalization:** `useI18n()` hook + locale dictionaries (JSON)
- Logging + diagnostics: local in-app logs panel for debugging

---

## 4) Core concepts and data model

### Channel
A user-visible identifier like:
- `channelName` (string)
- `userName` (string) for participant identity display/logging

Internally:
- `channelName` maps to a **LiveKit room name**.
- Access requires a **token** minted by our server.

### Roles
- **Sender/Host**: publishes microphone audio track(s)
- **Receiver/Listener**: subscribes to host audio tracks

### Authentication
We generally do **not** use full user auth for listeners.
Token requests should be allowed with a simple authorization mechanism (API key / signed request) depending on security needs.

---

## 5) Audio Sender app (Host)

Responsibilities:
- Request microphone permission
- Connect to LiveKit room (token + URL)
- Publish mic audio track
- Show:
  - Live status
  - Connection status
  - Participant count / remote participants (optional)
  - Quick troubleshooting (permissions, network)

Important UX:
- “Go Live” should be explicit and reversible.
- Clear feedback if mic permission is denied or revoked.

---

## 6) Audio Receiver app (Listener)

Responsibilities:
- Connect to LiveKit room (token + URL)
- Subscribe to remote audio track(s)
- Ensure the audio route behaves sensibly (speaker vs earpiece vs bluetooth)
- Provide pre-flight checks:
  - network quality
  - headphone/Bluetooth detected
  - volume hints
- Provide reconnection + “retry” flows
- Provide logs to diagnose join failures

Important UX:
- The user should not need to understand WebRTC.
- Provide actionable errors (e.g., “No internet”, “Mic permission not needed here”, “Channel not live”).

---

## 7) LiveKit / WebRTC behavior

We rely on LiveKit Room events. Common ones:
- `RoomEvent.Connected`
- `RoomEvent.Disconnected`
- `RoomEvent.Reconnecting`
- `RoomEvent.Reconnected`
- `RoomEvent.TrackSubscribed`
- `RoomEvent.TrackUnsubscribed`
- `RoomEvent.ParticipantConnected / ParticipantDisconnected`

Implementation notes:
- Always detach listeners on unmount.
- Keep connection state machine explicit:
  - `idle -> connecting -> connected -> reconnecting -> disconnected`
- Handle token expiration gracefully (re-mint token + reconnect).

---

## 8) Token server (required)

Claude Code should assume:
- Tokens must be minted server-side using LiveKit server SDK.
- Apps never embed the LiveKit API secret.

Contract (example):
- `POST /livekit/token`
  - body: `{ room: string, identity: string, role: "host"|"listener" }`
  - returns: `{ token: string, url: string }`

If the actual API differs, update this section.

---

## 9) Environment variables / configuration

Typical config:
- `LIVEKIT_URL`
- `TOKEN_SERVER_URL`
- `APP_ENV=dev|staging|prod`

Rules:
- Never commit secrets.
- Use `.env` and Expo config patterns (`app.config.js` or `app.json` + `expo-constants`).
- Claude Code must preserve environment handling.

---

## 10) Permissions & platform specifics

### Receiver
- Generally no microphone permission required.
- Must handle audio routing and background limitations (platform dependent).

### Sender
- Requires microphone permission.
- Must handle:
  - permission denial
  - permission revoked while live
  - audio interruptions

Claude Code should:
- Add platform checks (iOS/Android) when needed.
- Avoid breaking Expo managed workflow unless explicitly planned.

---

## 11) Error handling and diagnostics (must-have)

We maintain a user-facing debug log panel in-app:
- Append structured log items:
  - timestamp
  - type: `info|warn|error`
  - message
  - optional payload (stringified carefully)

Guidelines:
- Never log secrets (tokens, API keys).
- Prefer actionable error text for users.
- Keep “Retry” logic deterministic.

---

## 12) Coding conventions

### General
- Prefer functional components + hooks.
- Keep UI components dumb; put LiveKit logic into a service/hook layer.
- Avoid deeply nested effects. Prefer a single “connection manager” hook.

### Naming
- Components: `PascalCase`
- Hooks: `useSomething`
- Utilities: `camelCase`

### State
- Keep connection state in one place.
- Avoid multiple sources of truth for `connected/live/error`.

### Logging
- Always log:
  - token fetch start/finish
  - connect start/finish
  - room events transitions
  - track subscribe/unsubscribe

---

## 13) “Do not do” list (project constraints)

Claude Code must NOT:
- Commit secrets or tokens.
- Replace LiveKit with another provider unless requested.
- Introduce heavy state libraries unless there’s a clear win.
- Refactor navigation/UI wildly without matching wireframes + flows.
- Remove the debug/log capability.

---

## 14) Development workflow

### Run
- `npm install` (or `pnpm i`)
- `npx expo start`

### Common tasks
- Add a new screen:
  - create route (expo-router) or add to navigator
  - create UI per wireframe
  - connect to flow definitions

### PR expectations
- Small incremental commits.
- Each change updates:
  - code
  - TODO.md (checkboxes)
  - CLAUDE.md if architecture changes

---

## 15) Wireframes and flows (where to look)

Claude Code must consult:
- `wireframes/` for UI expectations (screenshots/mockups)
- `flows/` for navigation + behavior rules
- `TODO.md` for priority order + acceptance criteria

If something is missing:
- Claude Code should add a TODO entry proposing what to clarify.

---

## 16) Acceptance criteria (definition of done)

Receiver:
- Joining a channel results in audio when host is live.
- Clear error if channel not live.
- Reconnect works after brief network drop.
- Headphone/network checks do not block but inform.

Sender:
- Going live publishes mic audio reliably.
- Shows live/connected status.
- Stops publishing cleanly.

Diagnostics:
- Logs show meaningful event sequence for any failure.

---

## 17) Current known issues / context (keep updated)

Fill in current known issues here, e.g.:
- Settings modal / header navigation simplification
- Any known rn-webrtc quirks
- Token failures or “Failed to retrieve client token”
- Audio route problems on certain Android devices

---

## 18) Roadmap (short)

- Stabilize connection + reconnection state machine
- Improve pre-flight checks UX
- Add “channel directory” or QR join (optional)
- Add backend hardening (rate limits, auth)
- Ship production build and test matrix (iOS/Android)
