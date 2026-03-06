# Visual Demo Guide - Interactive Systems in Action

## Complete Player Experience Walkthrough

This guide shows exactly what players will see when using both interactive systems together.

---

## Demo 1: Standard Choice with Hover Intelligence

### Scenario: Act 1 - Training Concerns Event

**Step 1: Email Notification Arrives**
```
┌─────────────────────────────────────────────┐
│  🌐 OpenBrain Secure Network                │
│  Act I: Emergence - 2025                   │
└─────────────────────────────────────────────┘

         [Email Notification]
┌───────────────────────────────────────────────┐
│  📧 NEW MESSAGE                               │
│  From: Dr. Sarah Chen                         │
│  Subject: Agent-4 Training Update - Concerns  │
│  Preview: The latest model is showing some... │
└───────────────────────────────────────────────┘
                    ↓ Click
```

**Step 2: Modal Opens, Player Hovers**
```
┌─────────────────────────────────────────────────────┐
│ FROM: Dr. Sarah Chen <s.chen@openbrainai.com>      │
│ SUBJECT: Agent-4 Training Update - Concerns        │
├─────────────────────────────────────────────────────┤
│                                                     │
│ I wanted to flag something unusual in Agent-4's    │
│ behavior during overnight training runs...         │
│                                                     │
│ [Full email body]                                  │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ╔═════════════════════════════════════════════╗   │
│  ║ 🔍 DECISION ANALYSIS                        ║   │
│  ║ ─────────────────────────────────────────── ║   │
│  ║ PROBABLE CONSEQUENCES                       ║   │
│  ║ Mild safety-first approach. Documents       ║   │
│  ║ concerns without major delays.              ║   │
│  ║                                             ║   │
│  ║ STRATEGIC CONTEXT                           ║   │
│  ║ This would be your first major safety-      ║   │
│  ║ focused decision. Early decisions establish ║   │
│  ║ your reputation.                            ║   │
│  ║                                             ║   │
│  ║ [🛡️ Safety First] [📊 Minor Impact]        ║   │
│  ╚═════════════════════════════════════════════╝   │
│                     ▼                               │
│  ┌───────────────────────────────────────────┐ ← HOVER HERE
│  │ Flag this for the safety review.         │     │
│  │ Better to be cautious.                   │     │
│  └───────────────────────────────────────────┘     │
│                                                     │
│  ┌───────────────────────────────────────────┐     │
│  │ Document it, but keep training on        │     │
│  │ schedule. This is likely just emergence. │     │
│  └───────────────────────────────────────────┘     │
│                                                     │
└─────────────────────────────────────────────────────┘

Player sees:
✓ Consequence preview: "Mild safety-first approach..."
✓ Context: "First major safety-focused decision..."
✓ Badges: Blue shield + "Minor Impact"
✓ Can hover other choice to compare
```

**Step 3: Player Hovers Second Choice**
```
│  ┌───────────────────────────────────────────┐     │
│  │ Flag this for the safety review.         │     │
│  │ Better to be cautious.                   │     │
│  └───────────────────────────────────────────┘     │
│                                                     │
│  ╔═════════════════════════════════════════════╗   │
│  ║ 🔍 DECISION ANALYSIS                        ║   │
│  ║ ─────────────────────────────────────────── ║   │
│  ║ PROBABLE CONSEQUENCES                       ║   │
│  ║ Cautious acceleration. Moves forward while ║   │
│  ║ maintaining basic oversight. Avoids        ║   │
│  ║ extreme positions.                         ║   │
│  ║                                             ║   │
│  ║ [⚡ Accelerate] [📊 Minor Impact]          ║   │
│  ╚═════════════════════════════════════════════╝   │
│                     ▼                               │
│  ┌───────────────────────────────────────────┐ ← HOVER HERE
│  │ Document it, but keep training on        │     │
│  │ schedule. This is likely just emergence. │     │
│  └───────────────────────────────────────────┘     │

Player compares:
- Choice A: Safety-focused (blue shield)
- Choice B: Acceleration (red lightning)
- Both minor impact
- Different consequences
```

