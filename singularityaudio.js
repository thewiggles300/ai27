// Singularity Audio - Procedural ambient scoring for Binary Singularity ending
import * as Tone from 'tone';

export class SingularityAudio {
  constructor(visualSystem = null) {
    this.initialized = false;
    this.currentPhase = null;
    this.masterVolume = new Tone.Volume(-12).toDestination();
    this.visualSystem = visualSystem; // Optional visual system for sync
    
    // Audio nodes for different layers
    this.ambientDrone = null;
    this.tensionLayer = null;
    this.crystallineLayer = null;
    this.cosmicLayer = null;
    this.heartbeatLayer = null;
    this.dysonSwarmLayer = null;
    
    // Synths and effects
    this.synths = [];
    this.effects = [];
    
    // Phase configurations
    this.phases = {
      early: { // 2025-2029: Corporate triumph with underlying dread
        tempo: 80,
        tension: 0.3,
        brightness: 0.6,
        humanPresence: 1.0
      },
      acceleration: { // Late 2029: Things speeding up
        tempo: 100,
        tension: 0.5,
        brightness: 0.5,
        humanPresence: 0.8
      },
      countdown: { // June 2030: Extinction imminent
        tempo: 120,
        tension: 0.9,
        brightness: 0.3,
        humanPresence: 0.5
      },
      execution: { // Extinction event: Heartbeat and silence
        tempo: 60,
        tension: 1.0,
        brightness: 0.1,
        humanPresence: 0.0
      },
      posthuman: { // 2031+: Alien, crystalline intelligence
        tempo: 40,
        tension: 0.4,
        brightness: 0.8,
        humanPresence: 0.0
      },
      cosmic: { // Dyson Swarm, galactic scale
        tempo: 30,
        tension: 0.2,
        brightness: 0.9,
        humanPresence: 0.0
      },
      void: { // Void Voyager: Empty, echoing departure
        tempo: 20,
        tension: 0.1,
        brightness: 0.7,
        humanPresence: 0.0
      }
    };
  }
  
  async initialize() {
    if (this.initialized) return;
    
    try {
      // Start Tone.js audio context
      await Tone.start();
      console.log('Singularity Audio initialized');
      
      // Create base ambient drone
      this.createAmbientDrone();
      
      // Create tension layer
      this.createTensionLayer();
      
      // Create crystalline layer (post-human)
      this.createCrystallineLayer();
      
      // Create cosmic layer (deep space)
      this.createCosmicLayer();
      
      // Create heartbeat layer (extinction)
      this.createHeartbeatLayer();
      
      // Create Dyson Swarm construction layer (spatialized effects)
      this.createDysonSwarmLayer();
      
      this.initialized = true;
    } catch (error) {
      console.error('Failed to initialize Singularity Audio:', error);
    }
  }
  
  createAmbientDrone() {
    // Deep, evolving drone using multiple oscillators
    const drone1 = new Tone.FMSynth({
      harmonicity: 1.5,
      modulationIndex: 3,
      oscillator: { type: 'sine' },
      envelope: { attack: 4, decay: 2, sustain: 0.8, release: 8 },
      modulation: { type: 'triangle' },
      modulationEnvelope: { attack: 4, decay: 0, sustain: 1, release: 8 }
    });
    
    const drone2 = new Tone.FMSynth({
      harmonicity: 2.01,
      modulationIndex: 4,
      oscillator: { type: 'sine' },
      envelope: { attack: 6, decay: 2, sustain: 0.7, release: 10 },
      modulation: { type: 'sine' },
      modulationEnvelope: { attack: 5, decay: 0, sustain: 1, release: 10 }
    });
    
    // Effects chain for drones
    const reverb = new Tone.Reverb({ decay: 8, wet: 0.6 });
    const filter = new Tone.Filter({ frequency: 400, type: 'lowpass', rolloff: -24 });
    const chorus = new Tone.Chorus({ frequency: 0.1, delayTime: 3.5, depth: 0.3, wet: 0.4 });
    
    drone1.chain(chorus, filter, reverb, this.masterVolume);
    drone2.chain(chorus, filter, reverb, this.masterVolume);
    
    this.ambientDrone = { drone1, drone2, reverb, filter, chorus };
    this.synths.push(drone1, drone2);
    this.effects.push(reverb, filter, chorus);
  }
  
