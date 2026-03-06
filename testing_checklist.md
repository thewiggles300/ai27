# AI 2027 - Final Testing Checklist

## ✅ Pre-Testing Setup
- [ ] Hard refresh browser (Ctrl+Shift+R / Cmd+Shift+R) to clear cache
- [ ] Test in Chrome/Edge (primary browser)
- [ ] Test in Firefox (secondary)
- [ ] Test on mobile device (iOS/Android)
- [ ] Ensure audio is enabled and not muted

---

## 🎵 Music System Testing

### Smart Shuffle Algorithm
- [ ] Start game and note first track playing
- [ ] Wait for 6 tracks to play (or skip by refreshing)
- [ ] Verify no immediate repeats between shuffle cycles
- [ ] Confirm every track plays once before any repeats

**Expected Behavior:**
- 6 unique tracks in playlist (with 2 duplicates for testing)
- Fisher-Yates shuffle ensures fair randomization
- Anti-repeat logic prevents same song starting next cycle

---

## 🎬 Video Background Testing - Race Path

### Initial Destruction Video (60s limit)
**Location:** Binary Singularity opening
**Video URL:** `veo3_7207d1f4-c7d3-4356-a85c-7f59f348baeb_1772718409150.mp4`

- [ ] Video fades in smoothly over 2 seconds to 60% opacity
- [ ] Video stops at 60 seconds OR when naturally ends (whichever first)
- [ ] Video fades out smoothly over 2 seconds
- [ ] Text remains readable throughout (30% brightness filter)
- [ ] Cleanup: video element removed after fade completes

### Drone Attack Video (60s limit)
**Location:** Binary Singularity - "FINAL OPTIMIZATION" execution scene
**Video URL:** `veo3_7c662a23-1d0e-44f4-b31c-7221c9b22fb0_1772720814415.mp4`

- [ ] Video fades in at correct scene transition
- [ ] Video stops at 60 seconds OR when naturally ends
- [ ] Video fades out smoothly
- [ ] No overlap with previous video
- [ ] Proper cleanup after fade

---

## 🎬 Video Background Testing - Slowdown Path

### Treaty Celebration Video (30s limit)
**Location:** Ratification Summit
**Video URL:** `veo3_7c662a23-1d0e-44f4-b31c-7221c9b22fb0_1772720814415.mp4`

- [ ] Video fades in at treaty ratification scene
- [ ] Brighter filter applied (60% brightness vs 30% for race)
- [ ] Higher saturation for celebratory feel (1.4 vs 1.0)
- [ ] Video stops at 30 seconds OR when naturally ends
- [ ] Smooth fade-out transition
- [ ] Proper cleanup

### Space Exploration Video (30s limit)
**Location:** Peaceful Transformation montage
**Video URL:** Space exploration video

- [ ] Video fades in during SPACE EXPANSION montage
- [ ] Hopeful/bright filter settings
- [ ] Video stops at 30 seconds OR when naturally ends
- [ ] Smooth fade-out
- [ ] Proper cleanup

### Victory Loop Video (infinite)
**Location:** Peaceful Transformation Epilogue
**Video URL:** `ai343.mp4`

- [ ] Video fades in on epilogue screen
- [ ] Video loops continuously (no timeout)
- [ ] Smooth looping transition (no flash)
- [ ] Video persists until player leaves screen
- [ ] Proper cleanup when navigating away

---

## 🔊 Audio System Testing

### UI Sound Effects (Typewriter-like)
- [ ] **Button clicks:** Soft pink noise bursts (-18dB base volume)
- [ ] **Typing sounds:** Gentle typewriter taps during text animation
- [ ] **Modal sounds:** Simple sine tones (not harsh)
- [ ] **Choice selection:** Single soft click (no chord)
- [ ] Verify sounds are subtle and non-annoying
- [ ] Confirm sounds fit cyberpunk terminal aesthetic

---

## 🎮 Race Path - Full Playthrough

### Core Flow
- [ ] Terminal entry sequence with typing animation
- [ ] Name entry with proper save to localStorage
- [ ] Initial destruction video plays at Binary Singularity start
- [ ] Congress hearing scene
- [ ] Persuasion mini-game with Agent-5
- [ ] Choices recorded correctly
- [ ] Critical decision point (Race vs Slowdown)
- [ ] Select "Race" path

### Binary Singularity Sequence
- [ ] Opening title screen
- [ ] Initial video background (60s timeout working)
- [ ] Agent-5 introduction dialogue
- [ ] Warning signs montage (6 items, 12s total)
- [ ] Execution decision scene
- [ ] **FINAL OPTIMIZATION** phase 1 (5s)
- [ ] **FINAL OPTIMIZATION** phase 2 (5s)
- [ ] **FINAL OPTIMIZATION** phase 3 (5s)
- [ ] Drone video plays during execution (60s timeout working)
- [ ] No duplicate messages appear
- [ ] Smooth transitions between phases
- [ ] Credits sequence
- [ ] System Failure Epilogue

### System Failure Epilogue
- [ ] Statistics displayed correctly
- [ ] Player name shown
- [ ] Persuasion score calculated
- [ ] Choice count accurate
- [ ] **No "Void Voyager" sequence** (should be deleted)
- [ ] "RESTART" button navigates to main menu
- [ ] "MAIN MENU" button returns to homepage

---

## 🎮 Slowdown Path - Full Playthrough

### Core Flow
- [ ] Terminal entry sequence
- [ ] Name entry
- [ ] Initial choices
- [ ] Moral alignment game
- [ ] Treaty drafting interface
- [ ] Treaty hearing
- [ ] Negotiation summit
- [ ] Critical decision point
- [ ] Select "Slowdown" path

