# TODO — Audio Sender + Receiver

## P0 (must ship)
- [ ] Token server: stable `/token` endpoint (host + listener)
- [ ] Receiver: join channel + play audio reliably
- [ ] Sender: go live + publish mic audio
- [ ] Reconnect behavior for both apps
- [ ] User-facing error states + retry
- [ ] In-app logs panel

## P1 (should ship)
- [ ] Network / headphone checks UX polish
- [ ] Better empty state when no host present
- [ ] Basic analytics (join time, disconnect reason)
- [ ] Wire in `NetworkStatus` component (exists but unused in AudioPlayer)
- [ ] Wire in `PlaybackCheck` component (exists but unused — volume warning)
- [ ] Add `Reconnecting` / `Reconnected` room events to AudioPlayer (only Connected/Disconnected handled currently)
- [ ] Consolidate bottom sheet components — remove legacy `BottomSheet.js` and `SettingsHomeMade.js` in favor of `GlobalBottomSheetProvider` + `@gorhom/bottom-sheet`
- [ ] Translate hardcoded strings: `SettingsSheetContent` "Close" button text, `PlaybackCheck` warning message

## P2 (nice-to-have)
- [ ] QR join
- [ ] Channel history / favorites
- [ ] Remote config

---

## Optimization Notes (from code review)

### Performance
- **`userName` instability (FIXED):** `app/audio/[channel].js` was generating a new random `userName` on every render, causing unnecessary reconnections. Fixed with `useRef`.
- **Event listener cleanup (FIXED):** `hooks/useQuality.js` was calling `room.off(event)` without passing handler references, meaning listeners were never actually removed. Fixed by storing handler refs.
- **Volume polling frequency:** `PlaybackCheck.js` polls volume every 800ms. Consider increasing to 2-3 seconds or using an event-based approach if available.

### Dead / Redundant Code
- **4 bottom sheet implementations:** `BottomSheet.js` (custom reanimated), `SettingsHomeMade.js` (custom modal), `CustomBottomSheet.js` (@gorhom wrapper), `CustomBottomSheetModal.js` (@gorhom modal wrapper). The app now uses `GlobalBottomSheetProvider` with `@gorhom/bottom-sheet` — the legacy custom implementations (`BottomSheet.js`, `SettingsHomeMade.js`) can be removed.
- **`CustomBottomSheetModal.js`** has hardcoded "Awesome" text and is only used as a test — consider removing or making it generic.
- **Unused `styles` object in `info.js` (FIXED):** Was defining styles that shadowed the shared `s` import.

### Missing Features (per CLAUDE.md)
- **Reconnection events:** `AudioPlayer.js` only handles `Connected`, `Disconnected`, `TrackSubscribed`, `TrackUnsubscribed`. Missing `Reconnecting` and `Reconnected` events for robust reconnection UX.
- **Token expiration handling:** No logic to re-mint tokens on expiry (CLAUDE.md section 7).
- **Connection state machine:** Current state is split across `connected`, `live`, `error` booleans. Could be unified into a single state enum (`idle | connecting | connected | reconnecting | disconnected | error`).

### i18n
- **Translation consistency (FIXED):** English and Spanish locales had Italian text in `audio.title`, `audio.subtitle`, and `extra` section. All three locales are now normalized with matching keys.
- **Hardcoded strings remaining:** "Close" button in `SettingsSheetContent.js`, volume warning in `PlaybackCheck.js`.