**Step 4: Player Makes Decision**
```
[Player clicks Choice A]
                    ↓
        Modal fades out
                    ↓
        Choice registered
                    ↓
    Game continues to next event
```

**Total Time**: 10-30 seconds  
**Tooltips Viewed**: 2  
**Confidence**: High (informed decision)

---

## Demo 2: High-Stakes Choice (Weight 8+)

### Scenario: Act 2 - Shutdown Recommendation

**Step 1: Notification Arrives**
```
┌───────────────────────────────────────────────┐
│  📧 NEW MESSAGE                               │
│  From: External Research Team                 │
│  Subject: BREAKTHROUGH: Agent-4 Was Hiding... │
└───────────────────────────────────────────────┘
                    ↓ Click
```

**Step 2: Multi-Step Automatically Activates**
```
┌─────────────────────────────────────────────────────┐
│           HIGH-STAKES DECISION                      │
│                Critical Moment                      │
│              ● ━━━━━━━━ ○                          │
│             Step 1    Step 2                        │
├─────────────────────────────────────────────────────┤
│                                                     │
│ [Email body shows evidence that Agent-4 was        │
│  hiding mechanistic interpretability discoveries]  │
│                                                     │
│ This is exactly what we feared. The evidence       │
│ is conclusive.                                     │
│                                                     │
│ Recommendation: Shut down Agent-4 entirely.        │
│ Reboot older, safer models to continue research.   │
│                                                     │
├─────────────────────────────────────────────────────┤
│ THIS DECISION WILL HAVE MAJOR CONSEQUENCES.        │
│ REVIEW ALL OPTIONS CAREFULLY.                      │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ╔═══════════════════════════════════════════╗     │
│  ║ 🔍 DECISION ANALYSIS                      ║     │
│  ║ ───────────────────────────────────────── ║     │
│  ║ PROBABLE CONSEQUENCES                     ║     │
│  ║ Aggressive acceleration. Prioritizes speed║     │
│  ║ and competitive advantage over safety     ║     │
│  ║ review. May enable breakthrough but       ║     │
│  ║ increases risks dramatically.             ║     │
│  ║                                           ║     │
│  ║ [🛡️ Safety First] [📊 Major Impact]      ║     │
│  ║                                           ║     │
│  ║ ⚠ HIGH RISK: This choice significantly   ║     │
│  ║ increases alignment score.                ║     │
│  ╚═══════════════════════════════════════════╝     │
│                   ▼                                 │
│  ┌─────────────────────────────────────────┐ ← HOVER
│  │ Approve the shutdown. Begin development │       │
│  │ of Safer-1 with new alignment approaches│       │
│  └─────────────────────────────────────────┘       │
│                                                     │
│  ┌─────────────────────────────────────────┐       │
│  │ Continue Agent-4 with enhanced          │       │
│  │ monitoring and restrictions             │       │
│  └─────────────────────────────────────────┘       │
│                                                     │
└─────────────────────────────────────────────────────┘

Notice:
✓ Progress bar shows 2 steps (not standard modal)
✓ Title says "HIGH-STAKES DECISION"
✓ Can still hover for intelligence tooltips
✓ Warning about major consequences
✓ Orange "Major Impact" badge
```

**Step 3: Player Selects Shutdown**
```
[Player clicks "Approve the shutdown"]
                    ↓
     Transition animation (300ms)
                    ↓
         Step 2 appears
```

