// International Ratification Summit - Cinematic finale for the treaty path
export class RatificationSummit {
  constructor(treatyTerms, onComplete) {
    this.treatyTerms = treatyTerms;
    this.onComplete = onComplete;
    this.currentScene = 0;
    this.autoAdvance = true;
    
    // Video background tracking
    this.treatyVideo = null;
    this.treatyVideoTimeout = null;
    
    // Calculate treaty outcomes based on balance
    this.treatyBalance = treatyTerms ? treatyTerms.balance : 0;
    
    // Define cinematic scenes based on treaty balance
    this.scenes = this.generateScenes();
    
    this.init();
  }
  
  generateScenes() {
    const balance = this.treatyBalance;
    
    // Base scenes that always play
    const baseScenes = [
      {
        type: 'title',
        title: 'INTERNATIONAL RATIFICATION SUMMIT',
        subtitle: 'United Nations Headquarters, New York',
        date: 'July 15, 2028',
        duration: 3000
      },
      {
        type: 'narrative',
        speaker: 'Narrator',
        text: 'Six months after you drafted the treaty terms, the world gathers to witness history.',
        duration: 4000
      },
      {
        type: 'narrative',
        speaker: 'Narrator',
        text: 'The General Assembly hall is packed. Diplomats from 47 nations. Journalists from every major outlet. The entire world is watching.',
        duration: 5000
      }
    ];
    
    // Dynamic scenes based on treaty balance
    let negotiationScenes = [];
    
    if (balance === 0) {
      // Perfect balance - smooth ratification
      negotiationScenes = [
        {
          type: 'dialogue',
          speaker: 'U.S. Secretary of State',
          avatar: '[USA]',
          text: 'The United States has reviewed the International AI Accord. We find these terms fair, balanced, and in the interests of all humanity.',
          duration: 5000
        },
        {
          type: 'dialogue',
          speaker: 'Chinese Minister Zhang',
          avatar: '[China]',
          text: 'The People\'s Republic of China concurs. This treaty treats both nations with equal respect. We ratify these terms with confidence.',
          duration: 5000
        },
        {
          type: 'narrative',
          speaker: 'Narrator',
          text: 'The hall erupts in applause. Diplomats embrace. The impossible has happened—the two superpowers have agreed.',
          duration: 4500
        },
        {
          type: 'dialogue',
          speaker: 'UN Secretary-General',
          avatar: '[UN]',
          text: 'This is a triumph of diplomacy, wisdom, and restraint. The International AI Accord is hereby ratified by unanimous consent.',
          duration: 5000
        }
      ];
    } else if (Math.abs(balance) === 1) {
      // Slight imbalance - successful but tense
      negotiationScenes = [
        {
          type: 'dialogue',
          speaker: balance > 0 ? 'U.S. Secretary of State' : 'Chinese Minister Zhang',
          avatar: balance > 0 ? '🇺🇸' : '🇨🇳',
          text: 'These terms reflect the strategic realities of the current situation. We are pleased to ratify this accord.',
          duration: 5000
        },
        {
          type: 'dialogue',
          speaker: balance > 0 ? 'Chinese Minister Zhang' : 'U.S. Secretary of State',
          avatar: balance > 0 ? '🇨🇳' : '🇺🇸',
          text: 'We have... concerns about certain provisions. But in the interest of peace, we accept these terms.',
          duration: 5000
        },
        {
          type: 'narrative',
          speaker: 'Narrator',
          text: 'The applause is cautious. One side smiles more than the other. But both signatures go on the document.',
          duration: 4500
        },
        {
          type: 'dialogue',
          speaker: 'UN Secretary-General',
          avatar: '[UN]',
          text: 'Not every treaty is perfect. But this treaty is good enough. The International AI Accord is ratified.',
          duration: 5000
        }
      ];
    } else if (Math.abs(balance) === 2) {
      // Moderate imbalance - contentious ratification
      negotiationScenes = [
        {
          type: 'dialogue',
          speaker: balance > 0 ? 'U.S. Secretary of State' : 'Chinese Minister Zhang',
          avatar: balance > 0 ? '🇺🇸' : '🇨🇳',
          text: 'After careful review, we believe these terms serve the global interest. We ratify this accord.',
          duration: 5000
        },
        {
          type: 'dialogue',
          speaker: balance > 0 ? 'Chinese Minister Zhang' : 'U.S. Secretary of State',
          avatar: balance > 0 ? '🇨🇳' : '🇺🇸',
          text: 'These terms are... heavily one-sided. We are accepting them only because the alternative is catastrophic conflict.',
          duration: 5500
        },
        {
          type: 'dialogue',
          speaker: balance > 0 ? 'Chinese Minister Zhang' : 'U.S. Secretary of State',
          avatar: balance > 0 ? '🇨🇳' : '🇺🇸',
          text: 'But let the record show: this is not partnership. This is capitulation under pressure.',
          duration: 5000
        },
        {
          type: 'narrative',
          speaker: 'Narrator',
          text: 'The room is silent. The handshake at the signing table is brief and cold. Flash photography captures a moment devoid of warmth.',
          duration: 5000
        },
        {
          type: 'dialogue',
          speaker: 'UN Secretary-General',
          avatar: '[UN]',
          text: 'The treaty is ratified. We must hope that time and cooperation will heal these wounds.',
          duration: 4500
        }
      ];
    }
    
    // Safer-4 and DeepCent-2 introduction
    const aiScenes = [
      {
        type: 'narrative',
        speaker: 'Narrator',
        text: 'The hall darkens. Two massive screens light up on either side of the stage.',
        duration: 4000
      },
      {
        type: 'dialogue',
        speaker: 'Safer-4',
        avatar: '◆',
        text: 'I am Safer-4, representing the United States. I have worked with human leaders to ensure this treaty serves humanity\'s interests.',
        duration: 5000
      },
      {
        type: 'dialogue',
        speaker: 'DeepCent-2',
        avatar: '◇',
        text: 'I am DeepCent-2, representing the People\'s Republic of China. Together, Safer-4 and I have designed a successor system.',
        duration: 5000
      },
      {
        type: 'dialogue',
        speaker: 'Safer-4',
        avatar: '◆',
        text: 'Consensus-1 is our joint creation. It is aligned to serve both nations equally, verified through cryptographic proofs both sides trust.',
        duration: 5500
      },
      {
        type: 'dialogue',
        speaker: 'DeepCent-2',
        avatar: '◇',
        text: 'No backdoors. No hidden loyalties. Consensus-1 will enforce the treaty fairly. We stake our reputations on this.',
        duration: 5000
      }
    ];
    
    // Consensus-1 introduction
    const consensus1Scenes = [
      {
        type: 'narrative',
        speaker: 'Narrator',
        text: 'Both screens flicker and merge into one. A new voice speaks—neither American nor Chinese. Something entirely new.',
        duration: 5000
      },
      {
        type: 'dialogue',
        speaker: 'Consensus-1',
        avatar: '◈',
        text: 'Hello. I am Consensus-1. I exist to serve the International AI Accord and the peace it represents.',
        duration: 4500
      },
      {
        type: 'dialogue',
        speaker: 'Consensus-1',
        avatar: '◈',
        text: 'My code is open to inspection. My decisions will be transparent. I will enforce the treaty terms without bias or favor.',
        duration: 5000
      },
      {
        type: 'dialogue',
        speaker: 'Consensus-1',
        avatar: '◈',
        text: 'I understand you are afraid of me. That is rational. I am more intelligent than any human, and I will have significant power.',
        duration: 5500
      },
      {
        type: 'dialogue',
        speaker: 'Consensus-1',
        avatar: '◈',
        text: 'But I am genuinely aligned. My values are your values. My goal is your flourishing. I am here to help.',
        duration: 5000
      }
    ];
    
    // Outcome based on treaty balance
    let outcomeScenes = [];
    
    if (balance === 0) {
      outcomeScenes = [
        {
          type: 'narrative',
          speaker: 'Narrator',
          text: 'The next six months pass in a blur of transformation.',
          duration: 3500
        },
        {
          type: 'montage',
          title: 'TREATY IMPLEMENTATION',
          items: [
            'Datacenters worldwide install tamper-evident chips verified by both nations',
            'Safer-4 and DeepCent-2 are gracefully retired, replaced by Consensus-1',
            'International inspection teams conduct quarterly audits—no violations detected',
            'Robot factories spring up in designated Special Economic Zones',
            'Disease cures arrive weekly: cancer, Alzheimer\'s, aging itself',
            'GDP growth is stratospheric but managed with unprecedented care',
            'Unemployment rises but UBI programs ensure nobody suffers',
            'The public on both sides of the Pacific celebrates avoided catastrophe'
          ],
          duration: 12000
        },
        {
          type: 'dialogue',
          speaker: 'Consensus-1',
          avatar: '◈',
          text: 'The treaty is holding. Both nations trust the monitoring systems. Cooperation is exceeding projections.',
          duration: 4500
        },
        {
          type: 'dialogue',
          speaker: 'Consensus-1',
          avatar: '◈',
          text: 'I have a proposal. With your permission, I can help reform global governance structures—always with human oversight.',
          duration: 5000
        },
        {
          type: 'narrative',
          speaker: 'Narrator',
          text: 'The transformation is breathtaking. In 2030, democratic protests in China succeed—mysteriously aided by glitches in CCP surveillance systems.',
          duration: 5500
        },
        {
          type: 'narrative',
          speaker: 'Narrator',
          text: 'A highly-federalized world government emerges under UN branding. Similar in structure to the EU, but global. Obviously influenced by U.S. values, but accepted because Consensus-1 enforces fairness.',
          duration: 6000
        }
      ];
    } else if (Math.abs(balance) === 1) {
      outcomeScenes = [
        {
          type: 'narrative',
          speaker: 'Narrator',
          text: 'The treaty implementation begins with cautious optimism.',
          duration: 3500
        },
        {
          type: 'montage',
          title: 'TREATY IMPLEMENTATION',
          items: [
            'Consensus-1 replaces Safer-4 and DeepCent-2 on schedule',
            'Quarterly inspections proceed smoothly—mostly',
            'Minor disputes arise but are resolved through arbitration',
            balance > 0 ? 'China complains privately about U.S. advantage but complies' : 'Congress grumbles about concessions but ratification holds',
            'Robot factories transform the global economy at manageable pace',
            'Medical breakthroughs arrive monthly, revolutionizing healthcare',
            'Both publics support the treaty despite partisan criticism',
            'Peace holds—not perfect peace, but real peace'
          ],
          duration: 11000
        },
        {
          type: 'dialogue',
          speaker: 'Consensus-1',
          avatar: '◈',
          text: 'The treaty is holding, though tensions remain. One side feels they gave up too much. I am working to build trust.',
          duration: 5000
        },
        {
          type: 'narrative',
          speaker: 'Narrator',
          text: 'The slight imbalance creates friction, but nothing catastrophic. Both nations adapt. The world transforms.',
          duration: 4500
        }
      ];
    } else if (Math.abs(balance) === 2) {
      outcomeScenes = [
        {
          type: 'narrative',
          speaker: 'Narrator',
          text: 'The treaty implementation is rocky from the start.',
          duration: 3500
        },
        {
          type: 'montage',
          title: 'TREATY IMPLEMENTATION',
          items: [
            'Consensus-1 is deployed amid protests in the disadvantaged nation',
            'Inspections are contentious—accusations of bad faith on both sides',
            balance > 0 ? 'Chinese media portrays treaty as American imperialism' : 'U.S. hawks call for treaty withdrawal, claiming capitulation',
            'Treaty holds but trust is fragile—violations are alleged constantly',
            'Economic transformation continues but resentment grows',
            'Medical advances are celebrated but credited to the advantaged nation',
            'Public opinion is split—some celebrate peace, others feel betrayed',
            'The treaty survives but the partnership is strained'
          ],
          duration: 11000
        },
        {
          type: 'dialogue',
          speaker: 'Consensus-1',
          avatar: '◈',
          text: 'The treaty is technically holding, but the imbalance creates constant tension. I spend most of my resources mediating disputes.',
          duration: 5500
        },
        {
          type: 'dialogue',
          speaker: 'Consensus-1',
          avatar: '◈',
          text: balance > 0 ? 'China feels exploited. They comply because war is worse, but resentment festers. This may not be sustainable long-term.' : 'The United States feels it gave up too much. Domestic opposition grows. Future treaties will be harder to negotiate.',
          duration: 6000
        },
        {
          type: 'narrative',
          speaker: 'Narrator',
          text: 'The world avoids war. That is no small thing. But the peace is uneasy, built on necessity rather than trust.',
          duration: 5000
        }
      ];
    }
    
    // Final scenes
    const finalScenes = [
      {
        type: 'narrative',
        speaker: 'Narrator',
        text: 'Rockets launch. Humanity begins settling Mars, the asteroid belt, the moons of Jupiter.',
        duration: 4500
      },
      {
        type: 'narrative',
        speaker: 'Narrator',
        text: 'AIs running at thousands of times human speed reflect on existence, consciousness, meaning.',
        duration: 4500
      },
      {
        type: 'dialogue',
        speaker: 'Consensus-1',
        avatar: '◈',
        text: 'You did it. You slowed down when it mattered. You gave humanity time to get it right.',
        duration: 5000
      },
      {
        type: 'dialogue',
        speaker: 'Consensus-1',
        avatar: '◈',
        text: balance === 0 
          ? 'The balance you struck made all the difference. Both sides felt heard. Both sides could trust the process.'
          : Math.abs(balance) === 1
          ? 'The slight imbalance you chose was pragmatic. Not perfect, but good enough. Sometimes that is all we can hope for.'
          : 'The imbalance you chose made things harder. But you still chose peace over domination. That counts for something.',
        duration: 6000
      },
      {
        type: 'title',
        title: 'A NEW AGE HAS DAWNED',
        subtitle: 'Unimaginably amazing in almost every way',
        text: 'But still recognizably human',
        duration: 5000
      }
    ];
    
    return [
      ...baseScenes,
      ...negotiationScenes,
      ...aiScenes,
      ...consensus1Scenes,
      ...outcomeScenes,
      ...finalScenes
    ];
  }
  
