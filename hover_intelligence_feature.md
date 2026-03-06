# Hover Intelligence System

## Overview
The Hover Intelligence System provides contextual decision previews when hovering over (or long-pressing on mobile) choice buttons throughout AI 2027. This feature helps players make informed decisions by revealing potential consequences before committing.

## Features

### Desktop Experience (Mouse Hover)
- **Automatic Display**: Hover over any choice button to see an intelligent tooltip
- **Instant Feedback**: Tooltips appear with smooth animation after a brief hover
- **Subtle Audio Cue**: Soft scan sound plays when hovering over choices
- **Rich Information**: Each tooltip contains:
  - Probable consequences of the choice
  - Strategic context based on your previous decisions
  - Alignment and impact badges
  - Warnings for high-risk or critical path decisions

### Mobile Experience (Touch)
- **Long Press**: Press and hold (500ms) on any choice to reveal the intelligence tooltip
- **Visual Indicator**: A 🔍 icon appears in the corner of each button to indicate tap-to-preview functionality
- **Toggle Display**: Tap again or tap outside to dismiss the tooltip
- **No Accidental Selections**: Long press prevents immediate choice selection

## Intelligence Data Provided

### 1. Probable Consequences
Contextual text describing what this choice will likely lead to:
- Safety vs. acceleration impact
- How colleagues will perceive you
- Risk assessment
- Strategic implications

### 2. Strategic Context
Dynamic insights based on your gameplay:
- Pattern detection (consistent safety/acceleration choices)
- Alignment score projections
- Branch conflict warnings
- Act-specific context (early/mid/late game)

### 3. Visual Badges
Quick-glance indicators:
- **Alignment Badge**: 🛡️ Safety First or ⚡ Accelerate
- **Impact Badge**: 📊 Minor/Moderate/Major Impact
- **Branch Badge**: 🔀 Critical path decisions (Cooperation/Competition)

### 4. Warnings
Red warning boxes for:
- Critical branching decisions that lock narrative paths
- High-risk acceleration choices
- Late-game compounding effects
- Extreme alignment shifts

## Implementation Details

### How It Works
1. **Real-time Analysis**: When hovering/pressing, the system analyzes:
   - Current alignment score
   - Previous decision history
   - Current narrative branch
   - Act progression
   - Choice weight and alignment

2. **Contextual Intelligence**: The system generates:
   - Consequence predictions based on choice weight
   - Pattern recognition from past decisions
   - Score threshold warnings
   - Branch conflict detection

3. **Theme Integration**: Tooltips adapt to current UI theme:
   - Default theme: Cyan accents
   - Slowdown theme: Blue cooperative colors
   - Race theme: Red competitive colors

### Technical Features
- **Zero Build Configuration**: Pure ESM module, no compilation needed
- **Performance Optimized**: Tooltips are generated once and cached
- **Accessibility**: Works with keyboard navigation
- **Mobile First**: Long-press prevents accidental selections
- **Audio Integration**: Subtle sound effects enhance feedback

## Design Philosophy

The Hover Intelligence System embodies three core principles:

1. **Informed Consent**: Players should understand consequences before committing
2. **No Spoilers**: Previews hint at outcomes without revealing plot details
3. **Strategic Depth**: Adds layer of decision-making without overwhelming players

## Usage Tips

### For Desktop Players
- Take your time hovering over each option to compare consequences
- Pay attention to badge colors indicating alignment
- Watch for pulsing purple badges - these are critical branching decisions

### For Mobile Players
- Look for the 🔍 icon in choice buttons
- Long press (0.5 seconds) to view intelligence without selecting
- Tap outside the tooltip or on another choice to dismiss
- Short tap to make your selection

### Strategic Play
- **Pattern Awareness**: Intelligence system tracks your decision history
- **Score Monitoring**: Warnings appear when approaching extreme alignment
- **Branch Planning**: Critical choices are clearly marked with warnings
- **Act Considerations**: Early choices establish reputation, late choices determine endings

## Future Enhancements
Potential additions based on player feedback:
- AI prediction confidence scores
- Historical outcome statistics
- "Similar players chose..." social data
- Detailed consequence trees
- Replay mode decision analysis

## Credits
Designed to enhance the narrative decision-making experience in AI 2027 without compromising the tension and weight of critical choices. The system respects player agency while providing transparency about game mechanics.