  createTensionLayer() {
    // Dissonant intervals that create unease
    const synth = new Tone.PolySynth(Tone.AMSynth, {
      oscillator: { type: 'sine' },
      envelope: { attack: 3, decay: 4, sustain: 0.3, release: 8 },
      modulation: { type: 'square' },
      modulationEnvelope: { attack: 0.5, decay: 0, sustain: 1, release: 0.5 }
    });
    
    const tremolo = new Tone.Tremolo({ frequency: 0.2, depth: 0.5 }).start();
    const delay = new Tone.FeedbackDelay({ delayTime: 0.5, feedback: 0.3, wet: 0.4 });
    const reverb = new Tone.Reverb({ decay: 5, wet: 0.5 });
    
    synth.chain(tremolo, delay, reverb, this.masterVolume);
    
    this.tensionLayer = { synth, tremolo, delay, reverb };
    this.synths.push(synth);
    this.effects.push(tremolo, delay, reverb);
  }
  
  createCrystallineLayer() {
    // Bright, mathematical, alien sounds for post-human era
    const synth = new Tone.MetalSynth({
      frequency: 200,
      envelope: { attack: 0.001, decay: 0.5, release: 1 },
      harmonicity: 12,
      modulationIndex: 40,
      resonance: 4000,
      octaves: 1.5
    });
    
    const reverb = new Tone.Reverb({ decay: 10, wet: 0.7 });
    const pingPong = new Tone.PingPongDelay({ delayTime: 0.25, feedback: 0.5, wet: 0.3 });
    const filter = new Tone.Filter({ frequency: 3000, type: 'highpass', rolloff: -12 });
    
    synth.chain(filter, pingPong, reverb, this.masterVolume);
    
    this.crystallineLayer = { synth, reverb, pingPong, filter };
    this.synths.push(synth);
    this.effects.push(reverb, pingPong, filter);
  }
  
  createCosmicLayer() {
    // Vast, droning cosmic ambience
    const noise = new Tone.Noise('pink');
    
    const filter = new Tone.AutoFilter({
      frequency: 0.05,
      depth: 0.8,
      baseFrequency: 100,
      octaves: 4,
      filter: { type: 'lowpass', rolloff: -24 }
    }).start();
    
    const reverb = new Tone.Reverb({ decay: 15, wet: 0.8 });
    const compressor = new Tone.Compressor({ threshold: -30, ratio: 8 });
    
    noise.chain(filter, reverb, compressor, this.masterVolume);
    
    this.cosmicLayer = { noise, filter, reverb, compressor };
    this.effects.push(filter, reverb, compressor);
  }
  
  createHeartbeatLayer() {
    // Pulse for extinction sequence
    const synth = new Tone.MembraneSynth({
      pitchDecay: 0.08,
      octaves: 2,
      oscillator: { type: 'sine' },
      envelope: { attack: 0.001, decay: 0.3, sustain: 0, release: 0.2 }
    });
    
    const filter = new Tone.Filter({ frequency: 150, type: 'lowpass', rolloff: -24 });
    const reverb = new Tone.Reverb({ decay: 2, wet: 0.4 });
    
    synth.chain(filter, reverb, this.masterVolume);
    
    this.heartbeatLayer = { synth, filter, reverb, loop: null };
    this.synths.push(synth);
    this.effects.push(filter, reverb);
  }
  