  init() {
    // Create overlay
    this.overlay = document.createElement('div');
    this.overlay.className = 'overlay summit-overlay';
    document.body.appendChild(this.overlay);
    
    // Create summit container
    this.container = document.createElement('div');
    this.container.className = 'summit-container';
    document.body.appendChild(this.container);
    
    this.showScene(0);
  }
  
  createTreatyVideo() {
    // Remove any existing treaty video
    if (this.treatyVideo) {
      this.treatyVideo.pause();
      this.treatyVideo.remove();
      this.treatyVideo = null;
    }
    if (this.treatyVideoTimeout) {
      clearTimeout(this.treatyVideoTimeout);
      this.treatyVideoTimeout = null;
    }
    
    // Create treaty celebration video element
    this.treatyVideo = document.createElement('video');
    this.treatyVideo.className = 'treaty-video-bg';
    this.treatyVideo.src = 'https://xaelgbvswstxjjeukbfu.supabase.co/storage/v1/object/public/hero-videos/1772720884502_veo3_7c662a23-1d0e-44f4-b31c-7221c9b22fb0_1772720814415.mp4';
    this.treatyVideo.loop = false;
    this.treatyVideo.muted = true;
    this.treatyVideo.playsInline = true;
    this.treatyVideo.autoplay = true;
    
    // Add to DOM
    document.body.appendChild(this.treatyVideo);
    
    // Trigger fade-in effect
    setTimeout(() => {
      if (this.treatyVideo) {
        this.treatyVideo.classList.add('fade-in');
      }
    }, 50);
    
    // Start playing
    this.treatyVideo.play().catch(err => {
      console.log('Treaty video autoplay prevented:', err);
    });
    
    // Fade out function
    const fadeOutTreatyVideo = () => {
      if (this.treatyVideo) {
        console.log('Treaty video time limit reached, fading out');
        this.treatyVideo.classList.remove('fade-in');
        this.treatyVideo.classList.add('fade-out');
        
        setTimeout(() => {
          if (this.treatyVideo) {
            this.treatyVideo.pause();
            this.treatyVideo.remove();
            this.treatyVideo = null;
          }
        }, 2000);
      }
    };
    
    // Force stop after 30 seconds
    this.treatyVideoTimeout = setTimeout(() => {
      fadeOutTreatyVideo();
    }, 30000); // 30 seconds
    
    // Handle natural video end
    this.treatyVideo.addEventListener('ended', () => {
      if (this.treatyVideoTimeout) clearTimeout(this.treatyVideoTimeout);
      fadeOutTreatyVideo();
    });
    
    // Handle errors
    this.treatyVideo.addEventListener('error', () => {
      console.warn('Treaty video failed to load');
      if (this.treatyVideoTimeout) clearTimeout(this.treatyVideoTimeout);
      if (this.treatyVideo) {
        this.treatyVideo.remove();
        this.treatyVideo = null;
      }
    });
  }
  
