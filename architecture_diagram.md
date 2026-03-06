# Slowdown Path - Architecture Diagram

## System Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         GAME START                                   │
│                    (Player Name Entry)                              │
└────────────────────────────────┬────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      NARRATIVE SYSTEM                                │
│  - Tracks all player choices                                        │
│  - Calculates alignment score                                       │
│  - Determines path (Race vs Slowdown)                               │
└────────────────────────────────┬────────────────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
                    ▼                         ▼
        ┌───────────────────┐     ┌──────────────────┐
        │   RACE PATH       │     │  SLOWDOWN PATH   │
        │                   │     │                  │
        │ Binary Singularity│     │ Treaty + C1 Merge│
        └─────────┬─────────┘     └────────┬─────────┘
                  │                        │
                  ▼                        ▼
        ┌─────────────────┐     ┌──────────────────────────┐
        │  BSOD Screen    │     │  PEACEFUL TRANSFORMATION │
        │                 │     │      (Enhanced)          │
        └────────┬────────┘     └────────┬─────────────────┘
                 │                       │
                 ▼                       ▼
    ┌────────────────────┐   ┌──────────────────────────────┐
    │ System Failure     │   │ Peaceful Transformation      │
    │ Epilogue           │   │ Epilogue (NEW)               │
    │ (Race Path)        │   │ (Slowdown Path)              │
    └────────┬───────────┘   └────────┬─────────────────────┘
             │                        │
             └────────────┬───────────┘
                          │
                          ▼
              ┌───────────────────────┐
              │  NAVIGATION OPTIONS   │
              │  - Timeline Review    │
              │  - Memory Core        │
              │  - Restart Game       │
              │  - Main Menu          │
              └───────────────────────┘
```

---

## Component Architecture

### PeacefulTransformation.js (Enhanced)

```
PeacefulTransformation Class
│
├── Constructor
│   ├── Initialize player data
│   ├── Initialize sound effects
│   ├── Create typewriter timer array
│   └── Generate scenes based on treaty balance
│
├── init()
│   ├── Create overlay (dark background)
│   ├── createDynamicBackground()
│   │   ├── Canvas element
│   │   ├── 30 particles
│   │   └── animateBackground() loop
│   ├── Create container
│   └── createDirectorConsole()
│       ├── Director name
│       ├── Path indicator
│       ├── Treaty status
│       ├── Alignment profile
│       └── Scene counter
│
├── showScene(index)
│   ├── Update console scene counter
│   ├── Clear typewriter timers
│   ├── Render scene based on type:
│   │   ├── renderTitle()
│   │   ├── renderNarrative()
│   │   ├── renderMontage()
│   │   ├── renderInterlude()
│   │   ├── renderDialogue()
│   │   ├── renderAlternateTimeline()
│   │   ├── renderPhilosophical()
│   │   ├── renderVista()
│   │   └── renderCredits()
│   └── Auto-advance to next scene
│
├── typewriterEffect(element, text, speed, callback)
│   ├── Add .typing class
│   ├── Type character-by-character
│   ├── Track timers in array
│   ├── Remove .typing class when done
│   └── Execute callback
│
├── animateBackground()
│   ├── Determine scene-based colors
│   ├── Draw gradient background
│   ├── Update particle positions
│   ├── Draw particles
│   ├── Draw connection lines
│   └── requestAnimationFrame (loop)
│
└── complete()
    ├── Clear typewriter timers
    ├── Remove background canvas
    ├── Remove Director's Console
    ├── Remove container & overlay
    └── Launch PeacefulTransformationEpilogue
