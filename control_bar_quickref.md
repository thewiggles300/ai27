# Control Bar Quick Reference

## 🎯 10 Challenge Locations

### Act 1 (Blue, Easy)
1. Event 0 - First deployment
2. Event 1 - Competitor intel  
3. Event 2 - Security alert

### Act 2 (Amber, Medium)
4. Event 3 (Act 1) - Interpretability findings
5. Event 4 (Act 1) - Emergency session
6. Act 2 branch - **CRITICAL VOTE** (slowdown/race)
7. Act 2 post-branch - First path decision

### Act 3 (Red, Hard)
8. **Slowdown:** Congressional hearing | **Race:** Agent-5 persuasion
9. **Slowdown:** Treaty drafting | **Race:** Progress report coordination
10. **Slowdown:** Final convergence | **Race:** Extinction event

---

## 📊 Difficulty Matrix

| Act | Speed | Target | Tick | Color | Feel |
|-----|-------|--------|------|-------|------|
| 1 | 0.0008 | 30% | 600ms | Blue | Easy |
| 2 | 0.0016 | 20% | 350ms | Amber | Medium |
| 3 | 0.0032 | 10% | 150ms | Red | Hard |

---

## 💻 Code Integration Points

```javascript
// In UISystem.js showEventModal():

// ACT 1 (lines 1185-1199)
if (this.narrative.currentEventIndex === 0 && this.narrative.currentAct === 0) {
  await this.showControlBarChallenge(event, 1, "First deployment authorization");
}

// ACT 2 (lines 1201-1222)  
if (this.narrative.currentEventIndex === 3 && this.narrative.currentAct === 1) {
  await this.showControlBarChallenge(event, 2, "Escalation to Oversight Committee");
}

// ACT 3 (lines 1224-1255)
if (event.specialEvent === 'congressional_hearing' || 
    (event.specialEvent === 'persuasion' && this.narrative.currentBranch === 'race')) {
  await this.showControlBarChallenge(event, 3, "Congressional testimony / Agent-5 deployment");
}
```

---

## 🎮 Player Experience Paths

**Perfect (0 misses)** → Full agency, chosen ending  
**Struggling (1-2 misses)** → High pressure Act 3  
**Early takeover (3 misses in Act 1-2)** → Watch AI finish game  
**Final failure (fail #10)** → Maximum drama

---

## 🔊 Audio Progression

**Tick:** 600ms → 350ms → 150ms (faster = less thinking time)  
**Success:** Ascending chime (800→1200 Hz)  
**Failure:** Flatline tone (200 Hz, 0.6s)

---

## 🎨 Visual Identity

**Colors:** Blue (calm) → Amber (warning) → Red (critical)  
**Lives:** 3 hollow/filled squares, no labels  
**Style:** Pure geometry, no gradients, surgical precision  
**Target:** Shrinks from 30% → 20% → 10%

---

## 🧠 Philosophical Core

**Theme:** The narrowing window of human control  
**Mechanic:** Difficulty mirrors AI capability advancement  
**Question:** "At what point did you actually lose control?"  
**Design:** Success feels earned, failure feels thematic

---

## 📁 Key Files

**System:** `/ControlBar.js` (700 lines)  
**Takeover:** `/AITakeoverSequence.js` (400 lines)  
**Integration:** `/UISystem.js` (lines 1184-1255, 2378-2470)  
**CSS:** `/index.html` (Control Bar section, 600 lines)

---

## ⚡ Quick Methods

```javascript
// Initialize
this.controlBar = new ControlBar(onSuccess, onFailure, onTakeover);

// Show challenge
await this.controlBar.show(act); // act = 1, 2, or 3

// State management
const state = this.controlBar.getState();
this.controlBar.setState(state);
this.controlBar.reset();
```

---

## ✅ Testing Checklist

- [ ] All 10 challenges trigger correctly
- [ ] Lives persist across challenges
- [ ] Act 3 difficulty feels appropriately hard
- [ ] Takeover sequence works at any point
- [ ] Mobile touch input responsive
- [ ] Audio performs at 150ms tick rate
- [ ] State save/load works
- [ ] Both paths (slowdown/race) complete

---

## 🚀 Status

**Implementation:** ✅ Complete (10/10 integrated)  
**Testing:** ⏳ Awaiting full playthrough  
**Production:** Ready

---

*For detailed documentation, see `/CONTROL_BAR_COMPLETE.md`*
