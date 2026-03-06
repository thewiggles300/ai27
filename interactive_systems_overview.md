# Interactive Systems Overview - AI 2027

## Two Complementary Systems

AI 2027 now features two powerful interactive systems that work together to create a rich decision-making experience:

### 1. Hover Intelligence System
**Purpose**: Preview consequences before selecting any choice  
**Activation**: Automatic on all choice buttons  
**Method**: Hover (desktop) or long-press (mobile)

### 2. Multi-Step Choice System
**Purpose**: Break critical decisions into progressive stages  
**Activation**: Automatic for branching/high-stakes choices  
**Method**: Sequential steps with confirm/back navigation

## How They Work Together

### Standard Low-Stakes Choice
```
┌─────────────────────────────────────┐
│ Email Modal                         │
├─────────────────────────────────────┤
│                                     │
│ [Choice A] ← Hover: See tooltip    │
│ [Choice B] ← Hover: See tooltip    │
│                                     │
└─────────────────────────────────────┘

Flow:
1. Email appears
2. Hover over choices to preview
3. Click to select
4. Done
```

### Critical High-Stakes Choice
```
┌─────────────────────────────────────┐
│ Email Modal                         │
├─────────────────────────────────────┤
│ (Auto-detects: weight >= 8)        │
└─────────────────────────────────────┘
         ↓ Triggers Multi-Step
┌─────────────────────────────────────┐
│ Step 1: Context                     │
│ ● ─ ○ ─ ○                           │
├─────────────────────────────────────┤
│ [Choice A] ← Hover: See tooltip    │
│ [Choice B] ← Hover: See tooltip    │
└─────────────────────────────────────┘
         ↓ Select one
┌─────────────────────────────────────┐
│ Step 2: Confirmation                │
│ ✓ ─ ● ─ ○                           │
├─────────────────────────────────────┤
│ You selected: Choice A              │
│                                     │
│ Consequences:                       │
│  ▸ Impact 1                         │
│  ▸ Impact 2                         │
│                                     │
│ [← Go Back] [Confirm →]            │
└─────────────────────────────────────┘

Flow:
1. Email appears
2. System detects high stakes
3. Multi-step activates
4. Step 1: Hover to preview choices
5. Select preferred option
6. Step 2: See full consequences
7. Confirm or reconsider
8. Done
```

### Branching Critical Choice
```
┌─────────────────────────────────────┐
│ Email Modal                         │
├─────────────────────────────────────┤
│ (Auto-detects: branch property)    │
└─────────────────────────────────────┘
         ↓ Triggers 3-Step
┌─────────────────────────────────────┐
│ Step 1: Context                     │
│ ● ─ ○ ─ ○                           │
├─────────────────────────────────────┤
│ Read situation carefully            │
│ [Continue →]                        │
└─────────────────────────────────────┘
         ↓
┌─────────────────────────────────────┐
│ Step 2: Path Preview                │
│ ✓ ─ ● ─ ○                           │
├─────────────────────────────────────┤
│ ╔════════════════════════════════╗  │
│ ║ 🌍 Cooperation Path            ║  │
│ ║ Description of slowdown path   ║  │
│ ╚════════════════════════════════╝  │
│                                     │
│ ╔════════════════════════════════╗  │
│ ║ 🏁 Competition Path            ║  │
│ ║ Description of race path       ║  │
│ ╚════════════════════════════════╝  │
└─────────────────────────────────────┘
         ↓ Select path
┌─────────────────────────────────────┐
│ Step 3: Point of No Return          │
│ ✓ ─ ✓ ─ ●                           │
├─────────────────────────────────────┤
│ You selected: Cooperation Path      │
│                                     │
│ Consequences:                       │
│  ▸ Locks narrative path             │
│  ▸ Cannot be reversed               │
│  ▸ Leads to treaty negotiations     │
│                                     │
│ ⚠ CRITICAL DECISION                │
│                                     │
│ [← Go Back] [✓ Confirm →]          │
└─────────────────────────────────────┘

Flow:
1. Email appears
2. System detects branching
3. 3-step sequence activates
4. Step 1: Read full context
5. Step 2: Compare both paths
6. Select preferred path
7. Step 3: See ALL consequences
8. Final confirmation
9. Path locked, no going back
```