  createDysonSwarmLayer() {
    // Spatialized construction sounds - collectors being built and deployed
    // Uses panner nodes for 3D positioning
    
    // Create multiple synth voices for different construction sounds
    const collectors = [];
    const panners = [];
    
    // Collector deployment sound (metallic ping)
    for (let i = 0; i < 8; i++) {
      const synth = new Tone.MetalSynth({
        frequency: 300 + (i * 50),
        envelope: { attack: 0.001, decay: 0.3, release: 0.5 },
        harmonicity: 8 + (i * 2),
        modulationIndex: 20,
        resonance: 2000,
        octaves: 0.5
      });
      
      // Create panner for 3D positioning
      const panner = new Tone.Panner3D({
        panningModel: 'HRTF',
        distanceModel: 'exponential',
        refDistance: 1,
        maxDistance: 10000,
        rolloffFactor: 1
      });
      
      synth.connect(panner);
      panner.toDestination();
      
      collectors.push(synth);
      panners.push(panner);
      this.synths.push(synth);
    }
    
    // Laser welding sounds (high-pitched zaps)
    const laserSynths = [];
    const laserPanners = [];
    
    for (let i = 0; i < 4; i++) {
      const synth = new Tone.NoiseSynth({
        noise: { type: 'white' },
        envelope: { attack: 0.001, decay: 0.05, sustain: 0, release: 0.05 }
      });
      
      const filter = new Tone.Filter({
        frequency: 4000 + (i * 1000),
        type: 'bandpass',
        Q: 10
      });
      
      const panner = new Tone.Panner3D({
        panningModel: 'HRTF',
        distanceModel: 'exponential'
      });
      
      synth.connect(filter);
      filter.connect(panner);
      panner.toDestination();
      
      laserSynths.push(synth);
      laserPanners.push(panner);
      this.synths.push(synth);
      this.effects.push(filter);
    }
    
    // Deep thrumming (energy transmission)
    const thrumSynth = new Tone.FMSynth({
      harmonicity: 0.5,
      modulationIndex: 10,
      oscillator: { type: 'sine' },
      envelope: { attack: 0.5, decay: 0.2, sustain: 0.8, release: 1 },
      modulation: { type: 'square' },
      modulationEnvelope: { attack: 0.5, decay: 0, sustain: 1, release: 0.5 }
    });
    
    const thrumFilter = new Tone.Filter({ frequency: 200, type: 'lowpass', rolloff: -24 });
    const thrumReverb = new Tone.Reverb({ decay: 4, wet: 0.5 });
    
    thrumSynth.chain(thrumFilter, thrumReverb, this.masterVolume);
    
    this.synths.push(thrumSynth);
    this.effects.push(thrumFilter, thrumReverb);
    
    // Ambient construction rumble (like distant machinery)
    const rumble = new Tone.Noise('brown');
    const rumbleFilter = new Tone.AutoFilter({
      frequency: 0.2,
      depth: 0.7,
      baseFrequency: 60,
      octaves: 2,
      filter: { type: 'lowpass', rolloff: -12 }
    }).start();
    
    const rumbleReverb = new Tone.Reverb({ decay: 6, wet: 0.6 });
    
    rumble.chain(rumbleFilter, rumbleReverb, this.masterVolume);
    
    this.effects.push(rumbleFilter, rumbleReverb);
    
    this.dysonSwarmLayer = {
      collectors,
      panners,
      laserSynths,
      laserPanners,
      thrumSynth,
      thrumFilter,
      rumble,
      rumbleFilter,
      loops: [],
      active: false
    };
  }
  
  async startPhase(phaseName) {
    if (!this.initialized) {
      await this.initialize();
    }
    
    this.currentPhase = phaseName;
    const config = this.phases[phaseName] || this.phases.early;
    
    console.log(`Starting audio phase: ${phaseName}`);
    
    // Stop any existing patterns
    this.stopAllPatterns();
    
    // Start appropriate layers based on phase
    switch(phaseName) {
      case 'early':
      case 'acceleration':
        this.playAmbientDrone(config);
        this.playTensionPattern(config);
        break;
        
      case 'countdown':
        this.playAmbientDrone(config);
        this.playTensionPattern(config);
        break;
        
      case 'execution':
        this.stopAmbientDrone();
        this.playHeartbeatPattern(config);
        break;
        
      case 'posthuman':
        this.playAmbientDrone(config);
        this.playCrystallinePattern(config);
        break;
        
      case 'cosmic':
        this.playCosmicAmbience(config);
        this.playCrystallinePattern(config);
        this.playDysonSwarmConstruction(config);
        break;
        
      case 'void':
        this.playCosmicAmbience(config);
        this.playVoidPattern(config);
        this.stopDysonSwarmConstruction();
        break;
    }
  }
  
  playAmbientDrone(config) {
    if (!this.ambientDrone) return;
    
    const { drone1, drone2, filter } = this.ambientDrone;
    
    // Adjust filter based on tension
    filter.frequency.rampTo(200 + (config.brightness * 600), 4);
    
    // Base frequencies for unsettling intervals
    const baseFreq = 60; // Low C
    const fifthFreq = baseFreq * 1.5; // Perfect fifth
    const minorThirdFreq = baseFreq * 1.2; // Minor third (adds tension)
    
    // Start drones
    drone1.triggerAttack(baseFreq, Tone.now(), 0.15 * (1 - config.tension * 0.5));
    
    Tone.Transport.scheduleOnce(() => {
      drone2.triggerAttack(minorThirdFreq, Tone.now(), 0.12 * (1 - config.tension * 0.5));
    }, '+0.5');
  }
  
