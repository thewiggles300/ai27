# Hover Intelligence System - Visual Guide

## What Players Will See

### Desktop Experience

```
┌─────────────────────────────────────────────────────────────┐
│ ╔═════════════════════════════════════════════════════════╗ │
│ ║  🔍 DECISION ANALYSIS                                   ║ │
│ ║ ─────────────────────────────────────────────────────── ║ │
│ ║                                                         ║ │
│ ║  PROBABLE CONSEQUENCES                                  ║ │
│ ║  Strong commitment to safety protocols. May slow        ║ │
│ ║  progress but reduces existential risk. Your            ║ │
│ ║  colleagues will see you as risk-averse.                ║ │
│ ║                                                         ║ │
│ ║  STRATEGIC CONTEXT                                      ║ │
│ ║  You have consistently prioritized safety. This         ║ │
│ ║  reinforces your established pattern. Early decisions   ║ │
│ ║  establish your reputation.                             ║ │
│ ║                                                         ║ │
│ ║  🛡️ Safety First   📊 Major Impact                     ║ │
│ ║                                                         ║ │
│ ║  ⚠ HIGH RISK: This choice significantly increases      ║ │
│ ║  alignment score. May trigger dramatic consequences.    ║ │
│ ╚═════════════════════════════════════════════════════════╝ │
│                        ▼                                     │
│ ┌───────────────────────────────────────────────────────┐   │
│ │  Flag this for the safety review. Better to be        │   │
│ │  cautious.                                             │   │ ← HOVER HERE
│ └───────────────────────────────────────────────────────┘   │
│                                                              │
│ ┌───────────────────────────────────────────────────────┐   │
│ │  Document it, but keep training on schedule. This     │   │
│ │  is likely just emergence.                            │   │
│ └───────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Mobile Experience (Before Long Press)

```
┌─────────────────────────────────────────┐
│                                    🔍   │ ← Pulsing indicator
│  Flag this for the safety review.      │
│  Better to be cautious.                 │
│                                         │
└─────────────────────────────────────────┘
```

### Mobile Experience (After Long Press)

```
┌─────────────────────────────────────────┐
│ ╔═════════════════════════════════════╗ │
│ ║  🔍 DECISION ANALYSIS               ║ │
│ ║ ─────────────────────────────────── ║ │
│ ║  PROBABLE CONSEQUENCES              ║ │
│ ║  Strong commitment to safety...     ║ │
│ ║  🛡️ Safety First  📊 Major Impact  ║ │
│ ╚═════════════════════════════════════╝ │
│            ▼                             │
│                                    ✓    │ ← Changed to checkmark
│  Flag this for the safety review.      │
│  Better to be cautious.                 │
│                                         │
└─────────────────────────────────────────┘
    Long press = Show Intelligence
    Tap again or tap outside = Hide
    Short tap = Select choice
```

## Badge Color Guide

### Alignment Badges
- **🛡️ Safety First** - Blue/Cyan (`#4fc3f7`)
  - Indicates cautious, safety-focused choice
  - Decreases acceleration score

- **⚡ Accelerate** - Red (`#ff6b6b`)
  - Indicates aggressive, speed-focused choice
  - Increases acceleration score

### Impact Badges
- **📊 Minor Impact** - White/Gray (weight: 1)
  - Small effect on alignment score
  - Low-risk decision

- **📊 Moderate Impact** - Yellow (`#ffd54f`, weight: 2)
  - Medium effect on alignment score
  - Balanced risk/reward

- **📊 Major Impact** - Orange (`#ff9800`, weight: 3)
  - Large effect on alignment score
  - High-stakes decision

### Branch Badges (Critical Choices Only)
- **🔀 Cooperation Path** - Purple (pulsing)
  - Locks you into slowdown/treaty path
  - Cannot be reversed

- **🔀 Competition Path** - Purple (pulsing)
  - Locks you into acceleration/race path
  - Cannot be reversed

## Theme Variations

