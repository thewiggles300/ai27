# Testing Guide: Interactive Systems

## Quick Test Checklist

### Hover Intelligence System
- [ ] Hover over any choice shows tooltip
- [ ] Tooltip contains consequence text
- [ ] Tooltip contains strategic context
- [ ] Badges display correctly (alignment, impact, branch)
- [ ] Warnings appear for critical choices
- [ ] Tooltip fades in smoothly (300ms)
- [ ] Tooltip fades out when mouse leaves
- [ ] Theme colors apply (cyan/blue/red)
- [ ] Mobile: Long-press shows tooltip
- [ ] Mobile: 🔍 icon visible and pulsing
- [ ] Mobile: Tap outside dismisses tooltip
- [ ] Subtle audio plays on hover
- [ ] Multiple tooltips don't overlap

### Multi-Step Choice System
- [ ] Branching choices trigger 3-step sequence
- [ ] Weight >= 8 choices trigger 2-step sequence
- [ ] multiStep flag triggers 2-step sequence
- [ ] Progress bar shows correct step
- [ ] Active step pulses
- [ ] Completed steps show checkmark
- [ ] Next button advances
- [ ] Back button returns
- [ ] Selection persists when going back
- [ ] Commit button completes sequence
- [ ] Theme colors apply throughout
- [ ] Mobile layout responsive
- [ ] Audio cues at transitions

## Detailed Test Scenarios

### Test 1: Standard Choice with Hover Intelligence

**Setup**: Trigger any Act 1 event (weight 1-2)

**Expected Behavior**:
1. Email notification appears
2. Click notification → Standard modal opens
3. Hover over choice A → Tooltip appears above button
4. Tooltip shows:
   - "Decision Analysis" header
   - Probable consequences text
   - Strategic context text
   - Badge: 🛡️ Safety First or ⚡ Accelerate
   - Badge: 📊 Minor/Moderate/Major Impact
5. Move mouse away → Tooltip fades out
6. Hover over choice B → Different tooltip appears
7. Click choice → Modal closes, game continues

**Mobile**:
1. Long-press choice A (500ms) → Tooltip appears
2. 🔍 icon changes to ✓
3. Tap outside → Tooltip dismisses
4. Short tap → Makes selection

### Test 2: High-Stakes Choice (Weight 8+)

**Setup**: Create test event with weight=8

**Expected Behavior**:
1. Email notification appears
2. Click → Multi-step modal opens (NOT standard modal)
3. Progress bar shows: ● ─ ○
4. Step 1 title: "High-Stakes Decision"
5. Can hover over choices for intelligence tooltips
6. Click choice A → Advances to Step 2
7. Progress bar shows: ✓ ─ ●
8. Step 2 title: "Confirmation Required"
9. Shows selected choice highlighted
10. Shows bulleted consequence list
11. Back button visible
12. Click back → Returns to Step 1
13. Selection still available (can choose B instead)
14. Choose A again → Advances to Step 2
15. Click "I am certain" → Modal closes
16. Choice registered correctly

### Test 3: Branching Critical Choice

**Setup**: Play to Act 3 final vote event

**Expected Behavior**:
1. Email notification: "Final Vote on Agent-4"
2. Click → Multi-step opens (3 steps)
3. Progress bar: ● ─ ○ ─ ○
4. Step 1 title: "Critical Decision Point"
5. Shows full event body
6. Only one button: "Continue to decision preview →"
7. Click Continue → Advances to Step 2
8. Progress bar: ✓ ─ ● ─ ○
9. Step 2 title: "Path Preview"
10. Shows two path cards:
    - 🌍 Cooperation Path (blue border)
    - 🏁 Competition Path (red border)
11. Can hover over each path card
12. Click Cooperation Path → Advances to Step 3
13. Progress bar: ✓ ─ ✓ ─ ●
14. Step 3 title: "Point of No Return"
15. Shows: "YOU HAVE SELECTED: Vote POSITION A..."
16. Shows consequence list
17. Shows warning: "⚠ CRITICAL DECISION"
18. Two buttons: Back (gray) and Confirm (green)
19. Click back → Returns to Step 2
20. Can select different path
21. Select same path → Step 3 again
22. Click Confirm → Modal closes
23. Theme changes to slowdown (blue)
24. Next event is from slowdown branch

### Test 4: Theme Integration

**Setup**: Play through to slowdown branch

**Expected Behavior**:
1. Default theme active (cyan)
2. Make slowdown choice
3. Theme changes to blue
4. Next event shows email with blue accent
5. Hover over choice → Tooltip has blue borders
6. If multi-step triggers → Progress bar blue
7. All UI elements use #4fc3f7 color

**Race Theme**:
1. Make race choice
2. Theme changes to red
3. All UI elements use #ff6b6b color

### Test 5: Mobile Responsiveness

**Setup**: Open game on mobile device or resize browser to <768px

**Expected Behavior**:

**Hover Intelligence**:
1. 🔍 icon visible on all choices
2. Icon pulses subtly
3. Long-press choice → Tooltip shows
4. Icon changes to ✓
5. Tooltip scrollable if tall
6. Font size reduced to 11px
7. Tap outside → Dismisses

**Multi-Step**:
1. Modal width: 95vw
2. Padding reduced to 24px
3. Progress dots: 24px (vs 32px desktop)
4. Progress lines: 40px (vs 60px desktop)
5. Font sizes reduced 2-4px
6. All content scrollable
7. Buttons min-height 44px (touch-friendly)

### Test 6: Back Navigation