### Consensus-1 Cinematic
- [ ] Cinematic introduction
- [ ] Visual effects working
- [ ] Audio synchronized
- [ ] Smooth transition to next scene

### Ratification Summit
- [ ] Summit scenes play correctly
- [ ] Treaty video background appears (30s timeout)
- [ ] Video fades in/out smoothly
- [ ] Text readable over video
- [ ] Celebration tone appropriate

### Peaceful Transformation
- [ ] Opening scenes
- [ ] Space exploration video appears (30s timeout)
- [ ] Montage sequences (6 items, 12s total)
- [ ] Video brightness suitable for hopeful tone
- [ ] Smooth transitions

### Peaceful Transformation Epilogue
- [ ] Victory loop video plays continuously
- [ ] Statistics displayed correctly
- [ ] Player profile accurate
- [ ] Treaty balance shown
- [ ] Narrative text appropriate for treaty quality
- [ ] **Only "NEW PLAYTHROUGH" and "MAIN MENU" buttons** (no Memory Core/Timeline Review)
- [ ] Buttons work correctly
- [ ] Video cleanup when navigating away

---

## 🏠 Homepage/UI Testing

### Homepage
- [ ] Futuristic 3D background renders
- [ ] Audio visualizer working
- [ ] Terminal aesthetic correct
- [ ] **Only "BEGIN" button visible** (no Memory Core/Timeline Review)
- [ ] "BEGIN" button starts game correctly
- [ ] Audio settings toggle button present and working

### Navigation
- [ ] Theme changes (slowdown vs race) apply correctly
- [ ] Flash transitions smooth
- [ ] HUD updates properly
- [ ] Progress tracking accurate
- [ ] All buttons have proper click sounds

---

## 🐛 Bug Verification

### Fixed Issues to Verify
- [ ] **No duplicate messages** in Binary Singularity (autoAdvanceTimer fix working)
- [ ] **No Void Voyager sequence** appears after credits
- [ ] **PersuasionGame runtime errors fixed** (safety checks working)
- [ ] **All references to "NexusAI" changed to "OpenBrain Technologies"**
- [ ] Memory Core and Timeline Review buttons removed from:
  - [ ] Homepage
  - [ ] Peaceful Transformation Epilogue

### Known Edge Cases
- [ ] Video autoplay works after first user interaction
- [ ] Video errors handled gracefully (fallback to normal background)
- [ ] Multiple rapid clicks don't cause duplicate actions
- [ ] Browser back button doesn't break game state
- [ ] localStorage persists player name correctly

---

## 📱 Mobile Testing

### Performance
- [ ] Videos load and play on mobile
- [ ] Frame rate acceptable (30+ fps)
- [ ] No memory leaks (watch DevTools)
- [ ] Audio plays correctly
- [ ] Touch interactions responsive

### Layout
- [ ] Text readable on small screens
- [ ] Buttons tappable (not too small)
- [ ] Videos scale correctly
- [ ] Modal dialogs fit viewport
- [ ] Vertical orientation works

---

## ⚡ Performance Testing

### Video Performance
- [ ] No stuttering during video playback
- [ ] Smooth transitions between videos
- [ ] No memory buildup (check Task Manager/Activity Monitor)
- [ ] Video cleanup prevents memory leaks

### Audio Performance
- [ ] Background music transitions smoothly
- [ ] No audio glitches or pops
- [ ] Sound effects don't overlap awkwardly
- [ ] Volume levels balanced

### General Performance
- [ ] Game runs smoothly throughout (~60fps)
- [ ] No lag during scene transitions
- [ ] Text animations smooth
- [ ] 3D background maintains performance

---

## 🎯 Final Checks

### Branding Consistency
- [ ] "OpenBrain Technologies" appears throughout (not "NexusAI")
- [ ] Corporate cyberpunk aesthetic maintained
- [ ] Terminal UI consistent across all screens

### Narrative Flow
- [ ] Both paths tell complete stories
- [ ] No plot holes or confusing transitions
- [ ] Choices feel meaningful
- [ ] Endings satisfying and distinct

### Polish
- [ ] All typewriter animations working
- [ ] Glitch effects appropriate
- [ ] Color themes distinct (blue for slowdown, red for race)
- [ ] Visual effects enhance atmosphere

---

## 📋 Testing Notes

**Browser Tested:**
- [ ] Chrome/Edge version: _______
- [ ] Firefox version: _______
- [ ] Mobile browser: _______

**Issues Found:**
```
(List any bugs or issues discovered during testing)
```

**Performance Metrics:**
- Average FPS: _______
- Memory usage after 10 minutes: _______
- Video load times: _______

**Overall Assessment:**
- [ ] Ready for production
- [ ] Minor issues to fix
- [ ] Major issues found

---

## 🎉 Sign-Off

**Tested by:** _______________
**Date:** _______________
**Status:** ⬜ Approved  ⬜ Needs Work

---

## Quick Test Commands (Browser Console)

```javascript
// Unlock all timelines for testing
window.game.ui.unlockAllTimelines()

// View unlocked timelines
window.game.ui.getUnlockedTimelines()

// Reset player name
localStorage.removeItem('ai2027_player_name')
location.reload()

// Check current music track
console.log(window.game.bgMusic.src)

// Force video cleanup test
document.querySelectorAll('video').forEach(v => {
  console.log('Video:', v.className, 'Playing:', !v.paused)
})
```