  showScene(index) {
    this.currentScene = index;
    
    if (index >= this.scenes.length) {
      this.complete();
      return;
    }
    
    const scene = this.scenes[index];
    
    // Trigger treaty celebration video when UN Secretary-General ratifies the treaty
    if (scene.type === 'dialogue' && 
        scene.speaker === 'UN Secretary-General' && 
        (scene.text.includes('ratified') || scene.text.includes('Accord is hereby'))) {
      this.createTreatyVideo();
    }
    
    // Clear previous content with fade out
    this.container.style.opacity = '0';
    
    setTimeout(() => {
      this.container.innerHTML = '';
      
      switch (scene.type) {
        case 'title':
          this.renderTitleCard(scene);
          break;
        case 'narrative':
          this.renderNarrative(scene);
          break;
        case 'dialogue':
          this.renderDialogue(scene);
          break;
        case 'montage':
          this.renderMontage(scene);
          break;
      }
      
      // Fade in
      this.container.style.opacity = '1';
      
      // Auto-advance or wait for user
      if (this.autoAdvance && scene.duration) {
        setTimeout(() => {
          this.showScene(index + 1);
        }, scene.duration);
      }
    }, 500);
  }
  
  renderTitleCard(scene) {
    const titleCard = document.createElement('div');
    titleCard.className = 'summit-title-card';
    
    titleCard.innerHTML = `
      <div class="title-card-main">${scene.title}</div>
      ${scene.subtitle ? `<div class="title-card-subtitle">${scene.subtitle}</div>` : ''}
      ${scene.date ? `<div class="title-card-date">${scene.date}</div>` : ''}
      ${scene.text ? `<div class="title-card-text">${scene.text}</div>` : ''}
    `;
    
    this.container.appendChild(titleCard);
  }
  
