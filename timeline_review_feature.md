# Timeline Review Feature

## Overview
A gallery system that allows players to replay major cinematic sequences from the main menu after completing them in gameplay.

## Features

### Two Unlockable Timelines

1. **The Unified Future (Consensus-1)**
   - **Icon:** 🤝
   - **Color Theme:** Cyan (#4fc3f7)
   - **Unlock Condition:** Complete a playthrough with successful treaty ratification
   - **Content:** 20+ cinematic scenes showing Safer-4 and DeepCent-2 merging into Consensus-1
   - **Player Choices:** 3 pivotal decisions that affect the narrative
   - **Endings:** 3 distinct outcomes based on player philosophy

2. **The Fragmented Future**
   - **Icon:** 💔
   - **Color Theme:** Red (#ff6b6b)
   - **Unlock Condition:** Complete a playthrough with failed treaty negotiations
   - **Content:** 25+ cinematic scenes showing the catastrophic AI arms race
   - **Player Choices:** 2 critical decisions during the escalation
   - **Endings:** 3 failure scenarios (The Void, The Gamble, Too Late for Diplomacy)

### User Interface

#### Main Menu Integration
- **Timeline Review Button** added to title screen alongside BEGIN and MEMORY CORE
- Button displays visual badge showing unlocked count (e.g., "2/2")
- Locked state (grey/purple) vs unlocked state (cyan glow)
- Hover effects with glow animations

#### Timeline Gallery Panel
- **Header Section:**
  - Large hourglass icon (⏳)
  - Title: "TIMELINE REVIEW"
  - Subtitle: "Alternate Futures of 2028-2030"
  - Progress tracker: "X / 2 Timelines Unlocked"

- **Description:**
  - Explains the feature and reminds players about skip functionality
  
- **Timeline Cards:**
  - Grid layout (2 columns on desktop, 1 on mobile)
  - Each card shows:
    - Timeline icon with color-coded glow
    - Name and subtitle
    - Lock/unlock status icon
    - Description of the timeline
    - Stats: scenes count, choices count, endings count
    - "REPLAY TIMELINE" button (when unlocked)
    - Unlock instructions (when locked)
  - Hover effects: lift animation and colored shadow

#### Replay Complete Modal
- Shows after cinematic finishes
- Timeline icon and name
- "RETURN TO MENU" button
- Returns to Timeline Review gallery for easy sequential viewing

### Technical Implementation

#### Files Modified

1. **UISystem.js** (~250 lines added)
   - `getUnlockedTimelines()` - Retrieves unlocked timelines from localStorage
   - `saveUnlockedTimeline(type)` - Persists timeline unlock to localStorage
   - `showTimelineReview()` - Displays the timeline gallery UI
   - `replayTimeline(type)` - Initiates cinematic replay with mock data
   - `showTimelineReplayComplete(type)` - Shows completion screen
   - `unlockAllTimelines()` - Debug helper for testing

2. **index.html** (~400 lines CSS added)
   - Timeline Review button styles
   - Gallery panel styles with gradient backgrounds
   - Timeline card styles with CSS variables for dynamic coloring
   - Hover animations and transitions
   - Replay complete modal styles
   - Mobile responsive breakpoints

3. **main.js** (5 lines added)
   - Debug console commands for testing
   - Help text showing how to unlock timelines

#### Data Persistence

**localStorage Keys:**
- `ai2027_unlocked_timelines` - Array of unlocked timeline types
  - Example: `["consensus", "fragmented"]`

**Automatic Unlocking:**
- `startConsensus1Cinematic()` - Calls `saveUnlockedTimeline('consensus')` on completion
- `startFragmentedFutureCinematic()` - Calls `saveUnlockedTimeline('fragmented')` on completion

#### Replay System

**Mock Data Generation:**
- Creates safe default player data for cinematics
- Includes playerName, alignmentProfile, treatyDraft
- Prevents undefined errors during replay

**Cinematic Instances:**
- Consensus: Creates `Consensus1Cinematic` with successful treaty data
  - senateSupport: 75%, chinaConfidence: 70%
- Fragmented: Creates `FragmentedFutureCinematic` with China rejection scenario
  - senateSupport: 45%, chinaConfidence: 25%

### User Experience Flow

1. **First Playthrough:**
   - Player completes game with treaty success/failure
   - Timeline automatically unlocked and saved to localStorage
   - No notification shown (seamless)

2. **Returning to Menu:**
   - Timeline Review button shows badge with unlock count
   - Button glows with cyan color when timelines available
   - Button is always visible but dimmed when nothing unlocked

3. **Opening Timeline Review:**
   - Gallery shows both timelines
   - Locked timelines display with:
     - Reduced opacity (60%)
     - Lock icon (🔒)
     - Instructions: "Complete a playthrough with..."
   - Unlocked timelines display with:
     - Full brightness
     - Unlock icon (🔓) with pulse animation
     - Stats and replay button
     - Hover lift effect

4. **Replaying Timeline:**
   - Click "REPLAY TIMELINE" button
   - Gallery fades out
   - Cinematic starts immediately
   - Skip button available after 5 seconds
   - All player choices available during replay
   - Different choices can be explored

5. **After Replay:**
   - Completion modal appears
   - Click "RETURN TO MENU"
   - Returns to Timeline Review gallery
   - Can replay again or try other timeline

### Design Philosophy

**Color Coding:**
- Consensus (Success): Cyan/Blue - represents hope, unity, progress
- Fragmented (Failure): Red - represents danger, fragmentation, chaos

**Accessibility:**
- Clear visual hierarchy
- Large touch targets for buttons
- Readable fonts (IBM Plex Mono for titles, Inter for descriptions)
- High contrast borders and text
- Responsive design for all screen sizes

**User Empowerment:**
- Non-linear viewing - watch any unlocked timeline in any order
- Repeatable - no limit on replays
- Persistent - unlocks carry across sessions
- Exploratory - make different choices during replays

### Testing

**Debug Commands:**
```javascript
// Open browser console and run:
window.game.ui.unlockAllTimelines()  // Unlock both timelines
window.game.ui.getUnlockedTimelines() // Check what's unlocked
location.reload() // Reload to see changes
```

**Manual Testing:**
1. Start fresh game
2. Complete slowdown path with successful treaty → unlocks Consensus
3. Return to title → Timeline Review shows 1/2
4. Click Timeline Review → Consensus card unlocked, Fragmented locked
5. Click "REPLAY TIMELINE" → Consensus-1 cinematic plays
6. Make choices, watch ending
7. Click "RETURN TO MENU" → back to gallery

### Future Enhancements

**Potential additions:**
- Stats tracking: "Times watched", "Completion date"
- Favorite/bookmark system
- Scene selection (jump to specific moments)
- Comparison mode (side-by-side timeline analysis)
- Achievement integration
- Social sharing of choices made
- Commentary/director's notes mode

### Known Limitations

1. **No Scene Selection:** Must watch entire cinematic (can skip)
2. **Fixed Choices:** Replay uses mock data, not original playthrough choices
3. **No Rewind:** Can't go back to previous scene (must restart)
4. **Single Language:** No localization support yet

### Performance

- **Load Time:** Instant (no asset loading required)
- **Memory:** Minimal (reuses existing cinematic classes)
- **Storage:** <1KB in localStorage
- **Compatibility:** Works on all modern browsers with localStorage support

---

## Integration Summary

This feature enhances replayability by allowing players to:
- Revisit narrative highlights without full playthrough
- Explore different choices in cinematics
- Compare success vs failure timelines
- Appreciate the branching narrative structure

The system is designed to be:
- **Non-intrusive:** Only visible when content is unlocked
- **Intuitive:** Clear visual design and labeling
- **Performant:** Leverages existing systems
- **Extensible:** Easy to add more timelines in future

Total addition: ~650 lines of code across 3 files.
