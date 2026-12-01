// RAVION creator campaign (D:\ecco\Ravion Creator Campaign.pptx), word for word. A deck edit is a one-line change here.
// World colours come from the deck's own Phase 2 image tags.

export const worlds = [
  { id: 'fashion', name: 'Fashion', color: '#FF2E9A' },
  { id: 'gaming', name: 'Gaming', color: '#3D7BFF' },
  { id: 'sports', name: 'Sports & Fitness', color: '#FFD400' },
  { id: 'music', name: 'Music', color: '#9B4DFF' },
  { id: 'travel', name: 'Travel', color: '#00D4C7' },
];

// deck 4: one example per world (deck order: gamer, fitness, musician, fashion, travel)
export const insight = {
  gaming: 'A gamer can break a streaming record.',
  sports: 'A fitness enthusiast can push their personal best.',
  music: 'A musician can create something unexpected.',
  fashion: 'A fashion creator can push creative boundaries.',
  travel: 'A travel creator can take their community somewhere new.',
};

export const phases = [
  { n: 'Phase 01', title: 'The Unleash Kit', note: 'PR Kit/Invite to the creators' },
  { n: 'Phase 02', title: 'Unleash Your Best', note: 'Creator Challenges for Social' },
  { n: 'Phase 03', title: 'Unleash Your Tribe', note: 'Creator + UGC activity' },
  { n: 'Phase 04', title: 'The Big Unleash', note: 'The big live event where everyone comes together' },
];

// deck 11
export const installations = {
  fashion: 'Build a life-size outfit entirely out of Ravion cans.',
  gaming: 'Build a giant gaming console using Ravion cans.',
  sports: 'Build an oversized sporting trophy or piece of sporting equipment.',
  music: 'Build a giant musical instrument.',
  travel: 'Build a landmark or iconic travel destination.',
};

// deck 15
export const anthemSteps = [
  { n: 'Step 1', title: 'Create the anthem', line: 'Five creators record distinctive sounds from their categories. A music producer samples, layers and remixes them with Ravion’s signature sounds to create the official anthem.' },
  { n: 'Step 2', title: 'Drop the anthem', line: 'The track launches across social media with a challenge inviting audiences to use the audio and create their own high-energy content.' },
  { n: 'Step 3', title: 'Add your beat', line: 'Audiences interpret the anthem through their own worlds: fashion transitions, gaming montages, sporting moments, music performances and travel edits.' },
];

// deck 16: the sound worlds the deck lists, plus the three brand sounds. `play` names the synth in sound.js.
export const soundWorlds = [
  { world: 'gaming', name: 'Gaming', sounds: [['Mechanical keyboard clicks', 'keys'], ['Mouse clicks', 'mouse'], ['Controller button taps', 'pad'], ['Game start and level-up sounds', 'levelUp'], ['Victory sound effects', 'victory']] },
  { world: 'fashion', name: 'Fashion', sounds: [['Scissors snipping fabric', 'snip'], ['Sewing machine rhythm', 'sew'], ['Heels clicking on the floor', 'heel'], ['Hangers clacking', 'hanger'], ['Camera shutter clicks', 'shutter']] },
  { world: 'music', name: 'Music', sounds: [['DJ scratching', 'scratch'], ['Drumsticks hitting surfaces', 'sticks'], ['Guitar strings', 'guitar'], ['Piano keys', 'piano'], ['Microphone taps and vocal beats', 'micTap']] },
];
export const brandSounds = [
  ['The sharp sound of a Ravion can opening', 'crack'],
  ['The fizz and pour of the drink', 'pour'],
  ['A distinctive vocal sample saying “RAVION!”', 'callout'],
];

// deck 18
export const ugc = {
  fashion: 'Dramatic outfit transitions',
  gaming: 'Epic game moments',
  sports: 'Syncing sporting skills to the beats',
  music: 'Creating a new musical layer',
  travel: 'Fast paced montage',
};

// deck 19
export const finale = [
  'Every category gets its own segment',
  'The best submissions get featured',
  'Transitions are edited in sync with the five category beats',
  'The final drop brings all five communities together in one massive visual crescendo',
];
