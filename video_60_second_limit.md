# Video Background - 60 Second Limit

## Quick Summary

Video background now plays for **maximum 60 seconds**, then fades out and reverts to normal gradient background.

---

## Implementation

### Logic
```javascript
// Force stop after 60 seconds
this.videoTimeout = setTimeout(() => {
  fadeOutVideo();
}, 60000);

// Also handle if video ends naturally before 60s
this.videoBackground.addEventListener('ended', () => {
  clearTimeout(this.videoTimeout);
  fadeOutVideo();
});
```

### Timeline
- **0-60s**: Video plays with glitch effects
- **60s**: Timeout triggers OR video ends (whichever first)
- **60-62s**: 2-second fade to transparent
- **62s+**: Video removed, gradient background visible

---

## Why 60 Seconds?

✅ **Prevents overstay** - Video doesn't dominate entire cinematic  
✅ **Strong opening** - First minute provides visceral impact  
✅ **Performance** - Video removed quickly, frees resources  
✅ **Focus shift** - Transitions to story/data focus after opening  
✅ **Clean visuals** - Later complex scenes have uncluttered backdrop  

---

## Edge Cases Handled

✅ **Video < 60s**: Ends naturally, clears timeout, fades out  
✅ **Video > 60s**: Timeout at 60s, pauses and fades out  
✅ **Cinematic ends early**: Timeout cleared in cleanup  
✅ **Video load error**: Timeout cleared, fallback to gradient  

---

## Testing

### Expected Behavior
1. Video starts playing immediately
2. At exactly 60 seconds (or video end), fade begins
3. After 2-second fade, gradient visible
4. Video element removed from DOM
5. Cinematic continues normally

### Visual Check
- Opening: Video visible, glitchy, dark
- At 60s: Smooth fade over 2s
- After: Gradient background, no video element
- Rest: Normal cinematic flow

---

## Code Changes

**Files Modified:** 1  
**Lines Added:** ~35  

- `BinarySingularity.js`
  - Added `fadeOutVideo()` function
  - Added 60-second timeout
  - Added timeout cleanup in complete()
  - Added timeout clear on error
  - Added timeout clear on natural end

---

## Result

Perfect balance:
- 🎬 **Opening impact** (60 seconds of video)
- 🎨 **Clean transition** (2-second fade)
- 📖 **Story focus** (gradient for rest of cinematic)

Video serves as dramatic opening without overstaying its welcome! ⏱️✨

---

**Status:** ✅ Complete  
**Max Duration:** 60 seconds  
**Fade Duration:** 2 seconds  
**Total Video Time:** Maximum 62 seconds
