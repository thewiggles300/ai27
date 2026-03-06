// Sound Effects System using Tone.js for procedural audio
import * as Tone from 'tone';

export class SoundEffects {
  constructor() {
    this.initialized = false;
    this.volume = -18; // dB (much softer - reduced from -8)
  }

  async initialize() {
    if (this.initialized) return;
    
    try {
      await Tone.start();
      this.initialized = true;
      console.log('Sound effects initialized');
    } catch (err) {
      console.log('Sound effects initialization delayed:', err);
    }
  }

  // Terminal typing sound - soft mechanical keyboard click
  playTyping() {
    if (!this.initialized) return;

    const synth = new Tone.NoiseSynth({
      noise: { type: 'pink' }, // Softer than white noise
      envelope: {
        attack: 0.001,
        decay: 0.015,
        sustain: 0,
        release: 0.008
      },
      volume: this.volume - 15 // Even softer
    }).toDestination();

    synth.triggerAttackRelease('32n', Tone.now()); // Shorter duration
    
    // Dispose after use
    setTimeout(() => synth.dispose(), 100);
  }

  // Email notification arrival sound
  playNotificationIn() {
    if (!this.initialized) return;

    const synth = new Tone.Synth({
      oscillator: { type: 'sine' },
      envelope: {
        attack: 0.01,
        decay: 0.2,
        sustain: 0.3,
        release: 0.4
      },
      volume: this.volume - 2
    }).toDestination();

    // Ascending notification tone
    synth.triggerAttack('C5', Tone.now());
    synth.triggerRelease(Tone.now() + 0.15);
    
    setTimeout(() => {
      synth.triggerAttack('E5', Tone.now());
      synth.triggerRelease(Tone.now() + 0.2);
    }, 80);

    setTimeout(() => synth.dispose(), 500);
  }

  // Email notification dismissal sound
  playNotificationOut() {
    if (!this.initialized) return;

    const synth = new Tone.Synth({
      oscillator: { type: 'sine' },
      envelope: {
        attack: 0.01,
        decay: 0.15,
        sustain: 0.2,
        release: 0.3
      },
      volume: this.volume - 3
    }).toDestination();

    // Descending dismiss tone
    synth.triggerAttack('E5', Tone.now());
    synth.triggerRelease(Tone.now() + 0.1);
    
    setTimeout(() => {
      synth.triggerAttack('C5', Tone.now());
      synth.triggerRelease(Tone.now() + 0.15);
    }, 60);

    setTimeout(() => synth.dispose(), 400);
  }

  // Button click sound - soft typewriter-like click
  playButtonClick() {
    if (!this.initialized) return;

    // Soft typewriter click using noise burst
    const synth = new Tone.NoiseSynth({
      noise: { type: 'pink' },
      envelope: {
        attack: 0.001,
        decay: 0.01,
        sustain: 0,
        release: 0.005
      },
      volume: this.volume - 8
    }).toDestination();

    synth.triggerAttackRelease('64n', Tone.now());
    
    setTimeout(() => synth.dispose(), 100);
  }

