import { PRACTICE_QUESTION_BANK } from '../data/practiceBank.js';

/* =========================================================================
   AUDIO MAP — Complete Mapping for All Phases, Simulation Guidance/Hints,
   and All 100 Practice Questions + 100 Hints
   ========================================================================= */

const BASE_AUDIO_ENTRIES = {
  wonder_1: {
    text: "Why does 2 plus 3 times 4 equal 14 instead of 20? Inside Byte's Expression Engine, Python follows strict rules to crunch math, strings, and Boolean logic into one single result!",
    style: "question",
    file: "/assets/audio/wonder_1.mp3"
  },
  story_1: {
    text: "Welcome inside Byte's Expression Engine! An expression like 2 plus 3 always evaluates to a value, while a statement like score equals 10 performs an action.",
    style: "statement",
    file: "/assets/audio/story_1.mp3"
  },
  story_2: {
    text: "Byte's gears follow PEMDAS! Parentheses go first, then exponents, then multiplication and division, and finally addition and subtraction.",
    style: "emphasis",
    file: "/assets/audio/story_2.mp3"
  },
  story_3: {
    text: "Need addition or subtraction to happen first? Wrap it in parentheses! Parentheses always jump to the front of the line.",
    style: "statement",
    file: "/assets/audio/story_3.mp3"
  },
  story_4: {
    text: "Byte's Engine can process text too! Plus joins two strings together, and times repeats a string. Just never add a string and a number with plus!",
    style: "emphasis",
    file: "/assets/audio/story_4.mp3"
  },
  story_5: {
    text: "Comparison operators build Boolean expressions that evaluate to True or False. You can combine them with and, or, and not!",
    style: "emphasis",
    file: "/assets/audio/story_5.mp3"
  },
  story_6: {
    text: "Python has a super clean shortcut called chained comparisons! Writing 1 less than x less than 10 checks both sides at the exact same time.",
    style: "emphasis",
    file: "/assets/audio/story_6.mp3"
  },
  story_7: {
    text: "When you mix an integer and a float, Python upgrades the result to a float! And single-slash division always gives a float too.",
    style: "encouragement",
    file: "/assets/audio/story_7.mp3"
  },
  story_8: {
    text: "Byte's Expression Engine is humming at full power! Step into the Simulation Lab to conquer parentheses, build live expressions, sort result types, trace PEMDAS, and squash bugs!",
    style: "celebration",
    file: "/assets/audio/story_8.mp3"
  },

  // Simulation Guidance for all 6 Activities
  sim_act_paren: {
    text: "Parentheses Order Challenge! Choose where parentheses go so Byte's Engine hits the exact target number!",
    style: "encouragement",
    file: "/assets/audio/sim_act_paren.mp3"
  },
  sim_act_builder: {
    text: "Live Expression Engine Builder! Pick numbers, operators, and parentheses to see how Byte evaluates your expression and what data type it returns!",
    style: "encouragement",
    file: "/assets/audio/sim_act_builder.mp3"
  },
  sim_act_sort: {
    text: "Expression Result Type Sorter! Drag or tap each expression into the pod of its result data type: integer, float, string, or Boolean!",
    style: "statement",
    file: "/assets/audio/sim_act_sort.mp3"
  },
  sim_act_detective: {
    text: "Precedence Detective! Inspect each Python expression and uncover which operator runs first and what value it produces!",
    style: "question",
    file: "/assets/audio/sim_act_detective.mp3"
  },
  sim_act_fix: {
    text: "Fix the Expression Bug! Each snippet has a bug like mixing a string with a number or dividing by zero. Pick the clean fix or type your own!",
    style: "question",
    file: "/assets/audio/sim_act_fix.mp3"
  },
  sim_act_output: {
    text: "Guess the Output! Trace each line of Python code from top to bottom and predict what print will display!",
    style: "question",
    file: "/assets/audio/sim_act_output.mp3"
  },

  // Simulation Hints
  sim_hint_paren: {
    text: "Hint: Anything inside parentheses is evaluated before multiplication, division, or exponents!",
    style: "thinking",
    file: "/assets/audio/sim_hint_paren.mp3"
  },
  sim_hint_builder: {
    text: "Hint: Read the mission goal carefully, then adjust the numbers, operators, or parentheses and click Check Mission!",
    style: "thinking",
    file: "/assets/audio/sim_hint_builder.mp3"
  },
  sim_hint_sort: {
    text: "Hint: Single-slash division always makes a float, quotes make a string, and comparisons make a Boolean!",
    style: "thinking",
    file: "/assets/audio/sim_hint_sort.mp3"
  },
  sim_hint_detective: {
    text: "Hint: Follow PEMDAS: Parentheses, Exponents, Multiply or Divide left to right, then Add or Subtract left to right!",
    style: "thinking",
    file: "/assets/audio/sim_hint_detective.mp3"
  },
  sim_hint_fix: {
    text: "Hint: Strings need quotes, comparisons use double equals, never divide by zero, and logic keywords are lowercase!",
    style: "thinking",
    file: "/assets/audio/sim_hint_fix.mp3"
  },
  sim_hint_output: {
    text: "Hint: Evaluate expressions step by step, and remember print outputs strings without outer quotes!",
    style: "thinking",
    file: "/assets/audio/sim_hint_output.mp3"
  },

  // Short feedback cues
  cue_correct: {
    text: "Awesome job! That's right!",
    style: "celebration",
    file: "/assets/audio/cue_correct.mp3"
  },
  cue_try_again: {
    text: "Not quite! Check the clue and try again.",
    style: "encouragement",
    file: "/assets/audio/cue_try_again.mp3"
  },

  reflect_1: {
    text: "Fantastic work powering up Byte's Expression Engine! Explain what an expression is and how PEMDAS and parentheses change its result.",
    style: "thinking",
    file: "/assets/audio/reflect_1.mp3"
  },
  celebrate_1: {
    text: "Congratulations! Byte's Expression Engine is at 100 percent power and you have mastered Python expressions!",
    style: "celebration",
    file: "/assets/audio/celebrate_1.mp3"
  }
};

// Automatically register all 100 unique Practice Question narrations & 100 Hints
const PRACTICE_AUDIO_ENTRIES = {};
for (const worldList of PRACTICE_QUESTION_BANK) {
  for (const q of worldList) {
    PRACTICE_AUDIO_ENTRIES[q.audioKey] = {
      text: q.spokenPrompt,
      style: "question",
      file: `/assets/audio/${q.audioKey}.mp3`
    };
    PRACTICE_AUDIO_ENTRIES[q.hintAudioKey] = {
      text: `Hint: ${q.spokenHint}`,
      style: "thinking",
      file: `/assets/audio/${q.hintAudioKey}.mp3`
    };
  }
}

export const AUDIO_MAP = {
  ...BASE_AUDIO_ENTRIES,
  ...PRACTICE_AUDIO_ENTRIES
};
