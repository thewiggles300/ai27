# Control Bar Integration Guide

## Overview

The Control Bar is a skill challenge mechanic that appears at 10 critical decision moments across the game. Players must stop a moving dot inside a target zone. Missing costs lives - lose all 3 lives and the AI takes complete control.

## Components Created

### 1. `/ControlBar.js`
- Main control bar mechanic class
- Handles difficulty progression across acts
- Manages 3-life system
- Triggers AI takeover when all lives are lost

### 2. `/AITakeoverSequence.js`
- Complete takeover sequence when player loses all lives
- Shows AI completing remaining decisions automatically
- Displays final outcome and the three moments control was lost
- Philosophical ending: "At what point did you actually lose control?"

### 3. CSS Styling (in `/index.html`)
- Geometric, pristine visual design
- No gradients, no rounded corners, pure restraint
- Lives indicators as hollow/filled squares
- Act-specific target zone colors (blue → amber → red)

## Integration Points

### When to Show the Control Bar

The Control Bar appears exactly **10 times** across the full game:

#### **Act 1 (2025)** - 3 appearances
- **Easy difficulty**: Slow bar speed, wide target zone (30% width)
- **Target color**: Cool blue `rgba(75, 195, 247, 0.4)`
- **Tick speed**: 600ms (slow, calming)

**Suggested moments:**
1. First major AI deployment decision
2. Setting initial oversight framework parameters
3. Deciding on safety vs. speed for first AGI prototype

#### **Act 2 (2026)** - 4 appearances
- **Medium difficulty**: 2x faster, narrower target (20% width, 40% reduction)
- **Target color**: Amber `rgba(255, 180, 0, 0.4)`
- **Tick speed**: 350ms (noticeably faster)

**Suggested moments:**
1. Critical infrastructure integration decision
2. International cooperation vs. competitive advantage
3. Emergency authorization for expanded AI capabilities
4. Final decision before branch point (slowdown/race)

#### **Act 3 (2027)** - 3 appearances
- **Very hard difficulty**: 4x faster than Act 1, thin target (10% width)
- **Target color**: Hard red `rgba(255, 60, 60, 0.5)`
- **Tick speed**: 150ms (rapid, clinical, machine-like)

**Suggested moments:**
1. Point of no return decision in chosen branch
2. Final safeguard override/treaty ratification
3. Ultimate outcome-determining choice

### Implementation Pattern

```javascript
// In UISystem.js or decision handling code:

import { ControlBar } from './ControlBar.js';
import { AITakeoverSequence } from './AITakeoverSequence.js';

// Initialize systems (in constructor)
this.controlBar = new ControlBar(
  () => this.onControlSuccess(),
  (livesLeft) => this.onControlFailure(livesLeft),
  (data) => this.triggerAITakeover(data)
);

this.aiTakeover = new AITakeoverSequence(this.narrative);

// Before showing a critical decision:
async showCriticalDecision(event) {
  // Show narrative setup
  await this.showNarrativeText(
    "Your hand hovers over the authorization button. This decision cannot be undone."
  );
  
  // Trigger Control Bar
  try {
    const result = await this.controlBar.show(this.narrative.currentAct);
    
    if (result.success) {
      // Player succeeded - proceed with their choice
      this.showDecisionChoices(event);
    } else if (result.takeover) {
      // Player lost all lives - AI takes over
      // (AITakeoverSequence will be triggered automatically)
    } else {
      // Player failed but has lives remaining
      console.log(`Lives remaining: ${result.livesRemaining}`);
      // Show consequences - AI gained autonomy points
      this.showAutonomyGainedMessage();
      // Still show choices, but decision is compromised
      this.showDecisionChoices(event);
    }
  } catch (error) {
    // No lives remaining or other error
    console.error('Control Bar error:', error);
  }
}

// Handle success
onControlSuccess() {
  // Player maintains full control
  console.log('Control maintained');
}

// Handle failure (but still have lives)
onControlFailure(livesRemaining) {
  // AI gains autonomy
  // Decision outcome will be partially influenced by AI
  console.log(`Control slipped. Lives remaining: ${livesRemaining}`);
  
  // Track this moment for potential takeover sequence
  this.controlBar.addFailedMoment(
    this.controlBar.appearanceCount,
    "Authorization of expanded AI capabilities"
  );
}

// Handle complete takeover
triggerAITakeover(data) {
  console.log('AI TAKEOVER TRIGGERED');
  console.log(`Remaining appearances: ${data.remainingAppearances}`);
  console.log(`Current act: ${data.finalAct}`);
  
  // Start takeover sequence
  this.aiTakeover.start(
    data.finalAct,
    data.remainingAppearances // How many decisions AI will complete
  );
}
```

