// Audio Settings Panel - Volume controls for TTS and background music

export class AudioSettings {
  constructor(tts, bgMusic, audioVisualizer) {
    this.tts = tts;
    this.bgMusic = bgMusic;
    this.audioVisualizer = audioVisualizer;
    this.panel = null;
    this.isOpen = false;
    
    // Load saved settings
    this.loadSettings();
    
    // Apply initial volumes
    this.applyVolumes();
  }
  
  loadSettings() {
    const saved = localStorage.getItem('ai2027_audio_settings');
    if (saved) {
      const settings = JSON.parse(saved);
      this.ttsVolume = settings.ttsVolume ?? 0.8;
      this.musicVolume = settings.musicVolume ?? 0.4;
    } else {
      this.ttsVolume = 0.8;
      this.musicVolume = 0.4;
    }
  }
  
  saveSettings() {
    localStorage.setItem('ai2027_audio_settings', JSON.stringify({
      ttsVolume: this.ttsVolume,
      musicVolume: this.musicVolume
    }));
  }
  
  applyVolumes() {
    if (this.tts) {
      this.tts.volume = this.ttsVolume;
    }
    if (this.bgMusic) {
      this.bgMusic.volume = this.musicVolume;
    }
  }
  
  createToggleButton() {
    const button = document.createElement('button');
    button.className = 'audio-settings-toggle';
    button.title = 'Audio Settings';
    button.innerHTML = `
      <span class="settings-icon">🔊</span>
      <span class="settings-label">Audio</span>
    `;
    
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggle();
    });
    
    return button;
  }
  
  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }
  
  open() {
    if (this.isOpen) return;
    
    // Create panel
    this.panel = document.createElement('div');
    this.panel.className = 'audio-settings-panel';
    this.panel.innerHTML = `
      <div class="audio-settings-header">
        <div class="audio-settings-title">Audio Settings</div>
        <button class="audio-settings-close" title="Close">×</button>
      </div>
      
      <div class="audio-settings-content">
        <div class="audio-setting-group">
          <div class="audio-setting-label">
            <span class="setting-icon">🎙️</span>
            <span class="setting-name">Voice Narration</span>
            <span class="setting-value" id="tts-volume-value">${Math.round(this.ttsVolume * 100)}%</span>
          </div>
          <div class="audio-setting-control">
            <input 
              type="range" 
              class="audio-slider" 
              id="tts-volume-slider"
              min="0" 
              max="100" 
              value="${this.ttsVolume * 100}"
            />
            <div class="volume-markers">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
          <button class="test-button" id="test-tts">Test Voice</button>
        </div>
        
        <div class="audio-setting-group">
          <div class="audio-setting-label">
            <span class="setting-icon">🎵</span>
            <span class="setting-name">Background Music</span>
            <span class="setting-value" id="music-volume-value">${Math.round(this.musicVolume * 100)}%</span>
          </div>
          <div class="audio-setting-control">
            <input 
              type="range" 
              class="audio-slider" 
              id="music-volume-slider"
              min="0" 
              max="100" 
              value="${this.musicVolume * 100}"
            />
            <div class="volume-markers">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
          <div class="music-status">
            <span class="status-label">Status:</span>
            <span class="status-value" id="music-status">${this.bgMusic && !this.bgMusic.paused ? 'Playing' : 'Paused'}</span>
          </div>
        </div>
      </div>
      
      <div class="audio-settings-footer">
        <div class="settings-note">Settings are automatically saved</div>
      </div>
    `;
    
    document.body.appendChild(this.panel);
    this.isOpen = true;
    
    // Add event listeners
    this.setupEventListeners();
    
    // Animate in
    requestAnimationFrame(() => {
      this.panel.classList.add('open');
    });
  }
  
  setupEventListeners() {
    // Close button
    const closeBtn = this.panel.querySelector('.audio-settings-close');
    closeBtn.addEventListener('click', () => this.close());
    
    // TTS volume slider
    const ttsSlider = this.panel.querySelector('#tts-volume-slider');
    const ttsValue = this.panel.querySelector('#tts-volume-value');
    
    ttsSlider.addEventListener('input', (e) => {
      const value = e.target.value / 100;
      this.ttsVolume = value;
      ttsValue.textContent = `${Math.round(value * 100)}%`;
      this.applyVolumes();
      this.saveSettings();
    });
    
    // Music volume slider
    const musicSlider = this.panel.querySelector('#music-volume-slider');
    const musicValue = this.panel.querySelector('#music-volume-value');
    const musicStatus = this.panel.querySelector('#music-status');
    
    musicSlider.addEventListener('input', (e) => {
      const value = e.target.value / 100;
      this.musicVolume = value;
      musicValue.textContent = `${Math.round(value * 100)}%`;
      this.applyVolumes();
      this.saveSettings();
      
      // Update status
      if (this.bgMusic) {
        musicStatus.textContent = this.bgMusic.paused ? 'Paused' : 'Playing';
      }
    });
    
    // Test TTS button
    const testBtn = this.panel.querySelector('#test-tts');
    testBtn.addEventListener('click', () => {
      if (this.tts) {
        this.tts.speak('This is a test of the voice narration system. Volume is currently set to ' + Math.round(this.ttsVolume * 100) + ' percent.', 'narrator');
      }
    });
    
    // Click outside to close
    setTimeout(() => {
      document.addEventListener('click', this.handleOutsideClick);
    }, 100);
  }
  
  handleOutsideClick = (e) => {
    if (this.panel && !this.panel.contains(e.target)) {
      const toggleBtn = document.querySelector('.audio-settings-toggle');
      if (!toggleBtn || !toggleBtn.contains(e.target)) {
        this.close();
      }
    }
  }
  
  close() {
    if (!this.isOpen) return;
    
    if (this.panel) {
      this.panel.classList.remove('open');
      
      setTimeout(() => {
        if (this.panel) {
          this.panel.remove();
          this.panel = null;
        }
      }, 300);
    }
    
    this.isOpen = false;
    document.removeEventListener('click', this.handleOutsideClick);
  }
  
  dispose() {
    this.close();
  }
}
