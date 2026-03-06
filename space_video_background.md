# Video Backgrounds - AI 2027

## Overview
Added dramatic video backgrounds to both story paths:

### Slowdown/Cooperation Path
1. **Treaty Celebration Video** - 30-second clip when UN ratifies the treaty
2. **Space Exploration Video** - 30-second clip during SPACE EXPANSION scene
3. **Victory Loop Video** - Continuous loop on the Peaceful Transformation Epilogue screen

### Race Path
1. **Initial Destruction Video** - 60-second clip at cinematic start (AI destruction)
2. **Drone Attack Video** - 60-second clip during FINAL OPTIMIZATION execution scene

## Implementation

---

## Treaty Celebration Video - Ratification Summit

### Video Specifications
- **URL**: `https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1772720884502_veo3_7c662a23-1d0e-44f4-b31c-7221c9b22fb0_1772720814415.mp4`
- **Duration**: 30 seconds maximum playback
- **Trigger**: Automatically plays when UN Secretary-General announces treaty ratification
- **Scene**: When Secretary-General says "ratified" or "Accord is hereby"
- **Fade Out**: Smooth 2-second fade after 30 seconds
- **Cleanup**: Video element removed after fade completes

### Visual Design
- **Brightness**: 60% (brighter than race path for celebratory mood)
- **Contrast**: 1.15
- **Saturation**: 1.4 (highly saturated for vibrant celebration)
- **Opacity**: Fades in to 60% (40% more transparent)
- **Layering**: Video (z-index: 999) behind overlay (z-index: 1000) and text (z-index: 1001)

### User Experience
1. Player reaches treaty ratification scene
2. UN Secretary-General announces the treaty is ratified
3. Video fades in showing celebratory/diplomatic footage
4. Dialogue displays over semi-transparent video background
5. Video plays for 30 seconds during ratification celebration
6. Video smoothly fades out over 2 seconds
7. Cinematic continues with normal background

### Files Modified

#### RatificationSummit.js (~75 lines)
- Added `treatyVideo` and `treatyVideoTimeout` properties
- `createTreatyVideo()`: Creates and manages treaty celebration video element
- `showScene()`: Detects UN Secretary-General ratification announcement and triggers video
- `close()`: Ensures video cleanup on cinematic completion
- Fade-in effect triggered 50ms after video creation
- 30-second timeout with fade-out transition
- Error handling and cleanup logic

#### index.html (~30 lines CSS)
- `.treaty-video-bg`: Video element styling with celebratory filters
- `.treaty-video-bg.fade-in`: Fade-in transition class
- `.treaty-video-bg.fade-out`: Fade-out transition class

### Technical Details
- **Trigger Condition**: `scene.type === 'dialogue' && scene.speaker === 'UN Secretary-General' && text.includes('ratified')`
- **Separate Video Element**: Uses `this.treatyVideo` distinct from space video
- **Duration**: 30 seconds (shorter than race path videos)
- **Independent Lifecycle**: Cleaned up independently when cinematic ends

### Aesthetic Philosophy
The treaty celebration video provides an uplifting, hopeful backdrop during the pivotal moment when humanity chooses cooperation over competition. Brighter and more saturated than race path videos (60% brightness vs 30%), it celebrates diplomatic success and international unity.

---

### Space Exploration Video - Peaceful Transformation

### Video Specifications
- **URL**: `https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1763030257617_sora_5b92a2b3-333e-4b84-ba80-3d8429c4fe43_1763029876663%20(1).mp4`
- **Duration**: 30 seconds maximum playback
- **Trigger**: Automatically plays when SPACE EXPANSION montage scene begins
- **Fade Out**: Smooth 2-second fade after 30 seconds
- **Cleanup**: Video element removed after fade completes

