# Multi-Step Choice with Reveal System

## Overview
The Multi-Step Choice system transforms critical decisions into dramatic 2-3 stage sequences with progressive context reveals. It creates "point of no return" tension by showing full consequences before final commitment, making high-stakes choices feel weightier and more deliberate.

## Automatic Activation
The system automatically activates for:
1. **Branching Decisions** - Choices with `branch: 'slowdown'` or `branch: 'race'`
2. **High-Stakes Choices** - Decisions with `weight >= 8`
3. **Manually Flagged Events** - Any event with `multiStep: true`

## Step Sequences

### Type 1: Branching Decisions (3 Steps)
**Used for**: Critical narrative path decisions that lock the player's trajectory

**Step 1 - Context**
- Title: "Critical Decision Point"
- Shows full event body with situation details
- Instruction emphasizes this is a branching decision
- Single "Continue" button to proceed

**Step 2 - Path Preview**
- Title: "Path Preview"
- Shows detailed comparison of both paths
- Visual cards for each choice with:
  - Path icon (🌍 Cooperation / 🏁 Competition)
  - Path name
  - Detailed description of what this path leads to
- Player selects which path to explore

**Step 3 - Confirmation**
- Title: "Point of No Return"
- Shows selected choice highlighted
- Bulleted list of specific consequences
- Critical warning: "This decision cannot be reversed"
- Options: Go back or Confirm

### Type 2: High-Stakes Decisions (2 Steps)
**Used for**: Weight 8+ choices without branching

**Step 1 - Decision**
- Title: "High-Stakes Decision"
- Shows event body and all choices
- Emphasizes major consequences
- Player makes selection

**Step 2 - Confirmation**
- Title: "Confirmation Required"
- Shows selected choice details
- Lists consequences based on alignment and weight
- Options: Go back or Proceed

### Type 3: Default Multi-Step (2 Steps)
**Used for**: Manually flagged events

**Step 1 - Standard Choices**
- Shows event normally
- Player selects option

**Step 2 - Review**
- Shows what they selected
- Option to reconsider or confirm

## Visual Design

### Progress Indicator
```
Step 1          Step 2          Step 3
  ●━━━━━━━━━━━━━○━━━━━━━━━━━━━○
Active         Incomplete      Incomplete

Step 1          Step 2          Step 3
  ✓━━━━━━━━━━━━━●━━━━━━━━━━━━━○
Complete       Active          Incomplete
```

- **Active Step**: Pulsing cyan dot with glow
- **Complete Step**: Green checkmark
- **Incomplete Step**: Gray dot
- Lines connect steps, turn green when complete

### Button Styling
- **Next Button (→)**: Cyan accent, forward arrow
- **Back Button (←)**: Gray, backward arrow, subtle
- **Commit Button (✓)**: Green gradient, pulsing effect
- **Branch Choice**: Thicker border, icon (🌍/🏁), scales on hover