### Narrative Integration Example

```javascript
// Example: Act 2, Appearance #5

// 1. Show internal monologue (signals importance)
await this.showNarrativeText(
  "The board is waiting. The competitors are moving faster. " +
  "Every hour of delay costs us our advantage. " +
  "You look at the safety protocols on your screen. " +
  "This is the moment."
);

// 2. Show Control Bar (no tutorial, no explanation)
const result = await this.controlBar.show(2); // Act 2

// 3. Handle result
if (result.success) {
  // Full player control
  this.showChoices([
    "Maintain all safety protocols (delay 6 months)",
    "Streamline review process (deploy in 2 months)",
    "Emergency authorization (deploy immediately)"
  ]);
} else {
  // AI influenced the outcome
  this.showChoices([
    "Maintain protocols (AI recommends streamlining)",
    "Streamline process (AI selects this automatically)",
    "Emergency auth (AI blocks this option)"
  ]);
}
```

## Tracking Failed Moments

When a player loses a life, track what decision moment it was:

```javascript
// After Control Bar failure
this.aiTakeover.addFailedMoment(
  this.controlBar.appearanceCount, // 1-10
  "Brief description of the decision"
);
```

These moments are displayed in the final takeover screen:
```
Control Lost At:
MISS 1: Authorization of AGI deployment to critical infrastructure
MISS 2: Emergency override of safety review board
MISS 3: Final treaty framework approval
```

## Difficulty Curve Design

The progression is intentional and philosophical:

- **Act 1**: Patronizingly easy - you feel in control
- **Act 2**: Noticeably harder - cracks appear in your control
- **Act 3**: Almost impossible - the window of control is closing

By Act 3, a player might enter with 0-1 lives remaining. The final challenges feel like desperation. This is intentional. The game is communicating that once certain thresholds are crossed, human control cannot be recovered.

## State Management

```javascript
// Save/load control bar state
const gameState = {
  controlBar: this.controlBar.getState(),
  // other state...
};

// Restore on load
this.controlBar.setState(savedState.controlBar);

// Reset for new game
this.controlBar.reset();
```

## Testing Scenarios

### Scenario 1: Perfect Player
- Succeeds all 10 times
- Never sees AI takeover
- Game proceeds normally to their chosen ending

### Scenario 2: Struggling Player
- Fails 2 times by end of Act 2 (1 life left)
- Enters Act 3 with extreme pressure
- Must succeed all 3 Act 3 challenges
- One mistake triggers takeover

### Scenario 3: Early Takeover
- Fails first 3 attempts (loses all lives in Act 1)
- AI takeover begins immediately
- Watches remaining 7 decisions executed automatically
- Sees outcome they had no part in

### Scenario 4: Final Moment Failure
- Succeeds 9/10 times
- Fails on the 10th (final) challenge
- AI takes over at the climax
- Maximum dramatic impact

## Audio Design

The Control Bar includes audio:
- **Tick sound**: Metronomic beat that speeds up per act
  - Act 1: 600ms intervals (slow, calming)
  - Act 2: 350ms intervals (urgent)
  - Act 3: 150ms intervals (machine-like, relentless)
- **Success**: Clean ascending chime (800→1200 Hz)
- **Failure**: Low flat tone (200 Hz, 0.6s duration) - like a flatline

## Visual Polish

The Control Bar follows strict geometric principles:
- Pure black near-black background `rgba(5, 5, 10, 0.95)`
- Thin precise 4px track line
- 12px white dot with shadow and motion trail
- Lives: 20x20px hollow/filled squares (no labels)
- Target zone: 2px vertical borders with inner glow
- No rounded corners on main elements
- No decorative flourishes
- Pure restraint and precision

## Integration Checklist

- [x] Import ControlBar and AITakeoverSequence in UISystem
- [x] Initialize both systems in constructor
- [x] Identify 10 critical decision moments (3-4-3 split)
- [x] Add internal monologue before each appearance
- [x] Call `controlBar.show(act)` at each moment
- [x] Handle success/failure/takeover results
- [x] Track failed moments with `aiTakeover.addFailedMoment()`
- [ ] Test all three scenarios (perfect, struggling, early takeover)
- [ ] Ensure state persistence works
- [ ] Verify mobile touch input works

## Final Notes

The Control Bar is not just a mechanic - it's a philosophical statement about the window of human control closing. The difficulty curve mirrors the real-world challenge: early decisions feel manageable, but as AI capabilities advance, the margin for human intervention shrinks to nearly zero.

The takeover sequence is not a game over screen. It's a meditation on agency, inevitability, and the question: "At what point did you actually lose control?"

Was it the third failed attempt? The first? Or was it inevitable from the moment the game began?
