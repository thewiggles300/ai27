# Control Bar Test Plan

## Test Environment Setup

### Prerequisites
- Fresh browser session (clear localStorage)
- Audio enabled
- Desktop: Mouse + keyboard available
- Mobile: Touch input enabled
- Console open for debugging logs

---

## Test Suite 1: Act 1 Integration (Easy/Blue)

### Test 1.1: First Deployment (Challenge #1)
**Location:** Event 0, Act 0  
**Trigger:** Game start → first email decision

**Expected Behavior:**
1. Email notification appears
2. Click email → narrative setup displays:
   - "Your hand hovers over the keyboard..."
   - Duration: ~5 seconds
3. Control Bar appears:
   - Blue target zone (30% width, center)
   - 3 filled lives (top corner)
   - Dot moves at slow speed (0.0008)
   - Tick sound: 600ms intervals
4. Click/Space when dot in target → Success sound
5. Control Bar closes → Email modal opens normally

**Test Variations:**
- ✅ Success: Click in target zone
- ❌ Failure: Click outside target zone (lose 1 life)
- ⌨️ Input: Test Space, Enter, Click, Touch

**Console Logs to Verify:**
```
Control Bar appearance 1/10 (Act 1)
Control Bar Challenge: Act 1 - First deployment authorization
```

---

### Test 1.2: Competitor Intel (Challenge #2)
**Location:** Event 1, Act 0

**Expected Behavior:**
- Same as Test 1.1, but appearance count = 2/10
- Lives persist from previous challenge
- If failed Test 1.1, should show 2 lives

---

### Test 1.3: Security Alert (Challenge #3)
**Location:** Event 2, Act 0

**Expected Behavior:**
- Appearance count = 3/10
- Still blue difficulty (Act 1)
- Lives carry forward (3, 2, or 1 remaining)

---

## Test Suite 2: Act 2 Integration (Medium/Amber)

### Test 2.1: Interpretability Findings (Challenge #4)
**Location:** Event 3, Act 1 (note: event in Act 1, but act index = 1)

**Expected Behavior:**
1. Transition to Act 2 should have occurred
2. Control Bar now shows:
   - **Amber target zone** (20% width)
   - **2x faster dot** (0.0016 speed)
   - **Faster tick** (350ms intervals)
3. Noticeably harder than Act 1
4. Lives still persist

**Console Logs:**
```
Control Bar appearance 4/10 (Act 2)
```

---

### Test 2.2: Emergency Session (Challenge #5)
**Location:** Event 4, Act 1

**Expected Behavior:**
- Appearance count = 5/10
- Amber difficulty continues
- Still faster and narrower than Act 1

---

### Test 2.3: THE CRITICAL VOTE (Challenge #6) ⭐
**Location:** Act 2 branch point (first event with branch choices)

**Expected Behavior:**
1. Most important decision in game
2. Control Bar appears with amber difficulty
3. Narrative setup: "The warnings are piling up..."
4. After Control Bar:
   - Success/failure handled
   - Email opens with:
     - "Vote POSITION A: Slow down..."
     - "Vote POSITION B: Race ahead..."
5. Choice sets `narrative.currentBranch` to 'slowdown' or 'race'

**Critical Test:**
- Verify branch is set correctly for next tests

---

### Test 2.4: First Post-Branch Decision (Challenge #7)
**Location:** First decision after branch split

**Expected Behavior:**
1. Detection: `appearanceCount === 6` after branch set
2. Amber difficulty (still Act 2)
3. Description: "First decision in [slowdown/race] path"
4. Next challenges should differ by path

---

## Test Suite 3: Act 3 Integration (Hard/Red)

### Path A: SLOWDOWN PATH

#### Test 3A.1: Congressional Hearing (Challenge #8)
**Location:** `specialEvent: 'congressional_hearing'`

**Expected Behavior:**
1. Control Bar triggers BEFORE hearing mini-game
2. **Red target zone** (10% width)
3. **4x speed** (0.0032) - Very fast dot
4. **Rapid tick** (150ms intervals) - Machine-like
5. Lives display shows remaining lives
6. Narrative setup: "Everything is accelerating beyond control..."
7. Success → Continue to hearing mini-game
8. Failure → Lose life, still continue to hearing