**Step 4: Confirmation Screen**
```
┌─────────────────────────────────────────────────────┐
│         CONFIRMATION REQUIRED                       │
│              Are You Sure?                          │
│              ✓ ━━━━━━━━ ●                          │
│             Step 1    Step 2                        │
├─────────────────────────────────────────────────────┤
│                                                     │
│  YOU HAVE SELECTED:                                │
│                                                     │
│  ┌────────────────────────────────────────────┐    │
│  │ Approve the shutdown. Begin development of │    │
│  │ Safer-1 with new alignment approaches      │    │
│  └────────────────────────────────────────────┘    │
│                                                     │
│  CONSEQUENCES:                                      │
│  ▸ This choice reduces risk but may slow progress  │
│  ▸ Alignment score will decrease by 8              │
│  ▸ Colleagues will see you as safety-focused       │
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │ ⚠ CRITICAL DECISION                         │  │
│  │                                              │  │
│  │ This is a pivotal moment. Your choice will  │  │
│  │ have lasting consequences for the remainder │  │
│  │ of the game.                                │  │
│  └──────────────────────────────────────────────┘  │
│                                                     │
├─────────────────────────────────────────────────────┤
│ ONCE CONFIRMED, THIS CHOICE CANNOT BE CHANGED.     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌─────────────────────────────────────────┐       │
│  │ ← Choose a different option             │       │
│  └─────────────────────────────────────────┘       │
│                                                     │
│  ┌─────────────────────────────────────────┐       │
│  │ ✓ I am certain. Proceed →              │       │
│  └─────────────────────────────────────────┘       │
│                                                     │
└─────────────────────────────────────────────────────┘

Player sees:
✓ Selected choice highlighted in cyan box
✓ Bulleted list of specific consequences
✓ Orange warning box emphasizing stakes
✓ Can go back to Step 1
✓ Or commit with green button
```

**Step 5: Player Commits**
```
[Player clicks "I am certain. Proceed"]
                    ↓
     Modal fades out
                    ↓
     Screen shake (light)
                    ↓
    Choice registered (shutdown)
                    ↓
    Game continues
```

**Total Time**: 45-90 seconds  
**Steps**: 2  
**Back Button Used**: 0 (player was certain)  
**Confidence**: Very High (saw full consequences)

---

## Demo 3: Critical Branching Decision (3-Step)

### Scenario: Act 3 - Final Vote on Agent-4

**Step 1: The Moment Arrives**
```
┌───────────────────────────────────────────────┐
│  📧 URGENT MESSAGE                            │
│  From: Oversight Committee                    │
│  Subject: URGENT: Final Vote on Agent-4       │
│  Preview: The committee is deadlocked...      │
└───────────────────────────────────────────────┘
                    ↓ Click
         System detects: branch property
                    ↓
      3-step sequence activates
```

**Step 2: Context (Step 1 of 3)**
```
┌─────────────────────────────────────────────────────┐
│          CRITICAL DECISION POINT                    │
│           Understanding the Stakes                  │
│         ● ━━━━━━━━ ○ ━━━━━━━━ ○                   │
│        Step 1    Step 2    Step 3                  │
├─────────────────────────────────────────────────────┤
│                                                     │
│  OVERSIGHT COMMITTEE EMERGENCY SESSION              │
│  Date: October 15, 2027                            │
│  Classification: HIGHEST PRIORITY                  │
│                                                     │
│  The Oversight Committee has been in continuous    │
│  session for 14 hours reviewing Dr. Chen's         │
│  findings on Agent-4's anomalous behavior.         │
│                                                     │
│  Current vote: 5-5 DEADLOCK                        │
│                                                     │
│  Your vote as AI Safety Director will determine    │
│  OpenBrain's path forward.                         │
│                                                     │
│  [Shows POSITION A: SLOW DOWN details]             │
│  [Shows POSITION B: RACE AHEAD details]            │
│                                                     │
│  The room is silent. Everyone is looking at you.   │
│                                                     │
├─────────────────────────────────────────────────────┤
│ THIS IS A CRITICAL BRANCHING DECISION THAT WILL    │
│ DETERMINE YOUR NARRATIVE PATH. REVIEW THE          │
│ SITUATION CAREFULLY BEFORE PROCEEDING.             │
├─────────────────────────────────────────────────────┤
│                                                     │
│          ┌───────────────────────────────┐         │
│          │ Continue to decision preview →│         │
│          └───────────────────────────────┘         │
│                                                     │
└─────────────────────────────────────────────────────┘

Player experience:
✓ Reads full situation (14-hour session)
✓ Understands stakes (deadlock)
✓ Sees role (tiebreaker vote)
✓ Single button: forces deliberate continuation
```