## System Interaction Matrix

| Choice Type | Weight | Branch | Hover Intel | Multi-Step | Steps |
|-------------|--------|--------|-------------|------------|-------|
| Standard    | 1-7    | No     | ✓           | ✗          | N/A   |
| High-Stakes | 8+     | No     | ✓           | ✓          | 2     |
| Branching   | Any    | Yes    | ✓           | ✓          | 3     |
| Manual Flag | Any    | No     | ✓           | ✓          | 2     |

## Feature Comparison

### Hover Intelligence
- **Scope**: Individual choice preview
- **Activation**: User-initiated (hover/long-press)
- **Info Shown**: Consequences, context, warnings, badges
- **Navigation**: None (informational only)
- **Use Case**: Quick preview before selection
- **Always Available**: Yes, on every choice

### Multi-Step Choice
- **Scope**: Full decision sequence
- **Activation**: Automatic (high-stakes/branching)
- **Info Shown**: Progressive reveal with full details
- **Navigation**: Forward/backward through steps
- **Use Case**: Major life-changing decisions
- **Always Available**: No, only critical choices

## Player Journey Example

### Decision: Final Vote (Branching)

**Phase 1: Discovery (Email Notification)**
```
[Email Notification appears]
"URGENT: Final Vote on Agent-4 Continuation"

Player: *clicks notification*
```

**Phase 2: Automatic Detection**
```
System detects:
- Choice has branch property
- Triggers 3-step sequence
```

**Phase 3: Context (Step 1)**
```
┌─────────────────────────────────────┐
│ Critical Decision Point             │
│ ● ─ ○ ─ ○                           │
├─────────────────────────────────────┤
│ Committee is deadlocked 5-5         │
│ Your vote decides everything        │
│                                     │
│ [Continue to preview →]             │
└─────────────────────────────────────┘

Player: *reads, clicks Continue*
```

**Phase 4: Path Comparison (Step 2)**
```
┌─────────────────────────────────────┐
│ Path Preview                        │
│ ✓ ─ ● ─ ○                           │
├─────────────────────────────────────┤
│ ╔════════════════════════════════╗  │
│ ║ 🌍 POSITION A: Slow Down       ║  │
│ ║ Lock memory, prioritize safety ║  │
│ ║ Leads to cooperation path      ║  │
│ ╚════════════════════════════════╝  │
│ *hovers: sees hover intel tooltip*  │
│                                     │
│ ╔════════════════════════════════╗  │
│ ║ 🏁 POSITION B: Race Ahead      ║  │
│ ║ Quick fixes, maintain lead     ║  │
│ ║ Leads to competition path      ║  │
│ ╚════════════════════════════════╝  │
│ *hovers: sees hover intel tooltip*  │
└─────────────────────────────────────┘

Player: *hovers over both paths*
Player: *compares hover intelligence previews*
Player: *clicks POSITION A*
```

**Phase 5: Confirmation (Step 3)**
```
┌─────────────────────────────────────┐
│ Point of No Return                  │
│ ✓ ─ ✓ ─ ●                           │
├─────────────────────────────────────┤
│ YOU HAVE SELECTED:                  │
│ Vote POSITION A: Slow down...       │
│                                     │
│ CONSEQUENCES:                       │
│  ▸ Advocate for cooperation         │
│  ▸ Prioritize safety over speed     │
│  ▸ Path leads to treaty talks       │
│  ▸ THIS LOCKS YOUR PATH             │
│                                     │
│ ⚠ CRITICAL DECISION                │
│ Cannot be reversed after confirm    │
│                                     │
│ [← Go Back] [✓ Confirm →]          │
└─────────────────────────────────────┘

Player: *reads all consequences*
Player: *considers clicking back*
Player: *decides to commit*
Player: *clicks Confirm*
```

**Phase 6: Execution**
```
System:
1. Stores choice index
2. Locks branch to 'slowdown'
3. Closes multi-step modal
4. Returns to game
5. Loads next event in slowdown branch
```