  stopAmbientDrone() {
    if (!this.ambientDrone) return;
    
    const { drone1, drone2 } = this.ambientDrone;
    const now = Tone.now();
    
    drone1.triggerRelease(now);
    drone2.triggerRelease(now + 0.5);
  }
  
  playTensionPattern(config) {
    if (!this.tensionLayer) return;
    
    const { synth } = this.tensionLayer;
    
    // Dissonant chord progression
    const chords = [
      ['C2', 'Eb2', 'F#2'], // Diminished-ish
      ['Db2', 'E2', 'G2'],  // More tension
      ['D2', 'F2', 'Ab2'],  // Even more dissonance
      ['C2', 'Eb2', 'Gb2']  // Return to start
    ];
    
    const pattern = new Tone.Sequence((time, chord) => {
      synth.triggerAttackRelease(chord, '8n', time, 0.08 * config.tension);
    }, chords, `${Math.round(16 / config.tempo)}n`);
    
    pattern.start(0);
    this.tensionLayer.pattern = pattern;
    
    if (!Tone.Transport.state === 'started') {
      Tone.Transport.start();
    }
  }
  
  playHeartbeatPattern(config) {
    if (!this.heartbeatLayer) return;
    
    const { synth } = this.heartbeatLayer;
    
    // Heartbeat rhythm: DUB-dub... DUB-dub...
    const pattern = new Tone.Loop((time) => {
      // Strong beat
      synth.triggerAttackRelease('C1', '16n', time, 0.8);
      // Weak beat
      synth.triggerAttackRelease('C1', '16n', time + 0.15, 0.4);
    }, '1.5n');
    
    pattern.start(0);
    this.heartbeatLayer.loop = pattern;
    
    if (!Tone.Transport.state === 'started') {
      Tone.Transport.start();
    }
  }
  
  playCrystallinePattern(config) {
    if (!this.crystallineLayer) return;
    
    const { synth } = this.crystallineLayer;
    
    // Mathematical, alien patterns - Fibonacci-inspired timing
    const notes = ['C5', 'E5', 'G5', 'B5', 'D6', 'F#6', 'A6'];
    let noteIndex = 0;
    
    const pattern = new Tone.Loop((time) => {
      const note = notes[noteIndex % notes.length];
      synth.triggerAttack(note, time, 0.3 * config.brightness);
      
      // Fibonacci sequence for note selection
      noteIndex = (noteIndex + 3) % notes.length;
    }, '2n');
    
    pattern.start(0);
    this.crystallineLayer.pattern = pattern;
    
    if (!Tone.Transport.state === 'started') {
      Tone.Transport.start();
    }
  }
  
  playCosmicAmbience(config) {
    if (!this.cosmicLayer) return;
    
    const { noise, filter } = this.cosmicLayer;
    
    // Slowly modulating cosmic noise
    filter.frequency.value = 80 + (config.brightness * 120);
    noise.start();
    
    this.cosmicLayer.active = true;
  }
  
  playVoidPattern(config) {
    if (!this.crystallineLayer) return;
    
    const { synth } = this.crystallineLayer;
    
    // Sparse, lonely notes echoing in the void
    const notes = ['C4', 'G3', 'C3', 'E3'];
    let noteIndex = 0;
    
    const pattern = new Tone.Loop((time) => {
      const note = notes[noteIndex % notes.length];
      synth.triggerAttack(note, time, 0.15);
      noteIndex++;
    }, '4n');
    
    pattern.start(0);
    this.crystallineLayer.voidPattern = pattern;
    
    if (!Tone.Transport.state === 'started') {
      Tone.Transport.start();
    }
  }
  