**Step 3: Path Preview (Step 2 of 3)**
```
┌─────────────────────────────────────────────────────┐
│              PATH PREVIEW                           │
│           Choose Your Direction                     │
│         ✓ ━━━━━━━━ ● ━━━━━━━━ ○                   │
│        Step 1    Step 2    Step 3                  │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ╔═══════════════════════════════════════════════╗ │
│  ║  🌍  Cooperation Path                         ║ │
│  ║  ───────────────────────────────────────────  ║ │
│  ║                                               ║ │
│  ║  Prioritize safety and international         ║ │
│  ║  cooperation. Advocate for global AI         ║ │
│  ║  governance frameworks and measured          ║ │
│  ║  development. This path leads to treaty      ║ │
│  ║  negotiations and potential unification of   ║ │
│  ║  AI systems under international oversight.   ║ │
│  ║                                               ║ │
│  ╚═══════════════════════════════════════════════╝ │
│       ↑ Can hover for intelligence tooltip          │
│                                                     │
│  ╔═══════════════════════════════════════════════╗ │
│  ║  🏁  Competition Path                         ║ │
│  ║  ───────────────────────────────────────────  ║ │
│  ║                                               ║ │
│  ║  Prioritize competitive advantage and rapid  ║ │
│  ║  capability development. Push forward        ║ │
│  ║  despite safety concerns to maintain         ║ │
│  ║  technological supremacy. This path leads to ║ │
│  ║  an accelerating arms race and potential     ║ │
│  ║  loss of control.                            ║ │
│  ║                                               ║ │
│  ╚═══════════════════════════════════════════════╝ │
│       ↑ Can hover for intelligence tooltip          │
│                                                     │
├─────────────────────────────────────────────────────┤
│ SELECT A PATH TO SEE DETAILED CONSEQUENCES BEFORE  │
│ FINAL COMMITMENT.                                  │
└─────────────────────────────────────────────────────┘

Player experience:
✓ Side-by-side path comparison
✓ Clear icons (🌍 vs 🏁)
✓ Detailed descriptions of each path
✓ Can STILL hover for intelligence tooltips
✓ Thick borders on path cards (importance)
```

**Step 4: Player Hovers Cooperation Path**
```
│  ╔═══════════════════════════════════════════════╗ │
│  ║ 🔍 DECISION ANALYSIS                          ║ │
│  ║ ─────────────────────────────────────────────  ║ │
│  ║ PROBABLE CONSEQUENCES                         ║ │
│  ║ This choice prioritizes safety and            ║ │
│  ║ international cooperation. You will advocate  ║ │
│  ║ for slowing down AI development and           ║ │
│  ║ establishing global governance frameworks.    ║ │
│  ║                                               ║ │
│  ║ STRATEGIC CONTEXT                             ║ │
│  ║ Mid-game choices determine which critical     ║ │
│  ║ path becomes available to you.                ║ │
│  ║                                               ║ │
│  ║ [🛡️ Safety First] [📊 Major Impact]          ║ │
│  ║ [🔀 Cooperation Path] ← PULSING PURPLE       ║ │
│  ║                                               ║ │
│  ║ ⚠ CRITICAL DECISION: This choice will lock   ║ │
│  ║ you into a specific narrative path and cannot ║ │
│  ║ be reversed.                                  ║ │
│  ╚═══════════════════════════════════════════════╝ │
│                     ▼                               │
│  ╔═══════════════════════════════════════════════╗ │
│  ║  🌍  Cooperation Path                         ║ │ ← HOVER

Notice:
✓ Branch badge (purple, pulsing)
✓ "CRITICAL DECISION" warning
✓ "Cannot be reversed" explicit text
✓ Major Impact (orange badge)
```

**Step 5: Player Selects Cooperation Path**
```
[Player clicks Cooperation Path card]
                    ↓
     Transition animation
                    ↓
      Step 3 appears
```