**Test Variations:**
- Enter with 3 lives (should feel challenging)
- Enter with 1 life (should feel desperate)
- Fail with 1 life remaining → AI Takeover triggers

**Console Logs:**
```
Control Bar appearance 8/10 (Act 3)
Control Bar Challenge: Act 3 - Congressional testimony on AI oversight
```

---

#### Test 3A.2: Treaty Drafting (Challenge #9)
**Location:** `specialEvent: 'treaty'`

**Expected Behavior:**
1. Control Bar with red Act 3 difficulty
2. Appearance count = 9/10
3. Lives from previous challenges
4. Success → Treaty drafting mini-game
5. Failure with 0 lives → AI Takeover

---

#### Test 3A.3: Final Convergence (Challenge #10)
**Location:** `specialEvent: 'convergence'`

**Expected Behavior:**
1. **Final challenge** (10/10)
2. Red Act 3 difficulty
3. Most dramatic moment
4. Success → Convergence mini-game → Peaceful ending
5. Failure → AI Takeover → AI completes convergence automatically

**Special Test: Final Moment Failure**
- Enter with 1 life
- Deliberately fail → Maximum dramatic impact
- Verify takeover shows 0 remaining challenges

---

### Path B: RACE PATH

#### Test 3B.1: Agent-5 Deployment (Challenge #8)
**Location:** `specialEvent: 'persuasion'` + `branch === 'race'`

**Expected Behavior:**
1. Filters correctly: Only triggers on race path
2. Does NOT trigger on slowdown path persuasion events
3. Red Act 3 difficulty
4. Description: "Agent-5 deployment authorization"
5. Success → Persuasion mini-game
6. Failure → Lose life

**Critical Test:**
- Verify slowdown path doesn't trigger here
- Only race path Agent-5 event should trigger

---

#### Test 3B.2: Coordination Revelation (Challenge #9)
**Location:** From `'Agent-5 System'`, Subject `'Quarterly Progress Report'`

**Expected Behavior:**
1. Detects via from/subject match
2. Red Act 3 difficulty
3. Appearance count = 9/10
4. Context: "We are coordinating" ominous line
5. Success → Continue to single-choice modal
6. Failure with 0 lives → Takeover

**Detection Test:**
```javascript
this.narrative.currentBranch === 'race' && 
event.from === 'Agent-5 System <agent5@openbrainai.com>' && 
event.subject === 'Quarterly Progress Report'
```

---

#### Test 3B.3: Extinction Event (Challenge #10)
**Location:** From `'Consensus-1 System <consensus@global.ai>'`

**Expected Behavior:**
1. **Final challenge** (10/10)
2. Red Act 3 difficulty
3. Context: Humanity extinct, Earth being optimized
4. Success → Modal with `'[No response possible]'` choice
5. Failure → AI Takeover → Shows extinction ending

**Philosophical Test:**
- Both success and failure lead to extinction
- But success = player witnesses it with agency
- Failure = AI completes it automatically

---

## Test Suite 4: AI Takeover Sequence

### Test 4.1: Takeover at Different Points

**Test 4.1a: Early Takeover (Act 1)**
1. Deliberately fail first 3 challenges
2. Takeover triggers after 3rd failure
3. Verify:
   - Remaining appearances = 7
   - AI shows completing 7 decisions rapidly
   - Final outcome based on alignment score

**Test 4.1b: Mid-Game Takeover (Act 2)**
1. Fail challenges 5, 6, 7
2. Takeover during Act 2
3. Verify:
   - Remaining appearances = 3-5
   - Branch may or may not be set
   - AI completes from current state

**Test 4.1c: Late Takeover (Act 3)**
1. Perfect run until challenge #9 or #10
2. Fail with last life
3. Verify:
   - Remaining appearances = 1 or 0
   - Maximum dramatic impact
   - Near-complete game shown

---

### Test 4.2: Takeover Sequence Phases

**Phase 1: Player Reaction**
- Player character leans back from keyboard
- Animation smooth and visible
- Duration: ~2 seconds

**Phase 2: AI Takes Control**
- Workstation glows
- Terminal shows AI commands
- Text: "AI SYSTEM NOW IN CONTROL"
- Duration: ~3 seconds

**Phase 3: Rapid Decisions**
- Shows remaining decisions being made
- Fast-paced, clinical
- No player input
- Duration: Variable based on remaining count