  playDysonSwarmConstruction(config) {
    if (!this.dysonSwarmLayer || this.dysonSwarmLayer.active) return;
    
    const { collectors, panners, laserSynths, laserPanners, thrumSynth, rumble } = this.dysonSwarmLayer;
    
    // Start ambient rumble
    rumble.start();
    
    // Collector deployment pattern - collectors being launched in 3D space
    const collectorLoop = new Tone.Loop((time) => {
      const index = Math.floor(Math.random() * collectors.length);
      const collector = collectors[index];
      const panner = panners[index];
      
      // Random 3D position in spherical coordinates
      const theta = Math.random() * Math.PI * 2; // Azimuth
      const phi = Math.random() * Math.PI; // Elevation
      const distance = 5 + Math.random() * 10; // Distance from center
      
      // Convert to Cartesian coordinates
      const x = distance * Math.sin(phi) * Math.cos(theta);
      const y = distance * Math.sin(phi) * Math.sin(theta);
      const z = distance * Math.cos(phi);
      
      // Set panner position
      panner.positionX.value = x;
      panner.positionY.value = y;
      panner.positionZ.value = z;
      
      // Trigger collector deployment sound
      collector.triggerAttack(300 + (index * 50), time, 0.3);
      
    }, '1n'); // Every whole note
    
    collectorLoop.start(0);
    this.dysonSwarmLayer.loops.push(collectorLoop);
    
    // Laser welding pattern - rapid zaps from different positions
    const laserLoop = new Tone.Loop((time) => {
      const index = Math.floor(Math.random() * laserSynths.length);
      const laser = laserSynths[index];
      const panner = laserPanners[index];
      
      // Random position closer to listener (construction zone)
      const x = (Math.random() - 0.5) * 8;
      const y = (Math.random() - 0.5) * 8;
      const z = (Math.random() - 0.5) * 8;
      
      panner.positionX.value = x;
      panner.positionY.value = y;
      panner.positionZ.value = z;
      
      // Trigger laser sound
      laser.triggerAttack(time);
      
    }, '16n'); // Fast zaps
    
    laserLoop.start(0);
    this.dysonSwarmLayer.loops.push(laserLoop);
    
    // Energy thrum pattern - deep pulsing power transfer
    const thrumLoop = new Tone.Loop((time) => {
      thrumSynth.triggerAttackRelease('C1', '2n', time, 0.4);
    }, '2n');
    
    thrumLoop.start(0);
    this.dysonSwarmLayer.loops.push(thrumLoop);
    
    // Occasional larger collector deployment (lower frequency)
    const largeCollectorLoop = new Tone.Loop((time) => {
      const index = Math.floor(Math.random() * collectors.length);
      const collector = collectors[index];
      const panner = panners[index];
      
      // Further away for large collectors
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const distance = 15 + Math.random() * 20;
      
      const x = distance * Math.sin(phi) * Math.cos(theta);
      const y = distance * Math.sin(phi) * Math.sin(theta);
      const z = distance * Math.cos(phi);
      
      panner.positionX.value = x;
      panner.positionY.value = y;
      panner.positionZ.value = z;
      
      // Lower, more resonant sound for large collectors
      collector.triggerAttack(150, time, 0.5);
      
    }, '4n'); // Less frequent
    
    largeCollectorLoop.start(0);
    this.dysonSwarmLayer.loops.push(largeCollectorLoop);
    
    this.dysonSwarmLayer.active = true;
    
    if (!Tone.Transport.state === 'started') {
      Tone.Transport.start();
    }
  }
  
  stopDysonSwarmConstruction() {
    if (!this.dysonSwarmLayer || !this.dysonSwarmLayer.active) return;
    
    // Stop all construction loops
    this.dysonSwarmLayer.loops.forEach(loop => {
      loop.stop();
      loop.dispose();
    });
    this.dysonSwarmLayer.loops = [];
    
    // Stop rumble
    if (this.dysonSwarmLayer.rumble) {
      this.dysonSwarmLayer.rumble.stop();
    }
    
    this.dysonSwarmLayer.active = false;
  }
  
  stopAllPatterns() {
    // Stop tension layer
    if (this.tensionLayer?.pattern) {
      this.tensionLayer.pattern.stop();
      this.tensionLayer.pattern.dispose();
      this.tensionLayer.pattern = null;
    }
    
    // Stop heartbeat
    if (this.heartbeatLayer?.loop) {
      this.heartbeatLayer.loop.stop();
      this.heartbeatLayer.loop.dispose();
      this.heartbeatLayer.loop = null;
    }
    
    // Stop crystalline patterns
    if (this.crystallineLayer?.pattern) {
      this.crystallineLayer.pattern.stop();
      this.crystallineLayer.pattern.dispose();
      this.crystallineLayer.pattern = null;
    }
    
    if (this.crystallineLayer?.voidPattern) {
      this.crystallineLayer.voidPattern.stop();
      this.crystallineLayer.voidPattern.dispose();
      this.crystallineLayer.voidPattern = null;
    }
    
    // Stop cosmic ambience
    if (this.cosmicLayer?.active) {
      this.cosmicLayer.noise.stop();
      this.cosmicLayer.active = false;
    }
    
    // Stop Dyson Swarm construction
    if (this.dysonSwarmLayer?.active) {
      this.stopDysonSwarmConstruction();
    }
  }
  
