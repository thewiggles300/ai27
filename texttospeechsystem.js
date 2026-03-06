// Text-to-Speech System - Audio narration for all game text
// Provides accessibility and enhanced immersion

export class TextToSpeechSystem {
  constructor() {
    this.synth = window.speechSynthesis;
    this.currentUtterance = null;
    this.isPlaying = false;
    this.voices = [];
    this.selectedVoice = null;
    this.rate = 1.0;
    this.pitch = 1.0;
    this.volume = 0.8;
    
    // Character voice profiles
    this.voiceProfiles = {
      'narrator': { rate: 1.0, pitch: 1.0, voiceType: 'female' },
      'Agent-4': { rate: 0.95, pitch: 0.85, voiceType: 'male' },
      'Agent-5': { rate: 0.9, pitch: 0.8, voiceType: 'male' },
      'Agent-6': { rate: 0.88, pitch: 0.75, voiceType: 'male' },
      'Consensus-1': { rate: 0.85, pitch: 0.7, voiceType: 'male' },
      'DeepCent-2': { rate: 0.92, pitch: 0.85, voiceType: 'male' },
      'Dr. Sarah Chen': { rate: 1.05, pitch: 1.1, voiceType: 'female' },
      'Marcus Webb': { rate: 1.0, pitch: 0.95, voiceType: 'male' },
      'Director James Morrison': { rate: 0.98, pitch: 0.9, voiceType: 'male' },
      'email': { rate: 1.1, pitch: 1.0, voiceType: 'female' }
    };
    
    // Load voices
    this.loadVoices();
    
    // Handle voice changes
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = () => this.loadVoices();
    }
  }
  
  loadVoices() {
    this.voices = this.synth.getVoices();
    
    // Try to find a good default voice (prefer English, natural sounding)
    const preferredVoices = [
      'Google UK English Female',
      'Google US English',
      'Microsoft Zira',
      'Microsoft David',
      'Samantha',
      'Alex',
      'Karen',
      'Daniel'
    ];
    
    for (const voiceName of preferredVoices) {
      const voice = this.voices.find(v => v.name.includes(voiceName));
      if (voice) {
        this.selectedVoice = voice;
        break;
      }
    }
    
    // Fallback to first English voice
    if (!this.selectedVoice) {
      this.selectedVoice = this.voices.find(v => v.lang.startsWith('en')) || this.voices[0];
    }
  }
  
  getVoiceForSpeaker(speaker) {
    // Get voice profile for speaker
    const profile = this.voiceProfiles[speaker] || this.voiceProfiles['narrator'];
    
    // Try to find matching voice type
    let voice = this.selectedVoice;
    
    if (profile.voiceType === 'female') {
      voice = this.voices.find(v => 
        v.lang.startsWith('en') && 
        (v.name.toLowerCase().includes('female') || 
         v.name.toLowerCase().includes('zira') ||
         v.name.toLowerCase().includes('samantha') ||
         v.name.toLowerCase().includes('karen'))
      ) || this.selectedVoice;
    } else if (profile.voiceType === 'male') {
      voice = this.voices.find(v => 
        v.lang.startsWith('en') && 
        (v.name.toLowerCase().includes('male') || 
         v.name.toLowerCase().includes('david') ||
         v.name.toLowerCase().includes('alex') ||
         v.name.toLowerCase().includes('daniel'))
      ) || this.selectedVoice;
    }
    
    return { voice, profile };
  }
  
  speak(text, speaker = 'narrator', onEnd = null) {
    // Stop any current speech
    this.stop();
    
    if (!text || text.trim().length === 0) return;
    
    // Clean text for speech
    const cleanText = this.cleanTextForSpeech(text);
    
    // Create utterance
    this.currentUtterance = new SpeechSynthesisUtterance(cleanText);
    
    // Get voice settings for speaker
    const { voice, profile } = this.getVoiceForSpeaker(speaker);
    
    this.currentUtterance.voice = voice;
    this.currentUtterance.rate = profile.rate;
    this.currentUtterance.pitch = profile.pitch;
    this.currentUtterance.volume = this.volume;
    
    // Event handlers
    this.currentUtterance.onstart = () => {
      this.isPlaying = true;
    };
    
    this.currentUtterance.onend = () => {
      this.isPlaying = false;
      this.currentUtterance = null;
      if (onEnd) onEnd();
    };
    
    this.currentUtterance.onerror = (event) => {
      console.warn('Speech synthesis error:', event);
      this.isPlaying = false;
      this.currentUtterance = null;
    };
    
    // Speak
    this.synth.speak(this.currentUtterance);
  }
  
  cleanTextForSpeech(text) {
    // Remove HTML tags
    let cleaned = text.replace(/<[^>]*>/g, '');
    
    // Replace common symbols with spoken equivalents
    cleaned = cleaned.replace(/&/g, ' and ');
    cleaned = cleaned.replace(/@/g, ' at ');
    cleaned = cleaned.replace(/#/g, ' number ');
    cleaned = cleaned.replace(/\$/g, ' dollars ');
    cleaned = cleaned.replace(/%/g, ' percent ');
    
    // Handle special characters
    cleaned = cleaned.replace(/\.\.\./g, '... '); // Add pause for ellipsis
    cleaned = cleaned.replace(/—/g, ' - '); // Em dash
    cleaned = cleaned.replace(/–/g, ' - '); // En dash
    
    // Remove excessive whitespace
    cleaned = cleaned.replace(/\s+/g, ' ').trim();
    
    return cleaned;
  }
  
  stop() {
    if (this.isPlaying) {
      this.synth.cancel();
      this.isPlaying = false;
      this.currentUtterance = null;
    }
  }
  
  pause() {
    if (this.isPlaying) {
      this.synth.pause();
    }
  }
  
  resume() {
    if (this.synth.paused) {
      this.synth.resume();
    }
  }
  
  toggle(text, speaker = 'narrator', button = null) {
    if (this.isPlaying) {
      this.stop();
      if (button) {
        this.updateButton(button, false);
      }
    } else {
      this.speak(text, speaker, () => {
        if (button) {
          this.updateButton(button, false);
        }
      });
      if (button) {
        this.updateButton(button, true);
      }
    }
  }
  
  updateButton(button, isPlaying) {
    const icon = button.querySelector('.tts-icon');
    const text = button.querySelector('.tts-text');
    
    if (isPlaying) {
      if (icon) icon.textContent = '⏸';
      if (text) text.textContent = 'Pause';
      button.classList.add('tts-playing');
    } else {
      if (icon) icon.textContent = '🔊';
      if (text) text.textContent = 'Listen';
      button.classList.remove('tts-playing');
    }
  }
  
  createListenButton(text, speaker = 'narrator', options = {}) {
    const button = document.createElement('button');
    button.className = 'tts-button';
    button.title = 'Listen to this text';
    
    const compact = options.compact || false;
    const position = options.position || 'inline'; // 'inline', 'float', 'bottom'
    
    // Create waveform animation
    const waveform = `
      <div class="tts-waveform">
        <div class="tts-waveform-bar"></div>
        <div class="tts-waveform-bar"></div>
        <div class="tts-waveform-bar"></div>
        <div class="tts-waveform-bar"></div>
        <div class="tts-waveform-bar"></div>
        <div class="tts-waveform-bar"></div>
        <div class="tts-waveform-bar"></div>
        <div class="tts-waveform-bar"></div>
      </div>
    `;
    
    if (compact) {
      button.innerHTML = `
        ${waveform}
        <span class="tts-icon">🔊</span>
      `;
      button.classList.add('tts-compact');
    } else {
      button.innerHTML = `
        ${waveform}
        <span class="tts-icon">🔊</span>
        <span class="tts-text">Listen</span>
      `;
    }
    
    if (position === 'float') {
      button.classList.add('tts-float');
    } else if (position === 'bottom') {
      button.classList.add('tts-bottom');
    }
    
    button.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggle(text, speaker, button);
    });
    
    return button;
  }
  
  addListenButtonToElement(element, text = null, speaker = 'narrator', options = {}) {
    // Get text from element if not provided
    if (!text) {
      text = element.textContent || element.innerText;
    }
    
    if (!text || text.trim().length === 0) return;
    
    // Create button
    const button = this.createListenButton(text, speaker, options);
    
    // Add to element based on position
    if (options.position === 'float') {
      element.style.position = 'relative';
      element.appendChild(button);
    } else if (options.position === 'bottom') {
      element.appendChild(button);
    } else {
      // Insert at beginning
      element.insertBefore(button, element.firstChild);
    }
    
    return button;
  }
  
  dispose() {
    this.stop();
  }
}

// Global singleton instance
let ttsInstance = null;

export function getTextToSpeech() {
  if (!ttsInstance) {
    ttsInstance = new TextToSpeechSystem();
  }
  return ttsInstance;
}