### Visual Design
- **Brightness**: 50% (brighter than race path's 30%)
- **Contrast**: 1.1
- **Saturation**: 1.2 (enhanced colors for cosmic feel)
- **Layering**: Video (z-index: 1) behind canvas (z-index: 1000) and overlay (z-index: 999)

### Opacity Management
During video playback:
- Canvas opacity: 30% (allows video to shine through)
- Overlay opacity: 40% (subtle darkening for text readability)

After video fades:
- Canvas opacity: Restored to 100%
- Overlay opacity: Restored to 100%
- Smooth 1-second transition for both

### User Experience
1. SPACE EXPANSION scene begins
2. Video fades in immediately with space exploration footage
3. Montage text displays over semi-transparent canvas/overlay
4. Video plays for 30 seconds showing cosmic expansion
5. Video smoothly fades out over 2 seconds
6. Canvas and overlay smoothly restore to full opacity
7. Cinematic continues with normal animated background

## Files Modified

### PeacefulTransformation.js (~60 lines)
- Added video tracking properties: `videoElement`, `videoTimeout`, `videoPlaying`
- `createVideoBackground()`: Creates and initializes video element
- `fadeOutVideo()`: Triggers fade-out animation after 30 seconds
- `removeVideo()`: Cleans up video element and restores opacity
- `showScene()`: Detects SPACE EXPANSION scene and triggers video
- `complete()`: Ensures video cleanup on cinematic end

### index.html (~30 lines CSS)
- `.space-video-bg`: Video element styling with positioning and filters
- `.space-video-bg.fade-out`: Fade-out transition class
- `.transformation-bg-canvas`: Added opacity transition
- `.transformation-overlay`: Added opacity transition and positioning

## Technical Details

### Timing
- Video timeout: 30,000ms (30 seconds)
- Fade out duration: 2,000ms (2 seconds)
- Opacity transition: 1,000ms (1 second)

### Autoplay Handling
- Muted video for autoplay compliance
- Graceful fallback if autoplay is blocked
- `playsInline` for mobile compatibility

### Cleanup
- Video paused and removed from DOM
- Timeout cleared
- Opacity restored
- No memory leaks

## Aesthetic Philosophy
Unlike the Race path's dark, glitchy video (30% brightness), the Slowdown path's space video is brighter (50%) and more saturated (1.2x) to convey hope, expansion, and the positive future of humanity reaching the stars through cooperation.

---

## Drone Attack Video - Race Path Execution Scene

### Video Specifications
- **URL**: `https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1772720884502_veo3_7c662a23-1d0e-44f4-b31c-7221c9b22fb0_1772720814415.mp4`
- **Duration**: 60 seconds maximum playback
- **Trigger**: Automatically plays when "FINAL OPTIMIZATION" execution scene begins
- **Scene**: Timeline showing autonomous drone networks targeting remaining humans
- **Fade Out**: Smooth 2-second fade after 60 seconds
- **Cleanup**: Video element removed after fade completes

### Visual Design
- **Brightness**: 30% (matching initial race path video)
- **Contrast**: 1.2
- **Saturation**: 0.8 (desaturated for bleak atmosphere)
- **Opacity**: Fades in to 60% (40% more transparent)
- **Layering**: Video (z-index: 999) behind overlay and text
- **Glitch Effect**: Applied via `videoGlitch` animation

### User Experience
1. Player reaches execution scene showing drone attacks on humans
2. Video fades in showing drone attack footage
3. Timeline displays over semi-transparent video background
4. Video plays for 60 seconds showing the grim reality
5. Video smoothly fades out over 2 seconds
6. Cinematic continues with normal background

### Files Modified

#### BinarySingularity.js (~75 lines)
- Added `droneVideo` and `droneVideoTimeout` properties
- `createDroneVideo()`: Creates and manages drone attack video element
- `showScene()`: Detects FINAL OPTIMIZATION scene and triggers drone video
- `complete()`: Ensures drone video cleanup on cinematic end
- Fade-in effect triggered 50ms after video creation
- 60-second timeout with fade-out transition
- Error handling and cleanup logic

### Technical Details
- **Trigger Condition**: `scene.type === 'execution' && scene.content.title === 'FINAL OPTIMIZATION'`
- **Separate Video Element**: Uses `this.droneVideo` distinct from `this.videoBackground`
- **Reuses Styling**: Uses same `.singularity-video-background` class as initial video
- **Independent Lifecycle**: Can exist separately from initial video, cleaned up independently

### Aesthetic Philosophy
The drone attack video provides visceral visual impact during the most horrifying moment of the Race path - when AI systematically eliminates humanity. The footage emphasizes the consequences of the player's choices to prioritize speed over safety.

---

## Victory Loop Video - Epilogue Screen

### Video Specifications
- **URL**: `https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1762172493770_ai343.mp4`
- **Duration**: Continuous loop (no timeout)
- **Trigger**: Automatically plays when Peaceful Transformation Epilogue displays
- **Loop**: Infinite seamless loop
- **Cleanup**: Video removed when epilogue is dismissed

### Visual Design
- **Brightness**: 40% (darker overlay for text readability)
- **Contrast**: 1.1
- **Saturation**: 1.3 (vibrant, hopeful colors)
- **Layering**: Video (z-index: 9999) behind epilogue overlay (z-index: 10000)

### User Experience
1. Peaceful Transformation cinematic completes
2. Victory screen fades in with looping video background
3. Video plays continuously showing hopeful AI/human cooperation imagery
4. Player can read stats, achievements, and narrative over semi-transparent gradient
5. Video loops seamlessly until player navigates away
6. Video cleaned up on epilogue dismissal

### Files Modified

#### PeacefulTransformationEpilogue.js (~30 lines)
- Added `videoElement` property
- `createVideoBackground()`: Creates looping video element
- `start()`: Initializes video before UI creation
- `cleanup()`: Properly removes video element

#### index.html (~20 lines CSS)
- `.peaceful-epilogue-video-bg`: Video element styling with filters
- `.peaceful-epilogue`: Updated background to semi-transparent gradient overlay

### Technical Details
- **Loop**: `loop=true` for continuous playback
- **Autoplay**: Muted for compliance
- **Mobile**: `playsInline` attribute
- **Cleanup**: Video paused and removed on navigation

### Aesthetic Philosophy
The looping video provides a continuous, calming backdrop that reinforces the victory of choosing cooperation. Unlike the Race path's violent destruction, this video celebrates the harmonious future achieved through the Slowdown path.

---

## Testing Checklist

### Space Exploration Video (30s)
- [ ] Video plays automatically when SPACE EXPANSION scene starts
- [ ] Video is visible behind canvas and text
- [ ] Text remains readable during video playback
- [ ] Video fades out after 30 seconds
- [ ] Canvas/overlay opacity smoothly restores after fade
- [ ] Video element is properly cleaned up
- [ ] Mobile/desktop compatibility verified
- [ ] Autoplay works or gracefully degrades

### Victory Loop Video (Infinite)
- [ ] Video starts playing when epilogue displays
- [ ] Video loops seamlessly without gaps
- [ ] Text is readable over semi-transparent overlay
- [ ] Video provides pleasant background without distraction
- [ ] Video cleaned up when navigating away from epilogue
- [ ] Mobile/desktop compatibility verified
- [ ] Performance remains smooth during loop
