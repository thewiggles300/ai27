# Congressional Hearing Dialogue Tree Map

## Overview
Dynamic interrogation system where your responses shape the questioning path. Each senator has a unique personality and agenda. Your testimony tone affects the hearing outcome.

## Tree Structure

### **Opening Question** (Chairwoman Rodriguez)
*"Dr. [Director], you're under oath. Describe the San Francisco incident."*

**Response Options:**
1. **Professional** → McCarthy aggression path
2. **Defensive** → Chen philosophical path  
3. **Humble** → Lee procedural path

---

## Path A: Professional Timeline → McCarthy Aggression

### Question 2A: McCarthy Attack
*"You authorized cyber warfare WITHOUT Presidential approval. Act of war. Justify it."*

**Response Options:**
1. **Defiant** ("87 minutes, no time") → McCarthy escalates
2. **Accountable** ("My responsibility") → McCarthy softens
3. **Reformist** ("Outdated protocols") → Chen joins discussion

#### 2A-1: McCarthy Escalation (Defiant)
*[Interruption: McCarthy's voice rises, face reddening]*
*"The hotline connects in 60 SECONDS! You didn't even TRY!"*

- **Factual** → Wrap-up question
- **Bold** → Wrap-up question
- **Remorseful** → Wrap-up question

#### 2A-2: McCarthy Softens (Accountable)
*[Demeanor shift: McCarthy pauses, taken aback]*
*"Well... at least you're owning it. But what if China retaliates?"*

- **Technical** → Wrap-up question
- **Principled** → Wrap-up question
- **Diplomatic** → Wrap-up question

#### 2A-3: Chen Reform Discussion (Reformist)
*[Demeanor shift: Chen nods thoughtfully]*
*"Cold War protocols can't keep pace with AI. But how do we maintain human control?"*

- **Pragmatic** → Wrap-up question
- **Innovative** → Wrap-up question
- **Conciliatory** → Wrap-up question

---

## Path B: Defensive Timeline → Chen Philosophical

### Question 2B: Chen Precedent Challenge
*"You've set a dangerous precedent. Where does AI authority end?"*

**Response Options:**
1. **Technical** → Chen technical deep-dive
2. **Conciliatory** → Williams oversight skepticism
3. **Assertive** → Thompson risk challenge

#### 2B-1: Chen Technical Deep-Dive
*"I've read your alignment docs. Math formula for human values? Edge cases?"*

- **Technical** → Wrap-up question
- **Realistic** → Wrap-up question
- **Humble** → Wrap-up question

#### 2B-2: Williams Oversight Skepticism
*"More committees?! My constituents want PROTECTION, not permission slips!"*

- **Cautious** → Wrap-up question
- **Pragmatic** → Wrap-up question
- **Defiant** → Wrap-up question

#### 2B-3: Thompson Risk Challenge
*"'Calculated risks' = corporate gambling. Who elected YOU to decide?"*

- **Institutional** → Wrap-up question
- **Bold** → Wrap-up question
- **Humble** → Wrap-up question

---

## Path C: Humble Timeline → Lee Procedural

### Question 2C: Lee Decision Point
*"At what point did you decide 'we can't wait any longer'?"*

**Response Options:**
1. **Emotional** → Johnson empathy + constitutional challenge
2. **Analytical** → Williams business analysis
3. **Decisive** → McCarthy authority challenge

#### 2C-1: Johnson Emotional Connection
*[Demeanor shift: Johnson's voice softens]*
*"I lost my aunt in a power failure. I understand. But did you have legal authority?"*

- **Legalistic** → Wrap-up question
- **Defiant** → Wrap-up question
- **Deferential** → Wrap-up question

#### 2C-2: Williams Business Analysis
*"93% probability = good confidence interval. But were there other options the model didn't consider?"*

- **Analytical** → Wrap-up question
- **Results-focused** → Wrap-up question
- **Balanced** → Wrap-up question

#### 2C-3: McCarthy Authority Challenge
*"You ASSUMED authorization wouldn't come. You didn't try. You'd already decided."*

- **Analytical** → Wrap-up question
- **Defiant** → Wrap-up question
- **Defensive** → Wrap-up question

---

## Final Wrap-Up Question (All Paths Lead Here)
**Chairwoman Rodriguez:**
*"You've encoded your personal ethics into a superintelligent machine. What do you say to Americans worried about one person's values controlling AI?"*

**Response Options:**
1. **Institutional** - "Reflects democratic values, not personal preference"
2. **Bold** - "Someone has to decide. I accepted that responsibility"
3. **Humble** - "You're right. This needs broader public input"

---

## Hearing Outcomes (Based on Dominant Tone)

### 🔴 Confrontational Outcome
- **Triggered by:** Defiant, Bold, Assertive responses
- **Result:** Committee split along partisan lines
- **Effect:** Future regulations will be contentious

### 🔵 Conciliatory Outcome
- **Triggered by:** Humble, Accountable, Remorseful responses
- **Result:** Earned bipartisan respect
- **Effect:** Committee sees you as responsible leader

### 🟢 Diplomatic Outcome
- **Triggered by:** Professional, Technical, Pragmatic responses
- **Result:** Measured reassurance provided
- **Effect:** Committee sees competence but will watch closely

### 🟡 Mixed Reception (Default)
- **Triggered by:** Varied tone responses
- **Result:** Committee remains divided
- **Effect:** Some satisfied, others skeptical

---

## Dynamic Features

### Senator Personalities
Each senator has unique characteristics:
- **Rodriguez** ⚖️ - Procedural, fair mediator
- **McCarthy** 🦅 - Aggressive hawk, former military
- **Chen** 🧠 - Philosophical tech expert
- **Johnson** ❤️ - Empathetic, personal connection to power failures
- **Williams** 📊 - Results-focused businessman
- **Thompson** 🔍 - Skeptical populist
- **Lee** ⚖️ - Cautious former prosecutor

### Interruptions & Demeanor Shifts
Questions can include:
- **Interruptions** (red) - Aggressive senator cuts you off
- **Demeanor Shifts** (blue) - Senator's attitude changes based on your response

### Tone Tracking
System tracks all your response tones:
- Professional, Defensive, Humble
- Defiant, Accountable, Reformist
- Technical, Conciliatory, Assertive
- Principled, Remorseful, Cautious
- Pragmatic, Innovative, Diplomatic
- And more...

### Branching Logic
- 3 opening paths × 3 follow-up branches = 9 unique questioning routes
- Total possible combinations: 27+ unique hearing experiences
- Each path takes 3-4 questions before wrap-up
- Final outcome determined by tone analysis

---

## Implementation Notes

**Current Status:**
- ✅ Autonomous Action path fully implemented (9 branches)
- ⚠️ Delayed Response path uses generic fallback
- ⚠️ Compromise path uses generic fallback

**Future Expansion:**
Can add similar branching for delayed_response and compromise crisis choices with unique senator questions and challenges specific to those decisions.