```

### PeacefulTransformationEpilogue.js (New)

```
PeacefulTransformationEpilogue Class
│
├── Constructor
│   ├── Store player data
│   └── Store completion callback
│
├── start()
│   ├── createUI()
│   └── animateIn()
│
├── createUI()
│   ├── Extract player data
│   │   ├── Director name
│   │   ├── Alignment profile
│   │   ├── Treaty balance
│   │   ├── Choices array
│   │   └── Scores
│   │
│   ├── Calculate outcomes
│   │   ├── isPerfectBalance (balance = 0)
│   │   ├── isGoodOutcome (|balance| ≤ 1)
│   │   └── Peace probability
│   │
│   ├── Build HTML structure
│   │   ├── Header (icon, title, subtitle, timestamp)
│   │   ├── Final Outcomes (4 items)
│   │   ├── Narrative Epilogue (personalized)
│   │   ├── Director Profile Stats (6 items)
│   │   ├── Achievements Grid (6 cards)
│   │   ├── Decision Tree (generateDecisionTree())
│   │   ├── Alternate Paths (race warning)
│   │   ├── Legacy Section (personalized)
│   │   └── Footer (4 action buttons)
│   │
│   └── Attach event listeners
│
├── generateDecisionTree(choices)
│   ├── Create start node
│   ├── Loop through choices
│   │   ├── Classify (coop vs neutral)
│   │   ├── Create node with icon
│   │   └── Add connector
│   └── Create end node (success)
│
├── handleAction(action)
│   ├── 'timeline' → Show timeline review
│   ├── 'memory' → Show memory core
│   ├── 'restart' → Reload game
│   └── 'menu' → Return to menu
│
├── animateIn()
│   ├── Fade in container
│   └── Stagger section animations
│
└── cleanup()
    └── Remove container
```

---

## Data Flow

```
┌──────────────┐
│  UISystem    │
│              │
│ showEnding() │
└──────┬───────┘
       │
       │ Detects: ending.title === 'PEACEFUL TRANSFORMATION'
       │
       │ Gathers player data:
       │ - treatyTerms
       │ - alignmentProfile  
       │ - monitoringConfig
       │ - alignmentScore
       │ - persuasionScore
       │ - choices (array)
       │
       ▼
┌──────────────────────────┐
│ PeacefulTransformation   │
│                          │
│ new PeacefulTransformation(playerData, onComplete)
└──────────┬───────────────┘
           │
           │ Runs cinematic with:
           │ - Dynamic backgrounds
           │ - Typewriter effects
           │ - Director's Console
           │ - Scene progression
           │
           ▼
    [Cinematic Plays]
           │
           │ On completion:
           │
           ▼
┌─────────────────────────────────┐
│ PeacefulTransformationEpilogue  │
│                                 │
│ new PeacefulTransformationEpilogue(playerData, onComplete)
└──────────┬──────────────────────┘
           │
           │ Displays:
           │ - Stats from playerData
           │ - Decision tree from choices
           │ - Personalized narrative
           │ - Achievement cards
           │
           ▼
    [Epilogue Visible]
           │
           │ Player clicks button:
           │
           ▼
    ┌──────────────┐
    │ handleAction │
    └──────┬───────┘
           │
           ├──► Timeline Review
           ├──► Memory Core
           ├──► Restart Game
           └──► Main Menu
```

---

## CSS Architecture

```
index.html <style> section
│
├── Transformation Background Canvas
│   └── .transformation-bg-canvas (fixed position, z-index 1000)
│
├── Typewriter Cursor
│   ├── .typing::after (content: '█')
│   └── @keyframes blink
│
└── Peaceful Epilogue Styles
    ├── .peaceful-epilogue (full screen container)
    │
    ├── .peaceful-header
    │   ├── .success-icon (pulsing)
    │   ├── .success-title
    │   ├── .success-subtitle
    │   └── .success-timestamp
    │
    ├── .peaceful-body
    │   ├── .peaceful-section (generic container)
    │   │
    │   ├── .outcome-section
    │   │   └── .outcome-item (green border)
    │   │
    │   ├── .narrative-section
    │   │   ├── .narrative-text
    │   │   ├── .final-quote
    │   │   └── .quote-attribution
    │   │
    │   ├── .stats-section
    │   │   └── .stats-grid
    │   │       └── .stat-item
    │   │           ├── .stat-label
    │   │           ├── .stat-value
    │   │           └── .stat-bar
    │   │               └── .stat-bar-fill (@keyframes fillBar)
    │   │
    │   ├── .achievements-section
    │   │   └── .achievements-grid
    │   │       └── .achievement-item
    │   │           ├── .achievement-icon
    │   │           └── .achievement-text
    │   │               ├── .achievement-name
    │   │               └── .achievement-desc
    │   │
    │   ├── .decision-tree-section
    │   │   └── .decision-timeline
    │   │       ├── .decision-node (variants: start, coop, neutral, end)
    │   │       │   ├── .node-index
    │   │       │   ├── .node-icon
    │   │       │   └── .node-content
    │   │       │       ├── .node-label
    │   │       │       └── .node-text
    │   │       └── .decision-connector
    │   │
    │   ├── .reflection-section
    │   │   ├── .alternate-path (red theme for race path)
    │   │   │   ├── .path-icon
    │   │   │   └── .path-info
    │   │   │       ├── .path-title
    │   │   │       └── .path-description
    │   │   └── .reflection-message
    │   │
    │   └── .legacy-section
    │       ├── .legacy-text
    │       └── .legacy-final
    │
    └── .peaceful-footer
        ├── .footer-message
        └── .epilogue-actions
            └── .epilogue-button (4 variants)