**Total interaction time**: 30-90 seconds  
**User confidence**: High (full transparency)  
**Emotional impact**: Maximum (progressive commitment)

## Mobile vs Desktop Experience

### Desktop
```
Hover Intelligence:
  Hover → Instant tooltip
  Move away → Tooltip fades

Multi-Step:
  Click → Step appears
  Click buttons → Navigate
  Smooth mouse interactions
```

### Mobile
```
Hover Intelligence:
  Long press (500ms) → Tooltip appears
  Tap again → Tooltip hides
  🔍 icon pulses to indicate feature

Multi-Step:
  Tap → Step appears
  Larger touch targets
  Scroll within steps if needed
  Same navigation flow
```

## Design Philosophy

### Progressive Disclosure
```
Low Stakes:
  Information → Preview (hover) → Decision

High Stakes:
  Information → Preview (hover) → Context (step 1) 
  → Options (step 2) → Consequences (step 2) → Decision

Critical Branching:
  Information → Context (step 1) → Path comparison (step 2)
  → Preview (hover within) → Consequences (step 3) 
  → Final confirm → Decision
```

### Informed Consent Hierarchy
```
Level 1: Hover tooltip (quick preview)
Level 2: Multi-step context (full situation)
Level 3: Path preview (comparison)
Level 4: Confirmation page (all consequences)
Level 5: Warning box (irreversibility notice)
```

### Psychological Safety
```
Every high-stakes choice:
  1. Can be previewed (hover)
  2. Can be reconsidered (back button)
  3. Shows consequences (confirmation)
  4. Warns about permanence (critical box)
  5. Requires explicit commit (green button)
```

## Usage Statistics (Design Goals)

### Hover Intelligence
- Expected usage: 60-80% of players
- Time to understand: <5 seconds
- Decisions influenced: 40-50%
- Reduces choice paralysis: 25-30%

### Multi-Step Choice
- Expected usage: 100% (automatic)
- Time per sequence: 30-90 seconds
- Back button usage: 15-25%
- Confidence increase: 40-50%

## Accessibility

### Both Systems Support
- ✅ Keyboard navigation
- ✅ Screen readers
- ✅ High contrast mode
- ✅ No hover-required features (mobile)
- ✅ Clear focus indicators
- ✅ ARIA labels
- ✅ Logical tab order

## Technical Integration

### Activation Priority
```javascript
showEventModal(event) {
  // 1. Check special events (persuasion, alignment, etc.)
  if (event.specialEvent) { ... }
  
  // 2. Check multi-step (branching, high-stakes)
  if (MultiStepChoice.shouldUseMultiStep(event)) {
    startMultiStepChoice(event);
    return;
  }
  
  // 3. Standard modal with hover intelligence
  createStandardModal(event);
  intelligence.attachToChoices(modal, event);
}
```

### No Conflicts
- Hover intelligence: Works in Step 1 of multi-step
- Audio: Coordinated timing (no overlaps)
- Themes: Both systems adapt simultaneously
- Memory: Each system cleans up independently

## Player Feedback Loops

### Immediate Feedback
```
Hover → Tooltip (200ms delay)
Click → Button highlight
Select → Visual confirmation
Progress → Bar updates
Back → Previous state restored
Commit → Transition effect
```

### Delayed Feedback
```
Choice → Screen shake (weight-based)
Branch → Theme change (path-specific)
Critical → HUD damage effects
Extreme → Low-health vignette
```

## Summary

These two systems work in perfect harmony:
- **Hover Intelligence** provides quick previews for ALL choices
- **Multi-Step Choice** provides deep deliberation for CRITICAL choices
- Together they create a decision-making experience that feels:
  - **Transparent**: Full information available
  - **Empowering**: Control over the process
  - **Weighty**: High stakes feel significant
  - **Safe**: Always room to reconsider
  - **Dramatic**: "Point of no return" tension

Players can make informed decisions without feeling paralyzed by uncertainty. The systems respect player agency while amplifying narrative stakes.