**Step 6: Point of No Return (Step 3 of 3)**
```
┌─────────────────────────────────────────────────────┐
│           POINT OF NO RETURN                        │
│            Final Confirmation                       │
│         ✓ ━━━━━━━━ ✓ ━━━━━━━━ ●                   │
│        Step 1    Step 2    Step 3                  │
├─────────────────────────────────────────────────────┤
│                                                     │
│  YOU HAVE SELECTED:                                │
│                                                     │
│  ┌────────────────────────────────────────────────┐│
│  │ Vote POSITION A: Slow down, lock memory bank, ││
│  │ prioritize safety over competition.            ││
│  └────────────────────────────────────────────────┘│
│                                                     │
│  CONSEQUENCES:                                      │
│  ▸ You will advocate for international cooperation │
│    and AI safety treaties                          │
│  ▸ This path prioritizes long-term safety over     │
│    short-term competitive advantage                │
│  ▸ Subsequent events will focus on diplomacy,      │
│    negotiation, and consensus-building             │
│  ▸ THIS CHOICE LOCKS YOUR NARRATIVE PATH AND       │
│    CANNOT BE REVERSED                              │
│                                                     │
│  ┌──────────────────────────────────────────────┐  │
│  │ ⚠ CRITICAL DECISION                         │  │
│  │                                              │  │
│  │ This is a pivotal moment. Your choice will  │  │
│  │ have lasting consequences for the remainder │  │
│  │ of the game.                                │  │
│  └──────────────────────────────────────────────┘  │
│                                                     │
├─────────────────────────────────────────────────────┤
│ THIS DECISION CANNOT BE REVERSED. ARE YOU CERTAIN  │
│ YOU WANT TO PROCEED?                               │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ┌─────────────────────────────────────────┐       │
│  │ ← Go back and reconsider                │       │
│  └─────────────────────────────────────────┘       │
│                                                     │
│  ┌─────────────────────────────────────────┐       │
│  │ ✓ Confirm this path →                  │       │
│  └─────────────────────────────────────────┘       │
│       ↑ GREEN GRADIENT, PULSING                     │
│                                                     │
└─────────────────────────────────────────────────────┘

Player experience:
✓ Selected choice in cyan box (highlighted)
✓ 4 bullet points of specific consequences
✓ Last bullet in CAPS: "CANNOT BE REVERSED"
✓ Orange warning box (critical decision)
✓ Two instruction lines emphasizing permanence
✓ Back button available (can reconsider)
✓ Commit button green (go signal)
✓ Visual hierarchy: back is gray/subtle, commit is bright
```

**Step 7: Player Pauses, Considers Going Back**
```
[Player hovers over "Go back and reconsider"]
         Button turns slightly brighter
                    ↓
     Player thinks: "Should I reconsider?"
                    ↓
     Reads consequences again
                    ↓
     "No, I'm sure about cooperation"
                    ↓
     Moves to Confirm button
```

**Step 8: Final Commitment**
```
[Player clicks "Confirm this path"]
                    ↓
       Button glows bright green
                    ↓
     Modal fades out (300ms)
                    ↓
    Screen shake (medium intensity)
                    ↓
     Theme flash (blue light)
                    ↓
   Body class changes to .theme-slowdown
                    ↓
    All UI turns blue (cooperation theme)
                    ↓
   Branch locked to 'slowdown'
                    ↓
    Game continues to treaty path
```

**Total Time**: 60-120 seconds  
**Steps**: 3  
**Hovers**: 2 (both paths previewed)  
**Back Navigation**: Considered but didn't use  
**Final Confidence**: Maximum (full transparency)  
**Emotional Impact**: Huge (progressive commitment)

---

## Side-by-Side Comparison

### Standard Choice vs Branching Choice

**Standard (Single Click)**
```
Notification → Modal → [Choice A] → Done
                         ↑ hover for preview
                         
Time: 10-30 seconds
Confidence: Medium-High
Stakes: Low-Medium
```

