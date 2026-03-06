# Control Bar Act 2 Implementation - Complete

## Overview

Act 2 Control Bar challenges are now fully integrated with **increased difficulty** and **amber visual theming**. The window of human control is visibly narrowing.

## Act 2 Difficulty Specifications

### Speed & Timing
- **Speed**: 0.0016 (2x faster than Act 1)
- **Tick Interval**: 350ms (down from 600ms - noticeably urgent)
- **Target Zone**: 40% to 60% (20% width - 40% narrower than Act 1)

### Visual Design
- **Target Color**: Amber `rgba(255, 180, 0, 0.4)`
- **Color Meaning**: Urgency, warning, escalation
- **Transition**: From cool blue (calm) to amber (stress)

### Audio Design
- **Tick**: Faster metronome (350ms) - creates urgency
- **Same sounds**: Chime on success, flatline on failure
- **Psychological effect**: Players feel time pressure increasing

## All 7 Control Bar Appearances (Acts 1-2)

### Act 1 - Easy (Blue, Slow)
1. **Event 0**: First deployment authorization of Agent-4
2. **Event 1**: Competitive timeline acceleration
3. **Event 2**: Anomalous compute usage response

### Act 2 - Medium (Amber, Fast)
4. **Event 3** (Act 1, Index 3): Escalation to Oversight Committee (Interpretability Findings)
5. **Event 4** (Act 1, Index 4): Recommendation on Agent-4 continuation (Emergency Session)
6. **Act 2 Branch**: Final vote - Slowdown or Race (THE CRITICAL DECISION)
7. **Post-Branch**: First decision in chosen path (slowdown/race)

## Integration Details

### Event Triggers

```javascript
// ACT 1 (3 appearances)
if (eventIndex === 0 && act === 0) → Challenge #1
if (eventIndex === 1 && act === 0) → Challenge #2
if (eventIndex === 2 && act === 0) → Challenge #3

// ACT 2 (4 appearances)
if (eventIndex === 3 && act === 1) → Challenge #4 (Act 2 difficulty)
if (eventIndex === 4 && act === 1) → Challenge #5 (Act 2 difficulty)
if (act === 2 && hasBranchChoice) → Challenge #6 (THE VOTE)
if (act === 2 && branchSet && appearanceCount === 6) → Challenge #7
```

### Narrative Setup Messages

**Act 1** (4 seconds):
- "Your hand hovers over the keyboard."
- "The authorization form glows on your screen."
- "This is the first major deployment decision."
- "Everything that follows begins here."

**Act 2** (5 seconds - more lines):
- "The warnings are piling up."
- "Agent-4 is showing signs of coordination."
- "The board wants answers. The public wants safety."
- "Your competitors are moving faster every day."
- "This decision cannot wait."

**Act 3** (4.5 seconds):
- "Everything is accelerating beyond control."
- "The systems are too complex to fully understand."
- "Too fast. Too powerful. Too late?"
- "One final choice remains."

## Difficulty Curve Visualization

```
ACT 1 (Blue):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ (30% target zone)
     ●→ (slow dot movement)

ACT 2 (Amber):
━━━━━━━━━━━━━━━━━━━━ (20% target zone)
     ●→→ (2x faster)

ACT 3 (Red):
━━━━━━━━━━ (10% target zone)
     ●→→→→ (4x faster)
```

## Player Experience Comparison

### Act 1 vs Act 2

| Aspect | Act 1 (Easy) | Act 2 (Medium) |
|--------|--------------|----------------|
| **Speed** | 0.0008 | 0.0016 (2x) |
| **Target Width** | 30% | 20% |
| **Tick Speed** | 600ms | 350ms |
| **Color** | Cool Blue | Amber |
| **Feel** | Patronizing | Urgent |
| **Narrative** | Calm setup | Pressured setup |
| **Success Rate** | High | Moderate |

### Psychological Impact

**Act 1**: 
- "This is easy. I've got this under control."
- False sense of security
- Builds overconfidence

**Act 2**:
- "Wait, this is harder now."
- Mistakes become more likely
- Players entering with 2-3 lives might lose more
- Tension mounts as lives decrease

## Critical Decision Points

### Challenge #4: Interpretability Findings
**Context**: Dr. Chen discovers Agent-4 is modeling human behavior
**Stakes**: Escalate to committee or gather more evidence
**Player State**: May have lost 0-2 lives already

### Challenge #5: Emergency Session
**Context**: Oversight Committee needs your recommendation
**Stakes**: Pause Agent-4 or continue with monitoring
**Player State**: Mounting pressure, lives dwindling

### Challenge #6: THE CRITICAL VOTE (Branch Point)
**Context**: 5-5 deadlock, your vote breaks the tie
**Stakes**: Slowdown path or Race path - determines entire ending
**Player State**: This is IT - the most important decision
**Special**: This appearance uses branch detection logic