  // Dialogue box appear sound
  playDialogueIn() {
    if (!this.initialized) return;

    const synth = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: {
        attack: 0.02,
        decay: 0.3,
        sustain: 0.4,
        release: 0.5
      },
      volume: this.volume
    }).toDestination();

    // Soft whoosh with pitch
    synth.triggerAttack('G4', Tone.now());
    synth.triggerRelease(Tone.now() + 0.25);

    setTimeout(() => synth.dispose(), 800);
  }

  // Dialogue box dismiss sound
  playDialogueOut() {
    if (!this.initialized) return;

    const synth = new Tone.Synth({
      oscillator: { type: 'triangle' },
      envelope: {
        attack: 0.01,
        decay: 0.2,
        sustain: 0.3,
        release: 0.4
      },
      volume: this.volume - 2
    }).toDestination();

    // Soft dismiss
    synth.triggerAttack('D4', Tone.now());
    synth.triggerRelease(Tone.now() + 0.2);

    setTimeout(() => synth.dispose(), 700);
  }

  // Modal open sound - soft and subtle
  playModalOpen() {
    if (!this.initialized) return;

    const synth = new Tone.Synth({
      oscillator: { type: 'sine' },
      envelope: {
        attack: 0.02,
        decay: 0.15,
        sustain: 0.2,
        release: 0.3
      },
      volume: this.volume - 5
    }).toDestination();

    synth.triggerAttackRelease('G4', '16n', Tone.now());
    
    setTimeout(() => synth.dispose(), 600);
  }

  // Modal close sound - soft and gentle
  playModalClose() {
    if (!this.initialized) return;

    const synth = new Tone.Synth({
      oscillator: { type: 'sine' },
      envelope: {
        attack: 0.01,
        decay: 0.15,
        sustain: 0.15,
        release: 0.3
      },
      volume: this.volume - 7
    }).toDestination();

    synth.triggerAttackRelease('E4', '16n', Tone.now());
    
    setTimeout(() => synth.dispose(), 500);
  }

  // Choice selection sound - soft typewriter-like confirmation
  playChoiceSelect() {
    if (!this.initialized) return;

    // Single soft click instead of chord
    const synth = new Tone.NoiseSynth({
      noise: { type: 'pink' },
      envelope: {
        attack: 0.001,
        decay: 0.012,
        sustain: 0,
        release: 0.006
      },
      volume: this.volume - 6
    }).toDestination();

    synth.triggerAttackRelease('64n', Tone.now());

    setTimeout(() => synth.dispose(), 100);
  }

  // Warning/alert sound
  playWarning() {
    if (!this.initialized) return;

    const synth = new Tone.Synth({
      oscillator: { type: 'square' },
      envelope: {
        attack: 0.001,
        decay: 0.1,
        sustain: 0.5,
        release: 0.1
      },
      volume: this.volume + 3
    }).toDestination();

    // Alert beep pattern
    synth.triggerAttackRelease('A4', '16n', Tone.now());
    
    setTimeout(() => {
      synth.triggerAttackRelease('A4', '16n', Tone.now());
    }, 150);

    setTimeout(() => synth.dispose(), 400);
  }

  // Success/achievement sound
  playSuccess() {
    if (!this.initialized) return;

    const synth = new Tone.Synth({
      oscillator: { type: 'sine' },
      envelope: {
        attack: 0.01,
        decay: 0.2,
        sustain: 0.4,
        release: 0.5
      },
      volume: this.volume + 2
    }).toDestination();

    // Ascending success melody
    const notes = ['C4', 'E4', 'G4', 'C5'];
    notes.forEach((note, i) => {
      setTimeout(() => {
        synth.triggerAttackRelease(note, '16n', Tone.now());
      }, i * 80);
    });

    setTimeout(() => synth.dispose(), 800);
  }

  // Glitch sound for neural-link dialogues
  playGlitch() {
    if (!this.initialized) return;

    const noise = new Tone.NoiseSynth({
      noise: { type: 'pink' },
      envelope: {
        attack: 0.001,
        decay: 0.05,
        sustain: 0,
        release: 0.05
      },
      volume: this.volume - 8
    }).toDestination();

    const synth = new Tone.MetalSynth({
      frequency: 200,
      envelope: {
        attack: 0.001,
        decay: 0.1,
        release: 0.05
      },
      harmonicity: 8,
      modulationIndex: 32,
      resonance: 4000,
      octaves: 1.5,
      volume: this.volume - 6
    }).toDestination();

    noise.triggerAttackRelease('32n', Tone.now());
    synth.triggerAttackRelease('32n', Tone.now());

    setTimeout(() => {
      noise.dispose();
      synth.dispose();
    }, 200);
  }

  // Typing sequence with randomization (for terminal text)
  playTypingSequence(length = 10, interval = 30) {
    if (!this.initialized) return;

    let count = 0;
    const typingInterval = setInterval(() => {
      if (count >= length) {
        clearInterval(typingInterval);
        return;
      }
      
      // Random variation in timing
      if (Math.random() > 0.2) { // 80% chance to type
        this.playTyping();
      }
      
      count++;
    }, interval);

    return typingInterval;
  }

  // Heartbeat sound for low-health/tension states
  playHeartbeat() {
    if (!this.initialized) return;

    const kick = new Tone.MembraneSynth({
      pitchDecay: 0.05,
      octaves: 6,
      oscillator: { type: 'sine' },
      envelope: {
        attack: 0.001,
        decay: 0.4,
        sustain: 0.01,
        release: 0.4,
        attackCurve: 'exponential'
      },
      volume: this.volume + 4
    }).toDestination();

    // Double thump of heartbeat
    kick.triggerAttackRelease('C1', '16n', Tone.now());
    kick.triggerAttackRelease('C1', '32n', Tone.now() + 0.15);

    setTimeout(() => kick.dispose(), 600);
  }

  // Start rhythmic heartbeat loop
  startHeartbeatLoop() {
    if (!this.initialized) return;
    if (this.heartbeatInterval) return; // Already running

    this.playHeartbeat();
    this.heartbeatInterval = setInterval(() => {
      this.playHeartbeat();
    }, 1200); // 50 BPM (fast, stressed heartbeat)
  }

  // Stop heartbeat loop
  stopHeartbeatLoop() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  // Dispose all audio context (cleanup)
  dispose() {
    this.stopHeartbeatLoop();
    // Tone.js will handle cleanup automatically
    this.initialized = false;
  }
}