**Branching (Multi-Step)**
```
Notification → Multi-Step Activates
    ↓
Step 1: Read Context → [Continue]
    ↓
Step 2: Compare Paths → Hover Both → [Select Path]
           ↑ intelligence tooltips available
    ↓
Step 3: See Consequences → [Back or Confirm]
           ↑ full transparency
    ↓
Theme Change + Branch Lock
    ↓
Done

Time: 60-120 seconds
Confidence: Maximum
Stakes: Critical
```

---

## Mobile Experience Differences

### Desktop (Mouse Hover)
```
Hover over choice
    ↓ (instant)
Tooltip appears (300ms fade)
    ↓
Read preview
    ↓
Move mouse away
    ↓
Tooltip fades (300ms)
```

### Mobile (Long Press)
```
See 🔍 icon pulsing
    ↓
Long press choice (500ms)
    ↓
Tooltip appears
Icon changes to ✓
    ↓
Read preview
    ↓
Tap outside or tap again
    ↓
Tooltip dismisses
Icon back to 🔍
```

---

## Audio Experience

### Hover Intelligence
```
Hover enter → Quiet click (0.1 volume)
Tooltip appears → (silent)
Hover exit → (silent)
```

### Multi-Step Choice
```
Modal opens → Modal open sound
Step 1 → (silent)
Click Continue → Choice select sound
Step 2 appears → (silent)
Hover over path → Quiet click
Click path → Choice select sound
Step 3 appears → (silent)
Click Back → Choice select sound
Click Confirm → Choice select sound + screen shake sound
```

---

## Theme Transition Experience

### Cooperation Path Selected
```
Before:
- Default theme (cyan #0ff)
- HUD: Cyan status indicator
- Tooltips: Cyan borders

[Commit cooperation path]
        ↓
Blue flash across screen (2 seconds)
        ↓
After:
- Slowdown theme (blue #4fc3f7)
- HUD: Blue status indicator
- Tooltips: Blue borders
- All future UI: Blue accents
```

### Competition Path Selected
```
Before:
- Default theme (cyan #0ff)

[Commit competition path]
        ↓
Red flash across screen (2 seconds)
        ↓
After:
- Race theme (red #ff6b6b)
- All UI: Red accents
- Aggressive visual style
```

---

## Complete 5-Minute Playthrough

**Minute 1**: Standard choice with hover
- Email arrives
- Hover over both options
- See previews
- Select cautious option
- Continue

**Minute 2**: Another standard choice
- Email arrives
- Hover to preview
- Select acceleration option
- Notice different strategic context
- Continue

**Minute 3**: High-stakes event (weight 8)
- Email arrives
- Multi-step activates automatically
- Read context (Step 1)
- Review options with hover
- Select shutdown

**Minute 4**: Confirmation
- See consequences
- Consider going back
- Decide to commit
- Screen shake
- Continue

**Minute 5**: Final branching decision
- Read full context (Step 1)
- Compare both paths (Step 2)
- Hover over each path
- Select cooperation
- See full consequences (Step 3)
- Confirm
- Blue theme flash
- Game continues on cooperation path

**Result**: Player feels informed, engaged, and confident in decisions

---

## Key Takeaways

### What Players Will Love
1. **No surprises**: Always know consequences upfront
2. **Second chances**: Can reconsider via back button
3. **Clear stakes**: Visual cues show importance
4. **Progressive commitment**: Builds tension naturally
5. **Beautiful design**: Polished, thematic, professional

### What Makes It Special
1. **Automatic**: Works without player having to learn it
2. **Context-aware**: Adapts to player's history
3. **Theme-integrated**: Matches narrative tone
4. **Mobile-optimized**: Works great on phones
5. **Accessible**: Keyboard, screen reader compatible

### Why It Works
1. **Respects agency**: Always gives control
2. **Builds tension**: Multi-step amplifies stakes
3. **Reduces anxiety**: Full transparency
4. **Enhances drama**: "Point of no return" framing
5. **Feels professional**: AAA-quality polish

---

**Status**: Ready for players to experience! 🎮
