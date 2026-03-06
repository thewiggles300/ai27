import { GameScene } from './GameScene.js';
import { NarrativeSystem } from './NarrativeSystem.js';
import { UISystem } from './UISystem.js';
import { AudioVisualizer } from './AudioVisualizer.js';
import { FuturisticBackground } from './FuturisticBackground.js';
import { AudioSettings } from './AudioSettings.js';
import { getTextToSpeech } from './TextToSpeechSystem.js';

class Game {
  constructor() {
    this.scene = new GameScene();
    
    // Initialize futuristic 3D background
    this.background = new FuturisticBackground();
    this.background.initialize();
    
    // Create narrative system with callbacks
    this.narrative = new NarrativeSystem(
      (event, index) => this.onEventReady(event, index),
      (actIndex) => this.onActChange(actIndex),
      (ending) => this.onGameEnd(ending)
    );
    
    this.ui = new UISystem(this.narrative, this.scene, this.background);
    
    this.lastTime = performance.now();
    this.running = false;
    
    // Initialize background music
    this.initBackgroundMusic();
    
    // Initialize audio visualizer
    this.audioVisualizer = null;
    
    // Initialize audio settings panel
    const tts = getTextToSpeech();
    this.audioSettings = new AudioSettings(tts, this.bgMusic, this.audioVisualizer);
    
    // Add audio settings toggle button
    const toggleButton = this.audioSettings.createToggleButton();
    document.body.appendChild(toggleButton);
    
    // Show title screen
    this.ui.showTitleScreen(() => this.start());
  }
  
  initBackgroundMusic() {
    // Create playlist of background music
    this.playlist = [
      'https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1772717480706_Untitled.mp3',
      'https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1772717480706_Untitled.mp3',
      'https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1772717656153_Untitled%20(2).mp3',
      'https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1772717734699_Untitled%20(3).mp3',
      'https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1772717795472_Untitled%20(4).mp3',
      'https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1772717795472_Untitled%20(4).mp3'
    ];
    
    // Initialize shuffle system
    this.shuffleQueue = [];
    this.lastPlayedTrack = null;
    this.generateShuffleQueue();
    
    // Start with first track from shuffled queue
    this.bgMusic = new Audio(this.shuffleQueue[0]);
    this.bgMusic.volume = 0.4; // Set to 40% volume so it doesn't overpower dialogue/effects
    
    // When a track ends, play the next one
    this.bgMusic.addEventListener('ended', () => {
      this.playNextTrack();
    });
    
    // Create audio visualizer
    this.audioVisualizer = new AudioVisualizer(this.bgMusic);
    
    // Try to start music immediately (will work if user has interacted)
    const playPromise = this.bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay was prevented, will try again on first user interaction
        console.log('Background music will start on first user interaction');
      });
    }
  }
  
  // Fisher-Yates shuffle algorithm for true randomization
  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }
  
  // Generate a shuffled queue ensuring no immediate repeats
  generateShuffleQueue() {
    let shuffled = this.shuffleArray(this.playlist);
    
    // If the first song in the new queue matches the last played track, swap it
    if (this.lastPlayedTrack !== null && shuffled[0] === this.lastPlayedTrack) {
      // Swap first with a random position (not first)
      if (shuffled.length > 1) {
        const randomIndex = Math.floor(Math.random() * (shuffled.length - 1)) + 1;
        [shuffled[0], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[0]];
      }
    }
    
    this.shuffleQueue = shuffled;
    this.queueIndex = 0;
  }
  
  playNextTrack() {
    // Move to next track in queue
    this.queueIndex++;
    
    // If we've played all tracks in the queue, generate a new shuffled queue
    if (this.queueIndex >= this.shuffleQueue.length) {
      this.lastPlayedTrack = this.shuffleQueue[this.shuffleQueue.length - 1];
      this.generateShuffleQueue();
    }
    
    // Load and play next track
    const nextTrack = this.shuffleQueue[this.queueIndex];
    this.bgMusic.src = nextTrack;
    this.bgMusic.play().catch(err => {
      console.log('Error playing next track:', err);
    });
  }
  
  startVisualizer() {
    if (this.audioVisualizer) {
      this.audioVisualizer.start();
    }
  }
  
  stopVisualizer() {
    if (this.audioVisualizer) {
      this.audioVisualizer.stop();
    }
  }
  
  start() {
    this.running = true;
    this.narrative.start();
    
    // Ensure background music is playing when game starts
    if (this.bgMusic.paused) {
      this.bgMusic.play().catch(err => {
        console.log('Background music playback delayed:', err);
      });
    }
    
    this.animate();
  }
  
  onEventReady(event, index) {
    console.log(`Event ${index}: ${event.subject}`);
    this.ui.showEventNotification(event);
  }
  
  onActChange(actIndex) {
    console.log(`Transitioning to act ${actIndex}`);
    this.ui.showActTransition(actIndex);
  }
  
  onGameEnd(ending) {
    console.log(`Game ended: ${ending.title}`);
    this.ui.showEnding(ending);
    this.running = false;
  }
  
  animate() {
    if (!this.running) return;
    
    requestAnimationFrame(() => this.animate());
    
    const currentTime = performance.now();
    const deltaTime = (currentTime - this.lastTime) / 1000;
    this.lastTime = currentTime;
    
    this.scene.update(deltaTime);
    this.scene.render();
  }
}

// Check for saved player name
const savedName = localStorage.getItem('ai2027_player_name');
if (savedName) {
  window.playerName = savedName;
}

// Start the game and make it globally accessible
window.game = new Game();

// Debug helpers
console.log('%c🎮 AI 2027 - Debug Commands', 'color: #4fc3f7; font-size: 16px; font-weight: bold;');
console.log('%cUnlock all timelines for testing:', 'color: #00ffaa; font-weight: bold;');
console.log('  window.game.ui.unlockAllTimelines()');
console.log('%cView unlocked timelines:', 'color: #00ffaa; font-weight: bold;');
console.log('  window.game.ui.getUnlockedTimelines()');
console.log('%cReset player name:', 'color: #00ffaa; font-weight: bold;');
console.log('  localStorage.removeItem("ai2027_player_name"); location.reload()');

// Ensure background music and audio visualizer start on any user interaction
document.addEventListener('click', () => {
  if (window.game && window.game.bgMusic && window.game.bgMusic.paused) {
    window.game.bgMusic.play().catch(() => {});
  }
  
  // Initialize audio visualizer on first interaction
  if (window.game && window.game.audioVisualizer) {
    window.game.audioVisualizer.initialize();
  }
}, { once: true });