### Default Theme (Cyan)
```
Border: Cyan (#0ff)
Headers: Cyan (#0ff)
Labels: Light Cyan (rgba(0, 255, 255, 0.6))
```

### Slowdown Theme (Blue)
```
Border: Blue (#4fc3f7)
Headers: Blue (#4fc3f7)
Labels: Light Blue (rgba(75, 195, 247, 0.6))
```

### Race Theme (Red)
```
Border: Red (#ff6b6b)
Headers: Red (#ff6b6b)
Labels: Light Red (rgba(255, 107, 107, 0.6))
```

## Warning Box Styles

```
┌─────────────────────────────────────────┐
│ │ ⚠ CRITICAL DECISION: This choice      │
│ │ will lock you into a specific         │
│ │ narrative path and cannot be          │
│ │ reversed.                              │
└─────────────────────────────────────────┘
 Orange border (#ff9800)
 Light orange background
```

## Animation Flow

### Desktop Hover
```
1. Mouse enters choice button
   → Play subtle scan sound (0.1 volume)
   
2. Tooltip animation starts
   → Opacity: 0 → 1 (300ms ease)
   → Transform: translateY(8px) → translateY(0)
   
3. Tooltip fully visible
   → User can read consequences
   
4. Mouse leaves choice button
   → Tooltip fades out (300ms ease)
   → Transform: translateY(0) → translateY(8px)
```

### Mobile Long Press
```
1. Touch starts on choice button
   → Start 500ms timer
   → 🔍 icon pulses
   
2. 500ms elapses (user still pressing)
   → Toggle .show-intelligence class
   → Play subtle sound (0.15 volume)
   → Change icon to ✓
   
3. Tooltip appears
   → Opacity: 0 → 1 (300ms ease)
   
4. User taps again or taps outside
   → Remove .show-intelligence class
   → Icon changes back to 🔍
   → Tooltip fades out
```

## Contextual Examples

### Example 1: First Cautious Choice
```
CONSEQUENCE: Mild safety-first approach. Documents 
concerns without major delays. Keeps you aligned 
with safety culture.

CONTEXT: This would be your first major safety-focused 
decision. A significant shift from your previous choices.

BADGES: 🛡️ Safety First | 📊 Minor Impact
```

### Example 2: Consistent Acceleration Pattern
```
CONSEQUENCE: Aggressive acceleration. Prioritizes 
speed and competitive advantage over safety review. 
May enable breakthrough but increases risks dramatically.

CONTEXT: You have consistently pushed for acceleration. 
This continues your aggressive stance. Final act. 
Your choices here directly shape the ending.

BADGES: ⚡ Accelerate | 📊 Major Impact

WARNING: ⚠ HIGH RISK: This choice significantly 
increases alignment score. May trigger dramatic 
consequences or system instability.
```

### Example 3: Critical Branching Decision
```
CONSEQUENCE: This choice prioritizes safety and 
international cooperation. You will advocate for 
slowing down AI development and establishing global 
governance frameworks.

CONTEXT: Mid-game choices determine which critical 
path becomes available to you.

BADGES: 🛡️ Safety First | 📊 Major Impact | 
🔀 Cooperation Path

WARNING: ⚠ CRITICAL DECISION: This choice will 
lock you into a specific narrative path and 
cannot be reversed.
```

## Tooltip Positioning

```
Desktop:
    Tooltip appears ABOVE button
    with 12px spacing
    ▼ Arrow points down to button

Mobile:
    Tooltip appears ABOVE button
    Scrollable if content exceeds 40vh
    Touch-friendly padding
```

## Accessibility Features

- **Keyboard Navigation**: Tooltips appear on focus
- **Screen Readers**: ARIA labels describe consequences
- **High Contrast**: Borders and text meet WCAG standards
- **No Motion**: Respects prefers-reduced-motion
- **Touch Targets**: Buttons maintain 48x48px minimum

## Performance Notes

- Tooltips render once per modal (not per hover)
- CSS transitions are GPU-accelerated
- Event listeners cleaned up on modal close
- No memory leaks or DOM bloat