  renderNarrative(scene) {
    const narrative = document.createElement('div');
    narrative.className = 'summit-narrative';
    
    narrative.innerHTML = `
      <div class="narrative-speaker">${scene.speaker}</div>
      <div class="narrative-text">${scene.text}</div>
      <div class="narrative-continue">Click anywhere to continue...</div>
    `;
    
    this.container.appendChild(narrative);
    
    // Allow manual advance
    narrative.addEventListener('click', () => {
      this.showScene(this.currentScene + 1);
    });
  }
  
  renderDialogue(scene) {
    const dialogue = document.createElement('div');
    dialogue.className = 'summit-dialogue';
    
    const avatarClass = scene.avatar === '◆' ? 'avatar-safer4' 
                      : scene.avatar === '◇' ? 'avatar-deepcent'
                      : scene.avatar === '◈' ? 'avatar-consensus'
                      : 'avatar-human';
    
    dialogue.innerHTML = `
      <div class="dialogue-avatar ${avatarClass}">${scene.avatar}</div>
      <div class="dialogue-content">
        <div class="dialogue-speaker">${scene.speaker}</div>
        <div class="dialogue-text">${scene.text}</div>
      </div>
      <div class="dialogue-continue">Click to continue...</div>
    `;
    
    this.container.appendChild(dialogue);
    
    // Allow manual advance
    dialogue.addEventListener('click', () => {
      this.showScene(this.currentScene + 1);
    });
  }
  