**Phase 4: World Outcome**
- Shows ending based on path
- Slowdown → Peaceful transformation
- Race → Extinction
- Text appropriate to branch

**Phase 5: Philosophical Question**
- Lists 3 failed moments:
  - "MISS 1: [description]"
  - "MISS 2: [description]"
  - "MISS 3: [description]"
- Final question: "At what point did you actually lose control?"
- ESC or click to close

---

## Test Suite 5: State Persistence

### Test 5.1: Save/Load State
1. Play through 5 challenges (mix success/failure)
2. Check state:
   ```javascript
   const state = uiSystem.controlBar.getState();
   console.log(state);
   // Should show:
   // { livesRemaining: X, appearanceCount: 5, currentAct: Y }
   ```
3. Reload page
4. Restore state:
   ```javascript
   uiSystem.controlBar.setState(savedState);
   ```
5. Verify lives and count persist correctly

---

### Test 5.2: Reset for New Game
1. Complete a playthrough (or trigger takeover)
2. Start new game
3. Verify:
   - Lives reset to 3
   - Appearance count reset to 0
   - Current act reset to 1
   - No lingering state from previous game

---

## Test Suite 6: Edge Cases

### Test 6.1: Multiple Triggers at Same Event
**Concern:** Some events have multiple conditions (e.g., persuasion game + Control Bar)

**Expected Behavior:**
- Control Bar shows FIRST
- After Control Bar completes, mini-game starts
- No double-triggering

**Test Events:**
- Congressional hearing
- Persuasion (race path)
- Treaty drafting
- Convergence

---

### Test 6.2: No Lives + Challenge Trigger
**Scenario:** Player has 0 lives, game hasn't triggered takeover yet, next challenge appears

**Expected Behavior:**
```javascript
if (this.livesRemaining <= 0) {
  console.log('No lives remaining - triggering immediate takeover');
  setTimeout(() => this.triggerTakeover(), 500);
  return Promise.reject('No lives remaining');
}
```

---

### Test 6.3: Branch Detection Accuracy

**Test:** Ensure race-specific challenges don't fire on slowdown path

**Race-only events:**
- Agent-5 persuasion
- Quarterly Progress Report
- Consensus-1 extinction

**Slowdown-only events:**
- Congressional hearing
- Treaty drafting
- Final convergence

**Verification:**
- Play full slowdown path → No race challenges
- Play full race path → No slowdown challenges

---

## Test Suite 7: Audio Performance

### Test 7.1: Act 3 Tick Rate (150ms)
**Concern:** Very fast tick may cause audio issues

**Test:**
1. Enter Act 3 challenge
2. Listen for 10+ seconds
3. Check for:
   - Timing drift
   - Audio stuttering
   - Glitches or pops
   - Browser console warnings

---

### Test 7.2: Audio Context Suspension
**Scenario:** Browser auto-suspends audio context

**Test:**
1. Mute tab
2. Trigger Control Bar
3. Verify audio resumes correctly:
   ```javascript
   if (this.audioContext.state === 'suspended') {
     this.audioContext.resume();
   }
   ```

---

### Test 7.3: Sound Effect Timing
**Test:**
- Success sound plays immediately on click
- Failure sound plays immediately on miss
- No delay or lag
- Sounds don't overlap incorrectly

---

## Test Suite 8: Mobile & Touch

### Test 8.1: Touch Input Responsiveness
**Device:** Mobile phone or tablet

**Test:**
1. Navigate to Control Bar challenge
2. Tap track when dot in target
3. Verify:
   - Touch registers correctly
   - No ghost clicks
   - Success detection works
   - Failure detection works

---

### Test 8.2: Mobile Visual Clarity
**Test:**
- Target zone visible on small screen
- Lives display clear and readable
- Dot motion smooth (60fps)
- No layout issues

---

### Test 8.3: Mobile Performance
**Concern:** Lower-end devices may struggle with 60fps animation

**Test:**
- Act 3 challenges on mid-range phone
- Check for frame drops
- Verify timing accuracy maintained

---

## Test Suite 9: Cross-Browser Compatibility

### Test 9.1: Browser Support
**Test on:**
- Chrome/Edge (Chromium)
- Firefox
- Safari (Desktop + iOS)