**Setup**: Trigger multi-step choice

**Expected Behavior**:
1. Step 1 → No back button
2. Step 2 → Back button present
3. Click back → Returns to Step 1
4. Content preserved (no data loss)
5. Progress bar updates: ✓ → ●
6. Can navigate forward again
7. Step 2 → Select different option
8. Step 3 → Click back
9. Returns to Step 2 with previous selection
10. Can change selection

### Test 7: Audio Feedback

**Setup**: Play with audio enabled

**Expected Behavior**:

**Hover Intelligence**:
1. Hover over choice → Quiet click sound (0.1 volume)
2. No sound when leaving choice
3. Multiple hovers → Multiple quiet clicks

**Multi-Step**:
1. Modal opens → Modal open sound
2. Click next → Choice select sound
3. Click back → Choice select sound
4. Hover over button → Button click sound
5. Click commit → Choice select sound

### Test 8: Edge Cases

**Test 8a: Rapid Clicking**
1. Open multi-step modal
2. Rapidly click next button
3. Expected: Only advances once per click
4. No skipped steps
5. No broken state

**Test 8b: Theme Change Mid-Sequence**
1. Open multi-step modal
2. (Simulate theme change via console)
3. Expected: Colors update immediately
4. No visual glitches
5. Progress bar adapts

**Test 8c: Single Choice Event**
1. Create event with only one choice
2. Expected: No multi-step (even if high-weight)
3. Standard modal shows
4. Hover intelligence works

**Test 8d: Mixed Weight Choices**
1. Event with choices: weight 8 and weight 2
2. Expected: Multi-step triggers (any choice >= 8)
3. Both choices shown in Step 1
4. Can select either option

### Test 9: Context Analysis

**Setup**: Play multiple events in sequence

**Expected Behavior**:
1. First cautious choice → Context says "first safety-focused"
2. Make 3+ cautious choices → Context says "consistent pattern"
3. Next choice: accelerate → Context says "departure from cautious"
4. Alignment near ±10 → Context shows threshold warning
5. Act 3 choices → Context mentions "Final act, shapes ending"

### Test 10: Warning System

**Setup**: Test various choice types

**Expected Behavior**:

**Branching Choice**:
- Warning: "⚠ CRITICAL DECISION: This choice will lock you into a specific narrative path"

**High-Weight Acceleration (weight >= 3, align=accelerate)**:
- Warning: "⚠ HIGH RISK: This choice significantly increases alignment score"

**Act 2+ High-Weight**:
- Warning: "⚠ ENDGAME: Late-act choices have compounding effects"

**No Branch, Low Weight**:
- No warning box

## Browser Compatibility

Test in:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Chrome (iOS/Android)
- [ ] Mobile Safari (iOS)

## Performance Benchmarks

**Target Metrics**:
- Tooltip fade-in: <300ms
- Step transition: <300ms
- Hover detection: <100ms
- Long-press detection: 500ms ±50ms
- Modal open: <200ms
- Audio latency: <50ms

**Memory**:
- Hover intelligence: <2KB per modal
- Multi-step: <5KB per sequence
- No memory leaks after closure
- GC cleans up promptly

## Accessibility Testing

**Keyboard Navigation**:
- [ ] Tab through choices
- [ ] Hover intelligence appears on focus
- [ ] Enter/Space selects choice
- [ ] Multi-step buttons keyboard accessible
- [ ] Back button reachable via Tab
- [ ] Commit button reachable via Tab

**Screen Readers**:
- [ ] Choice text announced
- [ ] Consequence text accessible
- [ ] Progress bar state announced
- [ ] Warning boxes emphasized
- [ ] Button purposes clear

**High Contrast**:
- [ ] Borders visible
- [ ] Text readable
- [ ] Focus indicators clear
- [ ] Progress bar distinguishable

## Regression Tests

After making changes, verify:
- [ ] Standard choices still work
- [ ] Mini-games still trigger
- [ ] Theme changes propagate
- [ ] Sound effects play
- [ ] HUD updates correctly
- [ ] Screen shake works
- [ ] Cinematics launch
- [ ] Endings resolve correctly

## Bug Report Template

```
**System**: Hover Intelligence / Multi-Step Choice
**Browser**: Chrome 120 / Firefox 121 / etc.
**Device**: Desktop / Mobile (model)
**Steps to Reproduce**:
1. 
2. 
3. 

**Expected**: 
**Actual**: 
**Screenshot**: (if applicable)
**Console Errors**: (if any)
```

## Known Limitations

1. **Hover Intelligence**: Doesn't work on pure touch devices without long-press
2. **Multi-Step**: Max 3 steps (by design)
3. **Tooltips**: May overlap if choice buttons very tall
4. **Mobile**: Requires 500ms long-press (may feel slow to some users)
5. **Theme**: Changes apply to new modals only (not retroactive)

## Success Criteria

**Hover Intelligence**:
- ✅ Shows on 100% of standard choices
- ✅ Information accurate and helpful
- ✅ Mobile long-press works consistently
- ✅ No layout breaks or overlaps

**Multi-Step Choice**:
- ✅ Triggers for all branching decisions
- ✅ Triggers for all weight >= 8 choices
- ✅ Back button always works
- ✅ Confirmation step shows all info
- ✅ No data loss when navigating
- ✅ Choice correctly registered

**Combined**:
- ✅ Systems don't conflict
- ✅ Theme changes affect both
- ✅ Audio coordinated
- ✅ Mobile works for both
- ✅ Performance acceptable (<300ms transitions)
