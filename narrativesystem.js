import { EVENTS, ENDINGS } from './config.js';

export class NarrativeSystem {
  constructor(onEventReady, onActChange, onGameEnd) {
    this.onEventReady = onEventReady;
    this.onActChange = onActChange;
    this.onGameEnd = onGameEnd;
    
    this.currentAct = 0;
    this.currentEventIndex = 0;
    this.alignmentScore = 0; // Negative = cautious, Positive = accelerate
    this.choices = [];
    this.currentBranch = null; // Track which branch we're on: 'slowdown', 'race', or null
    
    this.eventsPerAct = EVENTS.filter(e => e.act === 0).length;
  }
  
  start() {
    // Trigger Act 1 intro before showing first event
    if (this.onActChange) {
      this.onActChange(0);
      // Delay first event to let Act 1 video play and fade (8s video + 1s fade = 9s total)
      setTimeout(() => {
        this.showNextEvent();
      }, 9000);
    } else {
      this.showNextEvent();
    }
  }
  
  showNextEvent() {
    // Find the next event that matches our current branch (or has no branch requirement)
    let nextEvent = null;
    let searchIndex = this.currentEventIndex;
    
    while (searchIndex < EVENTS.length) {
      const event = EVENTS[searchIndex];
      
      // Event matches if it has no branch requirement, or if it matches our current branch
      if (!event.branch || event.branch === this.currentBranch) {
        nextEvent = event;
        this.currentEventIndex = searchIndex;
        break;
      }
      
      searchIndex++;
    }
    
    // If no more events in our branch, end the game
    if (!nextEvent) {
      this.endGame();
      return;
    }
    
    // Check if we've moved to a new act
    if (nextEvent.act > this.currentAct) {
      this.currentAct = nextEvent.act;
      this.onActChange(this.currentAct);
      
      // Delay event to let act transition happen
      setTimeout(() => {
        this.onEventReady(nextEvent, this.currentEventIndex);
      }, 3000);
    } else {
      // Show event after a brief delay for pacing
      setTimeout(() => {
        this.onEventReady(nextEvent, this.currentEventIndex);
      }, 2000);
    }
  }
  
  makeChoice(choiceIndex) {
    const event = EVENTS[this.currentEventIndex];
    const choice = event.choices[choiceIndex];
    
    // Check if this choice sets a branch
    if (choice.branch) {
      this.currentBranch = choice.branch;
      console.log(`Branch selected: ${this.currentBranch}`);
    }
    
    // Track choice
    this.choices.push({
      eventIndex: this.currentEventIndex,
      choiceIndex: choiceIndex,
      text: choice.text,
      align: choice.align,
      branch: choice.branch || null
    });
    
    // Update alignment score
    if (choice.align === 'cautious') {
      this.alignmentScore -= choice.weight;
    } else {
      this.alignmentScore += choice.weight;
    }
    
    console.log(`Choice made: ${choice.align} (weight: ${choice.weight})`);
    console.log(`Current alignment score: ${this.alignmentScore}`);
    
    // Move to next event
    this.currentEventIndex++;
    this.showNextEvent();
  }
  
  endGame() {
    // Determine ending based on the branch we ended up on
    // If no branch was set (shouldn't happen), fall back to alignment score
    let ending;
    
    if (this.currentBranch === 'slowdown') {
      ending = ENDINGS.cautious;
    } else if (this.currentBranch === 'race') {
      ending = ENDINGS.accelerate;
    } else {
      // Fallback to score-based
      ending = this.alignmentScore < 0 ? ENDINGS.cautious : ENDINGS.accelerate;
    }
    
    console.log(`Game ended on branch: ${this.currentBranch}`);
    console.log(`Final alignment score: ${this.alignmentScore}`);
    console.log(`Ending: ${ending.title}`);
    
    this.onGameEnd(ending);
  }
  
  getProgress() {
    return {
      act: this.currentAct,
      event: this.currentEventIndex,
      total: EVENTS.length,
      percentage: Math.round((this.currentEventIndex / EVENTS.length) * 100)
    };
  }
}