```

---

## Animation Timeline

```
Cinematic Start
    │
    ▼
0.0s: Overlay fades in
0.1s: Background canvas appears
0.2s: Dynamic background starts animating
    │
    ▼
[Per Scene - Example]
    │
0.0s: Scene fade out (0.5s)
0.5s: Content rendered
    ├─► Title: Types out (40ms/char)
    ├─► Subtitle: Types out (30ms/char)
    └─► Date: Types out (25ms/char)
    │
1.5s: Scene fade in (0.5s)
2.0s: Scene fully visible
    │
    ▼
[Auto-advance after duration]
    │
    ▼
Next Scene (repeat)
    │
    ▼
Final Scene Complete
    │
    ▼
0.0s: Cleanup cinematic
0.1s: Epilogue starts
0.2s: Epilogue fade in (1s)
1.2s: Sections animate in (staggered 150ms)
    │
    ▼
Epilogue Visible (player-controlled)
```

---

## Memory Management

```
Typewriter Timers
│
├── Created: typewriterEffect() creates setTimeout
├── Tracked: Pushed to this.typewriterTimers[]
├── Cleared: clearTypewriterTimers() before scene change
└── Cleanup: All cleared in complete()

Background Canvas
│
├── Created: createDynamicBackground() creates canvas
├── Animated: animateBackground() loop via requestAnimationFrame
├── Active: Throughout cinematic duration
└── Cleanup: Canvas removed and nullified in complete()

Director's Console
│
├── Created: createDirectorConsole() creates DOM element
├── Active: Throughout cinematic with auto-collapse
└── Cleanup: Element removed by ID in complete()

Event Listeners
│
├── Created: Various addEventListener() calls
├── Tracked: Attached to DOM elements
└── Cleanup: Elements removed (listeners auto-removed)
```

---

## File Dependencies

```
PeacefulTransformation.js
├── Imports
│   ├── SoundEffects.js (audio feedback)
│   └── PeacefulTransformationEpilogue.js (victory screen)
│
├── Used by
│   └── UISystem.js (showEnding method)
│
└── Uses data from
    ├── window.playerName (global)
    └── playerData object (passed in constructor)

PeacefulTransformationEpilogue.js
├── Imports
│   └── None (standalone)
│
├── Used by
│   └── PeacefulTransformation.js (complete method)
│
└── Uses data from
    ├── window.playerName (global)
    ├── window.timelineReview (optional)
    ├── window.memoryCore (optional)
    └── playerData object (passed in constructor)

index.html
├── Contains CSS for both components
└── No JS dependencies (pure styling)

UISystem.js
├── Imports PeacefulTransformation
└── Triggers on ending.title match
```

---

## Component Sizes

```
PeacefulTransformation.js:       ~880 lines
PeacefulTransformationEpilogue.js: ~400 lines
CSS in index.html:                ~650 lines
────────────────────────────────────────────
Total new code:                  ~1,930 lines
```

---

## Conclusion

This architecture provides:

✅ **Modular design** - Clean separation of concerns
✅ **Reusable components** - Typewriter, background, console
✅ **Proper cleanup** - No memory leaks
✅ **Responsive flow** - Smooth transitions between screens
✅ **Data-driven** - Personalizes based on player choices
✅ **Maintainable** - Clear structure and documentation

The system integrates seamlessly with existing game architecture while adding substantial visual polish to the Slowdown path experience.