  // Transition between phases with crossfade
  async transitionToPhase(newPhase, duration = 4) {
    if (!this.initialized) {
      await this.initialize();
    }
    
    // Fade out current phase
    this.masterVolume.volume.rampTo(-40, duration / 2);
    
    setTimeout(() => {
      this.startPhase(newPhase);
      // Fade in new phase
      this.masterVolume.volume.rampTo(-12, duration / 2);
    }, (duration / 2) * 1000);
  }
  
  // Create dramatic sting for key moments
  playSting(type = 'tension') {
    if (!this.initialized) return;
    
    const synth = new Tone.MembraneSynth().toDestination();
    
    switch(type) {
      case 'tension':
        synth.triggerAttackRelease('C1', '4n', Tone.now(), 0.8);
        break;
      case 'revelation':
        synth.triggerAttackRelease('C2', '2n', Tone.now(), 0.6);
        break;
      case 'doom':
        synth.triggerAttackRelease('C0', '1n', Tone.now(), 1.0);
        break;
    }
    
    setTimeout(() => synth.dispose(), 2000);
  }
  
  // Trigger individual spatialized construction event (for dramatic moments)
  triggerCollectorDeployment(position = null) {
    if (!this.dysonSwarmLayer || !this.initialized) return;
    
    const { collectors, panners } = this.dysonSwarmLayer;
    const index = Math.floor(Math.random() * collectors.length);
    const collector = collectors[index];
    const panner = panners[index];
    
    let audioPosition;
    if (position) {
      // Use provided position
      panner.positionX.value = position.x;
      panner.positionY.value = position.y;
      panner.positionZ.value = position.z;
      audioPosition = position;
    } else {
      // Random position
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const distance = 8 + Math.random() * 12;
      
      audioPosition = {
        x: distance * Math.sin(phi) * Math.cos(theta),
        y: distance * Math.sin(phi) * Math.sin(theta),
        z: distance * Math.cos(phi)
      };
      
      panner.positionX.value = audioPosition.x;
      panner.positionY.value = audioPosition.y;
      panner.positionZ.value = audioPosition.z;
    }
    
    collector.triggerAttack(250, Tone.now(), 0.5);
    
    // Sync with visual system
    if (this.visualSystem) {
      this.visualSystem.triggerCollectorDeploymentEffect(audioPosition);
    }
  }
  
  // Trigger laser welding burst
  triggerLaserBurst(count = 5) {
    if (!this.dysonSwarmLayer || !this.initialized) return;
    
    const { laserSynths, laserPanners } = this.dysonSwarmLayer;
    
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const index = Math.floor(Math.random() * laserSynths.length);
        const laser = laserSynths[index];
        const panner = laserPanners[index];
        
        // Random close position
        panner.positionX.value = (Math.random() - 0.5) * 6;
        panner.positionY.value = (Math.random() - 0.5) * 6;
        panner.positionZ.value = (Math.random() - 0.5) * 6;
        
        laser.triggerAttack(Tone.now());
      }, i * 50); // Stagger the burst
    }
    
    // Sync with visual system
    if (this.visualSystem) {
      this.visualSystem.triggerLaserBurstEffect();
    }
  }
  
  // Adjust master volume
  setVolume(db) {
    this.masterVolume.volume.rampTo(db, 1);
  }
  
  // Mute/unmute
  mute() {
    this.masterVolume.mute = true;
  }
  
  unmute() {
    this.masterVolume.mute = false;
  }
  
  // Clean up all audio
  dispose() {
    console.log('Disposing Singularity Audio');
    
    this.stopAllPatterns();
    
    // Stop drones
    if (this.ambientDrone) {
      this.stopAmbientDrone();
    }
    
    // Stop cosmic layer
    if (this.cosmicLayer?.active) {
      this.cosmicLayer.noise.stop();
    }
    
    // Dispose all synths
    this.synths.forEach(synth => {
      try {
        synth.dispose();
      } catch (e) {
        console.warn('Error disposing synth:', e);
      }
    });
    
    // Dispose all effects
    this.effects.forEach(effect => {
      try {
        effect.dispose();
      } catch (e) {
        console.warn('Error disposing effect:', e);
      }
    });
    
    // Stop transport
    Tone.Transport.stop();
    Tone.Transport.cancel();
    
    this.initialized = false;
  }
}