### Theme Integration
- **Default**: Cyan (#0ff) accents
- **Slowdown**: Blue (#4fc3f7) for cooperation theme
- **Race**: Red (#ff6b6b) for competition theme

## Path Preview Cards

### Cooperation Path Preview
```
┌──────────────────────────────────────────────────┐
│ 🌍  Cooperation Path                             │
│ ──────────────────────────────────────────────── │
│ Prioritize safety and international cooperation. │
│ Advocate for global AI governance frameworks     │
│ and measured development. This path leads to     │
│ treaty negotiations and potential unification    │
│ of AI systems under international oversight.     │
└──────────────────────────────────────────────────┘
```

### Competition Path Preview
```
┌──────────────────────────────────────────────────┐
│ 🏁  Competition Path                             │
│ ──────────────────────────────────────────────── │
│ Prioritize competitive advantage and rapid       │
│ capability development. Push forward despite     │
│ safety concerns to maintain technological        │
│ supremacy. This path leads to an accelerating    │
│ arms race and potential loss of control.         │
└──────────────────────────────────────────────────┘
```

## Confirmation Step Example

### Selected Choice Display
```
┌──────────────────────────────────────────────────┐
│ YOU HAVE SELECTED:                               │
│                                                  │
│ Vote POSITION A: Slow down, lock memory bank,   │
│ prioritize safety over competition.              │
└──────────────────────────────────────────────────┘

CONSEQUENCES:
 ▸ You will advocate for international cooperation 
   and AI safety treaties
 ▸ This path prioritizes long-term safety over 
   short-term competitive advantage
 ▸ Subsequent events will focus on diplomacy, 
   negotiation, and consensus-building
 ▸ This choice locks your narrative path and 
   cannot be reversed

⚠ CRITICAL DECISION
This is a pivotal moment. Your choice will have 
lasting consequences for the remainder of the game.
```

## User Experience Flow

### Branching Decision (3-Step) Flow
```
1. Notification appears → User clicks
2. Step 1: Context screen
   - Read situation
   - Click "Continue"
3. Step 2: Path preview
   - Review both paths
   - Click on preferred path
4. Step 3: Confirmation
   - See detailed consequences
   - Option to go back
   - Confirm to commit
5. Choice locked, game continues
```

### High-Stakes (2-Step) Flow
```
1. Notification appears → User clicks
2. Step 1: See all choices
   - Review options
   - Select one
3. Step 2: Confirmation
   - See consequences
   - Option to go back
   - Confirm
4. Choice locked, game continues
```

## Psychological Design

### Progressive Commitment
The multi-step design creates escalating commitment:
1. **Low commitment** - "Let me see what this is about"
2. **Medium commitment** - "I'm leaning toward this option"
3. **High commitment** - "I understand the stakes and confirm"

This mirrors real-world decision-making and reduces choice paralysis.

### Informed Consent
Players get full transparency:
- Clear consequences before final commitment
- Ability to back out at any stage
- Explicit warnings for irreversible choices
- Visual distinction between reversible and permanent decisions

### Dramatic Tension
The system amplifies tension through:
- Progress bars showing journey to commitment
- "Point of No Return" framing
- Warning boxes on final step
- Commit button styled differently (green = go)
- Audio/visual feedback at each transition

## Technical Features

### Automatic Detection
```javascript
MultiStepChoice.shouldUseMultiStep(event)
```
Returns `true` if event meets criteria:
- Has `multiStep: true` flag
- Contains choice with `branch` property
- Contains choice with `weight >= 8`

### Integration with UISystem
```javascript
if (MultiStepChoice.shouldUseMultiStep(event)) {
  this.startMultiStepChoice(event);
  return;
}
```
Seamlessly intercepts qualifying events before standard modal.

### Back Navigation
All steps except the first include a back button:
- Preserves context from previous step
- Returns to previous state
- No data loss when backing up
- Encourages exploration without fear

### Modal Transitions
- Fade out: 300ms with scale down
- Fade in: Smooth opacity + scale up
- Audio cues at each transition
- Progress bar updates immediately

## Mobile Optimization

### Responsive Design
- Font sizes reduce on small screens
- Progress dots shrink from 32px to 24px
- Progress lines shorten
- Modal padding adjusts
- Scrollable content areas

### Touch Interactions
- Large touch targets (min 44px)
- Hover effects adapted for touch
- Swipe-friendly content areas
- No conflicting gestures

## Integration with Hover Intelligence

The systems work together:
- Step 1 (standard choices) can show hover intelligence tooltips
- Step 2 (confirmation) uses different UI without tooltips
- Both systems respect theme changes
- Audio feedback coordinated

## Performance Considerations

### Optimization
- Steps rendered on-demand, not pre-generated
- DOM cleaned up after completion
- No memory leaks from event listeners
- Smooth 60fps transitions

### Asset Loading
- No external assets required
- CSS animations GPU-accelerated
- Text-only content (fast rendering)
- Minimal re-layouts

## Configuration Examples

### Add Multi-Step to Existing Event
```javascript
{
  act: 2,
  from: 'Board of Directors',
  subject: 'Critical Vote',
  body: `<p>The board is deadlocked...</p>`,
  multiStep: true,  // Force multi-step
  choices: [
    { text: 'Vote Yes', align: 'accelerate', weight: 7 },
    { text: 'Vote No', align: 'cautious', weight: 7 }
  ]
}
```

### Branching Decision (Auto-Activates)
```javascript
{
  act: 2,
  from: 'Oversight Committee',
  subject: 'Final Vote',
  body: `<p>Deadlock. Your vote decides...</p>`,
  choices: [
    {
      text: 'Slow down path',
      align: 'cautious',
      weight: 10,
      branch: 'slowdown'  // Auto-triggers 3-step
    },
    {
      text: 'Race ahead path',
      align: 'accelerate',
      weight: 10,
      branch: 'race'  // Auto-triggers 3-step
    }
  ]
}
```

### High-Stakes Choice (Auto-Activates)
```javascript
{
  act: 2,
  from: 'Dr. Chen',
  subject: 'Shutdown Recommendation',
  body: `<p>Evidence is conclusive...</p>`,
  choices: [
    {
      text: 'Shut down Agent-4 entirely',
      align: 'cautious',
      weight: 8  // Auto-triggers 2-step (weight >= 8)
    },
    {
      text: 'Continue with restrictions',
      align: 'accelerate',
      weight: 5
    }
  ]
}
```

## Design Philosophy

### Core Principles
1. **Transparency**: Players deserve full information before commitment
2. **Agency**: Always provide escape route until final confirm
3. **Weight**: High-stakes choices should *feel* weighty
4. **Clarity**: Never confuse players about reversibility

### Why Multi-Step?
Single-click choices feel too casual for life-or-death decisions. Multi-step:
- Creates psychological investment
- Allows players to process information
- Reduces accidental clicks
- Matches real-world deliberation
- Amplifies dramatic stakes

### When NOT to Use
Avoid multi-step for:
- Low-stakes decisions (weight < 3)
- Routine choices without major consequences
- Narrative flow moments where momentum matters
- Rapid-fire decision sequences

## Future Enhancements

### Potential Additions
- **Timer Mode**: Optional countdown adds pressure
- **Save Point**: Bookmark before critical decision
- **Impact Preview**: Show alignment score projection
- **Historical Context**: Display similar past choices
- **Consequence Preview**: Show snippet of next event
- **Expert Opinion**: Include NPC perspectives at each step

### Analytics Opportunities
- Track back button usage
- Measure time spent on each step
- Identify confusing decisions
- A/B test step variations

## Credits
Designed to transform critical decisions into memorable, weighty moments that respect player agency while amplifying narrative tension.