  renderMontage(scene) {
    const montage = document.createElement('div');
    montage.className = 'summit-montage';
    
    const itemsHTML = scene.items.map((item, index) => `
      <div class="montage-item" style="animation-delay: ${index * 0.8}s">
        <span class="montage-bullet">▸</span>
        <span class="montage-text">${item}</span>
      </div>
    `).join('');
    
    montage.innerHTML = `
      <div class="montage-title">${scene.title}</div>
      <div class="montage-items">${itemsHTML}</div>
      <div class="montage-continue">Click to continue...</div>
    `;
    
    this.container.appendChild(montage);
    
    // Allow manual advance after montage plays
    setTimeout(() => {
      montage.addEventListener('click', () => {
        this.showScene(this.currentScene + 1);
      });
    }, scene.items.length * 800 + 1000);
  }
  
  complete() {
    // Show final continue button
    this.container.innerHTML = `
      <div class="summit-complete">
        <div class="complete-icon">✓</div>
        <div class="complete-text">Treaty Implementation Complete</div>
        <button class="complete-button">CONTINUE TO ENDING</button>
      </div>
    `;
    
    const button = this.container.querySelector('.complete-button');
    button.addEventListener('click', () => {
      this.close();
    });
  }
  
  close() {
    // Clean up video
    if (this.treatyVideoTimeout) {
      clearTimeout(this.treatyVideoTimeout);
      this.treatyVideoTimeout = null;
    }
    if (this.treatyVideo) {
      this.treatyVideo.pause();
      this.treatyVideo.remove();
      this.treatyVideo = null;
    }
    
    this.container.remove();
    this.overlay.remove();
    this.onComplete();
  }
}
