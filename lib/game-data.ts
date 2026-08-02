export type StatKey = 'energy' | 'trust' | 'voice';

export type Stats = Record<StatKey, number>;

export interface Choice {
  title: string;
  hint: string;
  roll: number;
  delta: Stats;
  result: string;
  body: string;
  reflection: string;
}

export interface Scene {
  title: string;
  video: string;
  narration: string;
  prompt: string;
  choices: Choice[];
}

export interface HistoryItem {
  scene: number;
  choice: number;
}

export const initialStats: Stats = { energy: 6, trust: 6, voice: 4 };

export const statNames: Record<StatKey, string> = {
  energy: 'Energy',
  trust: 'Connection',
  voice: 'Self-advocacy',
};

export const statLabels: Record<StatKey, string> = {
  energy: 'Energy',
  trust: 'Connection',
  voice: 'Self-advocacy',
};

export const scenes: Scene[] = [
  {
    title: 'The Pause',
    video: 'media/the-pause.mp4',
    narration:
      'The hallway is quiet, but your mind is not. Your hand tightens around the bag. No one has asked how you are.',
    prompt: 'What do you do with this moment?',
    choices: [
      {
        title: 'Push through',
        hint: 'There is too much to do to stop now.',
        roll: 6,
        delta: { energy: -2, trust: 0, voice: -1 },
        result: 'The body keeps moving. The weight follows.',
        body:
          'You reach the next task sooner, but your breathing grows shallow. Your loved one notices the distance, even when neither of you names it.',
        reflection:
          'Efficiency can protect the moment while quietly borrowing from the rest of your day.',
      },
      {
        title: 'Check on them first',
        hint: 'Their comfort feels more urgent than yours.',
        roll: 11,
        delta: { energy: -1, trust: 2, voice: 0 },
        result: 'Tenderness enters the room.',
        body:
          'Your loved one softens when you meet their eyes. The connection is real—and your own need remains waiting at the edge of the scene.',
        reflection: 'Care can be generous without requiring you to disappear.',
      },
      {
        title: 'Take one full breath',
        hint: 'Pause before deciding what comes next.',
        roll: 16,
        delta: { energy: 1, trust: 1, voice: 1 },
        result: 'The room becomes large enough for both of you.',
        body:
          'Nothing outside has changed. Inside, you gain one beat of choice. Your shoulders lower, and your next action becomes intentional.',
        reflection: 'A pause is not abandonment. It is a small return to yourself.',
      },
    ],
  },
  {
    title: 'The Look',
    video: 'media/the-look.mp4',
    narration:
      'Your loved one asks, “Are we going home now?” It is the fourth time. You feel love and exhaustion arrive together.',
    prompt: 'Which feeling gets to speak?',
    choices: [
      {
        title: 'Hide the exhaustion',
        hint: 'Smile and say everything is fine.',
        roll: 8,
        delta: { energy: -2, trust: 1, voice: -1 },
        result: 'The answer comforts them, but costs you.',
        body:
          'They settle for now. You carry the unspoken strain alone, making the next repeated question harder to meet gently.',
        reflection:
          'Protecting someone from every difficult feeling can leave you without a witness.',
      },
      {
        title: 'Answer sharply',
        hint: 'Remind them you already explained.',
        roll: 5,
        delta: { energy: 0, trust: -2, voice: 1 },
        result: 'The pressure escapes all at once.',
        body:
          'The hallway goes still. You get a moment of silence, followed by guilt—and they become less certain about asking for help.',
        reflection:
          'A sharp response is information: your capacity was exceeded before this moment.',
      },
      {
        title: 'Name both truths',
        hint: '“I love you. I’m tired. Let’s check together.”',
        roll: 18,
        delta: { energy: 0, trust: 2, voice: 2 },
        result: 'Honesty makes room for tenderness.',
        body:
          'You do not pretend the moment is easy. You offer reassurance without erasing yourself, and the answer becomes something you can share.',
        reflection:
          'Two feelings can be true. Naming both can deepen trust rather than threaten it.',
      },
    ],
  },
  {
    title: 'The Weight',
    video: 'media/the-weight.mp4',
    narration:
      'A nurse asks whether you can manage the new routine at home. Everyone turns toward you. Your shoulders already know the answer.',
    prompt: 'How do you answer the room?',
    choices: [
      {
        title: 'Say yes immediately',
        hint: 'You have always found a way before.',
        roll: 7,
        delta: { energy: -2, trust: 0, voice: -2 },
        result: 'The plan moves forward. Your limits vanish from it.',
        body:
          'The room hears confidence. It does not hear the transportation issue, the missed sleep, or the medication schedule you fear managing alone.',
        reflection:
          'Competence can accidentally teach others not to offer support.',
      },
      {
        title: 'Ask one practical question',
        hint: 'Start with the part that feels least clear.',
        roll: 14,
        delta: { energy: 0, trust: 1, voice: 2 },
        result: 'The plan pauses long enough to become real.',
        body:
          'The nurse explains the evening routine and writes down a number to call. One unknown becomes manageable.',
        reflection:
          'A question is not proof that you cannot cope. It is a tool for safer care.',
      },
      {
        title: 'Name what you cannot carry',
        hint: 'Ask the team to help redesign the plan.',
        roll: 19,
        delta: { energy: 1, trust: 2, voice: 3 },
        result: 'The responsibility becomes shared.',
        body:
          'The social worker joins the conversation. The discharge plan changes. Your honesty creates a safer path for both of you.',
        reflection:
          'Advocacy includes the caregiver. A plan that depends on your collapse is not a workable plan.',
      },
    ],
  },
  {
    title: 'The Quiet Walk',
    video: 'media/the-quiet-walk.mp4',
    narration:
      'You begin the walk down the hall together. The day is not solved. But this next step can hold a different promise.',
    prompt: 'What do you carry forward?',
    choices: [
      {
        title: 'A private promise',
        hint: '“I will try harder tomorrow.”',
        roll: 9,
        delta: { energy: -1, trust: 0, voice: 0 },
        result: 'Determination returns—along with the old burden.',
        body:
          'The promise feels strong, but it asks only you to change. The systems around you remain exactly as they were.',
        reflection:
          'Trying harder is not always the same as being better supported.',
      },
      {
        title: 'A shared plan',
        hint: 'Choose one person to contact tonight.',
        roll: 17,
        delta: { energy: 1, trust: 2, voice: 2 },
        result: 'The next step has another name in it.',
        body:
          'You decide who to call and what to ask for. Support becomes a concrete action instead of a distant idea.',
        reflection:
          'Specific help is easier to receive than a general hope that someone notices.',
      },
      {
        title: 'A gentler standard',
        hint: 'Good care does not require perfection.',
        roll: 20,
        delta: { energy: 2, trust: 1, voice: 2 },
        result: 'The walk becomes lighter, not easy.',
        body:
          'You release the impossible task of doing everything flawlessly. Care remains meaningful—and you remain a person inside it.',
        reflection:
          'Sustainable care makes room for repair, limits, and ordinary human imperfection.',
      },
    ],
  },
];