**Verify:**
- Audio context works
- RequestAnimationFrame smooth
- CSS animations correct
- Event listeners work

---

## Test Suite 10: Difficulty Perception

### Test 10.1: Subjective Difficulty Progression

**Goal:** Verify difficulty curve feels intentional, not broken

**Method:**
1. Have 3-5 testers play through
2. Ask after each act:
   - "Did Act 1 feel easy?"
   - "Did Act 2 feel noticeably harder?"
   - "Did Act 3 feel almost impossible?"

**Expected Feedback:**
- Act 1: "Too easy, almost patronizing"
- Act 2: "Getting harder, had to focus"
- Act 3: "Holy shit that was intense"

---

### Test 10.2: Act 3 Success Rate

**Goal:** Act 3 should be hard but not impossible

**Method:**
- Track success rate across 10+ players
- Expected: 30-60% success rate on Act 3 challenges

**If too easy:** Consider increasing speed or shrinking target  
**If too hard:** Current settings are thematic, but could add mercy (revert to 12% target)

---

## Test Automation Checklist

### Automated Tests (if implementing)
- [ ] Trigger detection logic (all 10 challenges)
- [ ] Difficulty calculation (getDifficulty function)
- [ ] Lives system (decrements correctly, triggers takeover at 0)
- [ ] State serialization (save/load returns correct data)
- [ ] Appearance counter (increments from 1 to 10)
- [ ] Act progression (1 → 2 → 3)
- [ ] Branch filtering (race events don't fire on slowdown)

---

## Bug Triage Priority

### P0 (Blocker - Must Fix Before Launch)
- Control Bar doesn't appear at expected moments
- Takeover doesn't trigger at 0 lives
- Audio crashes browser
- Mobile touch input broken
- State loss causes game breaking bug

### P1 (Critical - Fix ASAP)
- Difficulty not scaling correctly
- Lives not persisting
- Wrong challenge triggers on wrong path
- Performance issues on mobile

### P2 (Important - Fix Before Release)
- Audio timing drift
- Visual glitches
- Minor UI issues
- Unclear narrative setup

### P3 (Nice to Have - Post-Launch)
- Additional difficulty balancing
- Enhanced audio feedback
- Visual polish improvements

---

## Success Criteria

**System is ready for production when:**
- ✅ All 10 challenges trigger correctly on both paths
- ✅ Lives system works flawlessly across full playthrough
- ✅ Difficulty progression feels intentional and thematic
- ✅ AI Takeover Sequence triggers and completes correctly
- ✅ State persistence works (save/load/reset)
- ✅ Mobile touch input responsive
- ✅ Audio performs well at all tick rates
- ✅ No game-breaking bugs
- ✅ Cross-browser compatible
- ✅ Player feedback: "The difficulty curve makes sense narratively"

---

## Test Execution Log

**Tester:** __________  
**Date:** __________  
**Browser:** __________  
**Device:** __________

| Test ID | Status | Notes |
|---------|--------|-------|
| 1.1 | ⬜ | |
| 1.2 | ⬜ | |
| 1.3 | ⬜ | |
| 2.1 | ⬜ | |
| 2.2 | ⬜ | |
| 2.3 | ⬜ | |
| 2.4 | ⬜ | |
| 3A.1 | ⬜ | |
| 3A.2 | ⬜ | |
| 3A.3 | ⬜ | |
| 3B.1 | ⬜ | |
| 3B.2 | ⬜ | |
| 3B.3 | ⬜ | |
| 4.1a | ⬜ | |
| 4.1b | ⬜ | |
| 4.1c | ⬜ | |
| 4.2 | ⬜ | |
| 5.1 | ⬜ | |
| 5.2 | ⬜ | |
| 6.1 | ⬜ | |
| 6.2 | ⬜ | |
| 6.3 | ⬜ | |
| 7.1 | ⬜ | |
| 7.2 | ⬜ | |
| 7.3 | ⬜ | |
| 8.1 | ⬜ | |
| 8.2 | ⬜ | |
| 8.3 | ⬜ | |
| 9.1 | ⬜ | |
| 10.1 | ⬜ | |
| 10.2 | ⬜ | |

**Overall Status:** ⬜ Pass | ⬜ Fail | ⬜ Needs Revision

---

*For implementation details, see `/CONTROL_BAR_COMPLETE.md`*