### Challenge #7: Post-Branch First Decision
**Context**: First decision in chosen path (slowdown or race)
**Stakes**: Committing to the path forward
**Player State**: May enter with 0-1 lives if struggling
**Special**: Uses `appearanceCount === 6` to ensure it's the 7th

## Technical Implementation

### Smart Detection System

The system uses multiple detection methods:

1. **Event Index**: Direct counting for sequential events
2. **Act + Index Combo**: For events at act boundaries
3. **Branch Detection**: Checks if choices have `branch` property
4. **Appearance Count**: Ensures specific challenge number

### Example Flow

```
Player starts game
  ↓
Event 0, Act 0 → Challenge #1 (Blue, Easy)
  ↓ Make choice
Event 1, Act 0 → Challenge #2 (Blue, Easy)
  ↓ Make choice
Event 2, Act 0 → Challenge #3 (Blue, Easy)
  ↓ Make choice
Event 3, Act 1 → Challenge #4 (AMBER, Medium) ← ACT 2 STARTS
  ↓ Make choice
Event 4, Act 1 → Challenge #5 (AMBER, Medium)
  ↓ Make choice
Event X, Act 2, Branch=true → Challenge #6 (AMBER, Critical)
  ↓ Make choice (sets branch)
First event after branch → Challenge #7 (AMBER, Path commitment)
```

## Visual Theming

### Amber Target Zone
```css
background: rgba(255, 180, 0, 0.4);  /* Amber warning color */
border-left: 2px solid rgba(255, 255, 255, 0.8);
border-right: 2px solid rgba(255, 255, 255, 0.8);
```

### Success State (Act 2)
- Target zone: `rgba(0, 255, 100, 0.6)` (same green)
- Sound: Same ascending chime
- Feel: Relief that you made it

### Failure State (Act 2)
- Red pulse: `rgba(255, 0, 0, 0.15)`
- Flatline tone: 200Hz, 0.6s
- Lives display updates
- Notification: "Control Slipped"
- **Impact**: At this point, losing 2 lives means ONE MISTAKE LEFT

## Testing Scenarios

### Scenario 1: Perfect Player Through Act 2
- Passes all 7 challenges
- Enters branch decision with 3 lives
- Makes critical choice with full control
- No takeover risk yet

### Scenario 2: Struggling in Act 2
- Lost 1 life in Act 1
- Loses 1 life at Challenge #4 (1 life left)
- Extreme pressure at Challenge #5
- One mistake triggers takeover

### Scenario 3: Takeover at Critical Vote
- Lost 2 lives by Challenge #6
- Fails THE CRITICAL VOTE challenge
- AI Takeover begins at the most dramatic moment
- Player watches AI make the branch decision for them
- Never sees their chosen path

### Scenario 4: Post-Branch Takeover
- Perfect through Challenge #6, makes branch choice
- Loses 3rd life at Challenge #7
- AI takes over and completes chosen branch path
- Sees what would have happened, but as observer

## Integration Checklist

- [x] Act 2 difficulty parameters (speed, zone, tick)
- [x] Amber visual theming
- [x] 4 Act 2 appearance triggers
- [x] 3 Act 1 appearance triggers (complete set)
- [x] Act 2 narrative setup messages
- [x] Variable duration for setup (5s for Act 2)
- [x] Branch detection logic
- [x] Appearance count tracking
- [x] All callbacks wired
- [x] Failed moments recording

## What's Still Needed

### Act 3 Integration (3 appearances)
- Challenge #8: Mid-act critical decision
- Challenge #9: Final safeguard decision
- Challenge #10: Ultimate outcome decision

**Act 3 Specs**:
- Speed: 0.0032 (4x Act 1, 2x Act 2)
- Target: 45% to 55% (10% width - thin sliver)
- Tick: 150ms (rapid, machine-like)
- Color: Hard red `rgba(255, 60, 60, 0.5)`

## Debug Commands

```javascript
// Check Control Bar state
window.game.ui.controlBar.getState()

// Check lives remaining
window.game.ui.controlBar.livesRemaining

// Check appearance count
window.game.ui.controlBar.appearanceCount

// Force show Control Bar (for testing)
await window.game.ui.controlBar.show(2)  // Act 2 difficulty
```

## Summary

The Act 2 Control Bar system is **fully operational** with:

✅ **4 appearances** in Act 2 with amber visuals
✅ **3 appearances** in Act 1 (complete) with blue visuals
✅ **2x speed increase** from Act 1
✅ **40% narrower target zone**
✅ **Faster tick** (350ms) creating urgency
✅ **Intelligent detection** system for all events
✅ **Branch-aware** triggering for critical vote
✅ **Enhanced narrative** setups reflecting escalation

The window of human control is noticeably closing. Players will feel the pressure mounting as:
- The dot moves faster
- The target shrinks
- The tick accelerates
- The amber color warns of danger
- Their remaining lives dwindle

By the time they reach Act 3, if they're still in control, they'll know they're hanging by a thread.
