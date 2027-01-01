import { PRACTICE_QUESTION_BANK } from './practiceBank.js';

/* =========================================================================
   STORY SLIDES (8 Slides — Byte's Expression Engine)
   ========================================================================= */
export const STORY_SLIDES = [
  {
    id: 1,
    audioKey: 'story_1',
    title: "Inside Byte's Expression Engine",
    body: "Byte's Expression Engine turns code into answers! A Python expression (like 2 + 3 or \"Hi\" * 2) always evaluates to a single value. A statement (like score = 10) performs an action instead.",
    quote: "Expressions compute a value; statements do an action!",
    bubble: "Feed me an expression like 4 + 6, and I'll crunch it down to 10!",
    sceneEmoji: "⚙️",
    sceneTag: "Engine Bay 01",
    sceneBadge: "2 + 3  →  5 (Expression)",
    sceneSub: "Expressions evaluate to a value",
    codePeek: [
      "score = 10        # Statement (action)",
      "score + 5         # Expression -> 15",
      "print(score + 5)  # Prints 15"
    ],
    interactiveTest: {
      prompt: "Quick Check! Which one is a Python EXPRESSION (evaluates to a value)?",
      options: [
        { label: "5 + 7", valid: true, msg: "✅ Yes! 5 + 7 evaluates to the value 12." },
        { label: "x = 12", valid: false, msg: "Not quite! x = 12 is an assignment statement, not an expression." },
        { label: "print(12)", valid: false, msg: "Close! print() is a function call statement that displays output." }
      ]
    }
  },
  {
    id: 2,
    audioKey: 'story_2',
    title: "Operator Precedence (PEMDAS)",
    body: "Byte's gears don't just run left to right! Python follows PEMDAS: Parentheses (), Exponents **, Multiplication/Division (*, /, //, %), then Addition/Subtraction (+, -).",
    quote: "Multiply and divide BEFORE you add and subtract!",
    bubble: "In 2 + 3 * 4, my * gear spins first: 3 * 4 = 12, then 2 + 12 = 14!",
    sceneEmoji: "🧮",
    sceneTag: "PEMDAS Core",
    sceneBadge: "2 + 3 * 4  →  14",
    sceneSub: "**  then  * / // %  then  + -",
    codePeek: [
      "ans1 = 2 + 3 * 4   # 2 + 12 = 14",
      "ans2 = 2 ** 3 + 1  # 8 + 1 = 9",
      "ans3 = 10 - 6 / 2  # 10 - 3.0 = 7.0"
    ]
  },
  {
    id: 3,
    audioKey: 'story_3',
    title: "The Power of Parentheses ( )",
    body: "Need addition or subtraction to happen FIRST? Wrap it in parentheses ( )! Parentheses are the boss of Byte's Engine—anything inside them is always evaluated before the rest.",
    quote: "Parentheses always jump to the front of the line!",
    bubble: "Watch how (2 + 3) * 4 changes 14 into 20!",
    sceneEmoji: "🛡️",
    sceneTag: "Priority Shield",
    sceneBadge: "(2 + 3) * 4  →  20",
    sceneSub: "Parentheses override normal order",
    codePeek: [
      "a = 2 + 3 * 4     # 14",
      "b = (2 + 3) * 4   # 5 * 4 = 20",
      "c = (10 - 4) ** 2 # 6 ** 2 = 36"
    ],
    interactiveTest: {
      prompt: "What does (4 + 2) * 3 evaluate to?",
      options: [
        { label: "10", valid: false, msg: "Oops! That would be 4 + 2 * 3 without parentheses." },
        { label: "18", valid: true, msg: "✅ Spot on! (4 + 2) runs first to make 6, then 6 * 3 = 18." },
        { label: "14", valid: false, msg: "Check again: 4 + 2 = 6, then multiply by 3!" }
      ]
    }
  },
  {
    id: 4,
    audioKey: 'story_4',
    title: "String Expressions (+ and *)",
    body: "Byte's Engine can process text too! Using + joins two strings together (concatenation), and * repeats a string multiple times. Just never mix a string and a number with +!",
    quote: "\"Py\" + \"thon\" joins text; \"Go!\" * 3 repeats it!",
    bubble: "Strings love + with other strings, and * with whole numbers!",
    sceneEmoji: "🔤",
    sceneTag: "Text Mixer",
    sceneBadge: '"Hi" * 3  →  "HiHiHi"',
    sceneSub: "Concatenation (+) & Repetition (*)",
    codePeek: [
      'word = "Py" + "thon"   # "Python"',
      'cheer = "Go!" * 3      # "Go!Go!Go!"',
      '# "Age: " + 10         # TypeError!'
    ]
  },
  {
    id: 5,
    audioKey: 'story_5',
    title: "Boolean Expressions & Logic",
    body: "Comparison operators (>, <, ==, !=, >=, <=) build Boolean expressions that evaluate to True or False. You can combine them with and, or, and not!",
    quote: "Comparisons always output a bool: True or False!",
    bubble: "10 > 5 is True! And True and False evaluates to False!",
    sceneEmoji: "🟢",
    sceneTag: "Logic Chamber",
    sceneBadge: "10 > 5 and 2 == 2  →  True",
    sceneSub: "Comparisons & and / or / not",
    codePeek: [
      "5 > 2            # True",
      "4 == 9           # False",
      "True and False   # False",
      "True or False    # True"
    ],
    interactiveTest: {
      prompt: "What does (8 > 3) and (2 > 9) evaluate to?",
      options: [
        { label: "True", valid: false, msg: "For 'and', BOTH sides must be True. Is 2 > 9 True?" },
        { label: "False", valid: true, msg: "✅ Correct! True and False becomes False." },
        { label: "11", valid: false, msg: "Comparison expressions return True or False, not a number!" }
      ]
    }
  },
  {
    id: 6,
    audioKey: 'story_6',
    title: "Chained Comparisons",
    body: "Python has a super-clean shortcut called chained comparisons! Writing 1 < x < 10 checks if x is greater than 1 AND less than 10 at the exact same time.",
    quote: "1 < x < 10 means (1 < x) and (x < 10)!",
    bubble: "If x = 5, then 1 < 5 < 10 is True. If x = 12, it's False!",
    sceneEmoji: "⛓️",
    sceneTag: "Chain Gate",
    sceneBadge: "1 < 5 < 10  →  True",
    sceneSub: "Check ranges in one clean expression",
    codePeek: [
      "x = 5",
      "print(1 < x < 10)    # True",
      "print(10 <= x <= 20) # False"
    ]
  },
  {
    id: 7,
    audioKey: 'story_7',
    title: "Mixed int & float Expressions",
    body: "When an expression mixes an int and a float (like 5 + 2.0), Python upgrades the result to a float (7.0). Watch out for single-slash division (/): 8 / 2 ALWAYS gives a float (4.0)!",
    quote: "Mix int + float → float! And / ALWAYS makes a float!",
    bubble: "Need a whole-number division? Use // like 8 // 2 -> 4!",
    sceneEmoji: "🌊",
    sceneTag: "Type Blender",
    sceneBadge: "8 / 2  →  4.0 (float)",
    sceneSub: "int + float = float  |  / always gives float",
    codePeek: [
      "5 + 2.0   # 7.0 (float)",
      "8 / 2     # 4.0 (float)",
      "8 // 2    # 4   (int)",
      "7 % 3     # 1   (remainder)"
    ],
    interactiveTest: {
      prompt: "What is the value and type of 10 / 2 in Python?",
      options: [
        { label: "5 (int)", valid: false, msg: "Single slash / always produces a float in Python 3!" },
        { label: "5.0 (float)", valid: true, msg: "✅ Nailed it! 10 / 2 is 5.0 (float)." },
        { label: "2.0 (float)", valid: false, msg: "Check the math: 10 divided by 2 is 5.0!" }
      ]
    }
  },
  {
    id: 8,
    audioKey: 'story_8',
    title: "Ready for the Expression Lab!",
    body: "Byte's Expression Engine is humming at full power! Step into the 3 Simulation Stations to conquer parentheses, build live expressions, sort result types, trace PEMDAS, and squash bugs!",
    quote: "Every line of Python is powered by expressions!",
    bubble: "Let's test our skills inside the Simulation Lab!",
    sceneEmoji: "🚀",
    sceneTag: "Launch Ready",
    sceneBadge: "Engine Power: 100%",
    sceneSub: "Next Stop: Simulation Stations",
    codePeek: [
      'hero = "Byte"',
      "power = (10 + 5) * 2",
      "ready = power >= 30 and True",
      "print(hero, power, ready)"
    ]
  }
];

/* =========================================================================
   SIMULATION LAB DATA (6 Interactive Activities across 3 Stations)
   ========================================================================= */

// Activity 1: Parentheses Order Challenge
export const PARENTHESES_CHALLENGES = [
  {
    id: 'p1',
    title: 'Target 20!',
    target: 20,
    baseExpr: '2 + 3 * 4',
    noParenValue: 14,
    hint: 'Multiply happens before add unless you wrap 2 + 3 in parentheses!',
    options: [
      { label: '(2 + 3) * 4', value: 20, isCorrect: true, explain: '(2 + 3) = 5, then 5 * 4 = 20!' },
      { label: '2 + (3 * 4)', value: 14, isCorrect: false, explain: '2 + (3 * 4) = 2 + 12 = 14.' },
      { label: '(2 + 3 * 4)', value: 14, isCorrect: false, explain: 'Wrapping the whole expression still does 3 * 4 first = 14.' }
    ]
  },
  {
    id: 'p2',
    title: 'Target 12!',
    target: 12,
    baseExpr: '10 - 4 * 2',
    noParenValue: 2,
    hint: 'Make subtraction happen first so you multiply 6 by 2!',
    options: [
      { label: '10 - (4 * 2)', value: 2, isCorrect: false, explain: '10 - 8 = 2.' },
      { label: '(10 - 4) * 2', value: 12, isCorrect: true, explain: '(10 - 4) = 6, then 6 * 2 = 12!' },
      { label: '(10 - 4 * 2)', value: 2, isCorrect: false, explain: 'Inside, 4 * 2 still goes first = 2.' }
    ]
  },
  {
    id: 'p3',
    title: 'Target 36!',
    target: 36,
    baseExpr: '4 + 2 ** 2',
    noParenValue: 8,
    hint: 'Normally ** goes before +. Wrap 4 + 2 to square 6!',
    options: [
      { label: '4 + (2 ** 2)', value: 8, isCorrect: false, explain: '4 + 4 = 8.' },
      { label: '(4 + 2) ** 2', value: 36, isCorrect: true, explain: '(4 + 2) = 6, then 6 ** 2 = 36!' },
      { label: '(4 + 2 ** 2)', value: 8, isCorrect: false, explain: '2 ** 2 = 4, then 4 + 4 = 8.' }
    ]
  },
  {
    id: 'p4',
    title: 'Target 4.0!',
    target: 4.0,
    baseExpr: '6 + 2 / 2',
    noParenValue: 7.0,
    hint: 'Wrap the addition so 8 gets divided by 2!',
    options: [
      { label: '(6 + 2) / 2', value: 4.0, isCorrect: true, explain: '(6 + 2) = 8, then 8 / 2 = 4.0!' },
      { label: '6 + (2 / 2)', value: 7.0, isCorrect: false, explain: '6 + 1.0 = 7.0.' },
      { label: '(6 + 2 / 2)', value: 7.0, isCorrect: false, explain: '2 / 2 goes first = 7.0.' }
    ]
  },
  {
    id: 'p5',
    title: 'Target 25!',
    target: 25,
    baseExpr: '3 + 2 * 1 + 4',
    noParenValue: 9,
    hint: 'Add 3 + 2 to get 5, and add 1 + 4 to get 5, then multiply!',
    options: [
      { label: '(3 + 2) * 1 + 4', value: 9, isCorrect: false, explain: '5 * 1 + 4 = 9.' },
      { label: '3 + (2 * 1) + 4', value: 9, isCorrect: false, explain: '3 + 2 + 4 = 9.' },
      { label: '(3 + 2) * (1 + 4)', value: 25, isCorrect: true, explain: '(3 + 2) = 5 and (1 + 4) = 5, so 5 * 5 = 25!' }
    ]
  }
];

// Activity 3: Expression Result Type Sorter
export const SORT_EXPRESSION_ROUNDS = [
  {
    id: 'sr1',
    level: 'Round 1 · Core Expressions',
    title: 'Sort Expressions by Result Type!',
    hint: 'Whole-number math -> int | Decimal or / -> float | Quotes -> str | Comparisons (>, ==) -> bool.',
    items: [
      { id: 'e1', display: '4 + 5', type: 'int', reason: '4 + 5 evaluates to 9, which is an int.' },
      { id: 'e2', display: '3.5 + 1.5', type: 'float', reason: '3.5 + 1.5 evaluates to 5.0, which is a float.' },
      { id: 'e3', display: '"Hi" * 3', type: 'str', reason: '"Hi" * 3 evaluates to "HiHiHi", which is a str.' },
      { id: 'e4', display: '10 > 3', type: 'bool', reason: '10 > 3 evaluates to True, which is a bool.' },
      { id: 'e5', display: '2 ** 4', type: 'int', reason: '2 ** 4 evaluates to 16, which is an int.' },
      { id: 'e6', display: '"Py" + "thon"', type: 'str', reason: '"Py" + "thon" evaluates to "Python", which is a str.' },
      { id: 'e7', display: '6 / 2', type: 'float', reason: 'Single-slash / ALWAYS produces a float (3.0)!' },
      { id: 'e8', display: '4 == 9', type: 'bool', reason: '4 == 9 evaluates to False, which is a bool.' }
    ]
  },
  {
    id: 'sr2',
    level: 'Round 2 · Engine Traps',
    title: 'Watch Out for Tricky Result Types!',
    hint: 'Remember: int + float = float, // makes an int, and anything in quotes is a str!',
    items: [
      { id: 't1', display: '5 + 2.0', type: 'float', reason: 'Mixing int and float always produces a float (7.0)!' },
      { id: 't2', display: '9 // 2', type: 'int', reason: 'Floor division // drops the decimal and gives 4 (int).' },
      { id: 't3', display: '"5" + "3"', type: 'str', reason: 'Joining two strings gives "53" (str), not 8!' },
      { id: 't4', display: '1 < 5 < 10', type: 'bool', reason: 'Chained comparisons evaluate to True (bool).' },
      { id: 't5', display: 'not False', type: 'bool', reason: 'not False evaluates to True (bool).' },
      { id: 't6', display: '10 % 3', type: 'int', reason: '10 % 3 gives remainder 1 (int).' },
      { id: 't7', display: '12 / 4', type: 'float', reason: '12 / 4 evaluates to 3.0 (float)!' },
      { id: 't8', display: '"0" * 2', type: 'str', reason: '"0" * 2 evaluates to "00" (str).' }
    ]
  }
];

// Activity 4: Precedence Detective
export const PRECEDENCE_CASES = [
  {
    id: 'd1',
    title: 'Case #1: Multiply vs Add',
    codeLines: ['result = 5 + 2 * 6'],
    question: 'Which part does Byte evaluate FIRST, and what is result?',
    clue: 'PEMDAS puts * before +.',
    options: [
      { label: '2 * 6 first → result is 17', correct: true },
      { label: '5 + 2 first → result is 42', correct: false },
      { label: '5 + 6 first → result is 11', correct: false }
    ],
    explanation: 'Multiplication runs first: 2 * 6 = 12, then 5 + 12 = 17.'
  },
  {
    id: 'd2',
    title: 'Case #2: Exponent Power',
    codeLines: ['power = 3 * 2 ** 3'],
    question: 'Which operator goes FIRST in 3 * 2 ** 3?',
    clue: 'Exponents (**) have higher priority than multiplication (*).',
    options: [
      { label: '3 * 2 first → power is 216', correct: false },
      { label: '2 ** 3 first → power is 24', correct: true },
      { label: '2 * 3 first → power is 18', correct: false }
    ],
    explanation: '2 ** 3 = 8 runs first, then 3 * 8 = 24.'
  },
  {
    id: 'd3',
    title: 'Case #3: Left-to-Right Tie',
    codeLines: ['val = 12 - 5 + 3'],
    question: '+ and - are tied in PEMDAS! What is val?',
    clue: 'When operators tie (like + and -), Python goes left to right.',
    options: [
      { label: '12 - 5 first → val is 10', correct: true },
      { label: '5 + 3 first → val is 4', correct: false },
      { label: '12 + 3 first → val is 15', correct: false }
    ],
    explanation: 'Left to right: 12 - 5 = 7, then 7 + 3 = 10.'
  },
  {
    id: 'd4',
    title: 'Case #4: Nested Parentheses',
    codeLines: ['x = (1 + (2 * 3)) * 2'],
    question: 'What does x evaluate to?',
    clue: 'Always solve the innermost parentheses first!',
    options: [
      { label: 'x is 14', correct: true },
      { label: 'x is 18', correct: false },
      { label: 'x is 12', correct: false }
    ],
    explanation: 'Innermost (2 * 3) = 6, then (1 + 6) = 7, then 7 * 2 = 14.'
  },
  {
    id: 'd5',
    title: 'Case #5: Logic Order',
    codeLines: ['ok = True or False and False'],
    question: 'In Python, "and" runs before "or"! What is ok?',
    clue: 'Evaluate (False and False) first, then True or ...',
    options: [
      { label: 'ok is False', correct: false },
      { label: 'ok is True', correct: true },
      { label: 'SyntaxError', correct: false }
    ],
    explanation: 'False and False = False; then True or False = True!'
  }
];

// Activity 5: Fix the Expression Bug
export const FIX_EXPRESSION_BUGS = [
  {
    id: 'f1',
    title: 'Bug 1: String + Number Crash',
    buggy: 'msg = "Level: " + 5',
    problem: 'TypeError! You cannot add a str ("Level: ") and an int (5) with +.',
    hint: 'Put quotes around 5 so both sides are strings!',
    choices: [
      { code: 'msg = "Level: " + "5"', correct: true, explain: '✅ Fixed! Both are strings, so it becomes "Level: 5".' },
      { code: 'msg = "Level: " - 5', correct: false, explain: 'You cannot subtract an int from a string either!' },
      { code: 'msg = Level: + 5', correct: false, explain: 'Text without quotes causes a SyntaxError.' }
    ],
    validCustom: ['msg="Level: "+"5"', 'msg = "Level: " + "5"', "msg = 'Level: ' + '5'"]
  },
  {
    id: 'f2',
    title: 'Bug 2: Assignment vs Comparison',
    buggy: 'same = (10 = 10)',
    problem: 'SyntaxError! Single = assigns a variable; it does not compare two numbers.',
    hint: 'Use double == to check if two values are equal!',
    choices: [
      { code: 'same = (10 == 10)', correct: true, explain: '✅ Fixed! == compares 10 and 10, returning True.' },
      { code: 'same = (10 = 5 + 5)', correct: false, explain: 'Single = still cannot be used inside a comparison.' },
      { code: '10 = same', correct: false, explain: 'Numbers cannot be on the left side of =.' }
    ],
    validCustom: ['same = (10 == 10)', 'same = 10 == 10']
  },
  {
    id: 'f3',
    title: 'Bug 3: Zero Division Alert',
    buggy: 'speed = 20 / (5 - 5)',
    problem: 'ZeroDivisionError! (5 - 5) is 0, and Python cannot divide by zero.',
    hint: 'Change the denominator so it does not equal 0 (for example, 5 - 1).',
    choices: [
      { code: 'speed = 20 / (5 - 1)', correct: true, explain: '✅ Fixed! 20 / 4 = 5.0 with no crash.' },
      { code: 'speed = 20 // (5 - 5)', correct: false, explain: 'Floor division // by 0 also crashes!' },
      { code: 'speed = 20 % (5 - 5)', correct: false, explain: 'Modulo % by 0 also crashes!' }
    ],
    validCustom: ['speed = 20 / (5 - 1)', 'speed = 20 / 4']
  },
  {
    id: 'f4',
    title: 'Bug 4: Wrong Precedence Goal',
    buggy: 'total = 3 + 4 * 2   # Goal: 14',
    problem: 'Logic bug! 3 + 4 * 2 gives 11, not 14.',
    hint: 'Add parentheses around 3 + 4 so it adds first!',
    choices: [
      { code: 'total = (3 + 4) * 2', correct: true, explain: '✅ Fixed! (3 + 4) * 2 = 7 * 2 = 14.' },
      { code: 'total = 3 + (4 * 2)', correct: false, explain: '3 + (4 * 2) is still 11.' },
      { code: 'total = 3 * 4 + 2', correct: false, explain: '3 * 4 + 2 = 14 works, wait—let’s check! Actually (3 + 4) * 2 keeps the original numbers.' }
    ],
    validCustom: ['total = (3 + 4) * 2']
  },
  {
    id: 'f5',
    title: 'Bug 5: Uppercase Logic Keyword',
    buggy: 'win = True AND (5 > 2)',
    problem: 'SyntaxError! Python logic keywords (and, or, not) must be lowercase.',
    hint: 'Change AND to lowercase and.',
    choices: [
      { code: 'win = True and (5 > 2)', correct: true, explain: '✅ Fixed! Lowercase "and" evaluates to True.' },
      { code: 'win = true and (5 > 2)', correct: false, explain: 'Booleans must be capitalized (True), while "and" is lowercase.' },
      { code: 'win = True & (5 > 2)', correct: false, explain: 'Use the Python word "and" for Boolean logic.' }
    ],
    validCustom: ['win = True and (5 > 2)', 'win = True and 5 > 2']
  }
];

// Activity 6: Guess the Output
export const GUESS_EXPRESSION_OUTPUTS = [
  {
    id: 'g1',
    title: 'Trace #1: PEMDAS Mix',
    codeLines: [
      'a = 4',
      'b = 3',
      'print(a + b * 2)'
    ],
    hint: 'Multiply b * 2 first (3 * 2 = 6), then add a (4).',
    options: ['14', '10', '9', '11'],
    correctIndex: 1,
    explanation: 'b * 2 is 6, and 4 + 6 = 10.'
  },
  {
    id: 'g2',
    title: 'Trace #2: String Repeat',
    codeLines: [
      's = "Go"',
      'print(s * 3 + "!")'
    ],
    hint: 's * 3 repeats "Go" three times, then + "!" adds an exclamation mark.',
    options: ['Go3!', 'GoGoGo!', 'Go!Go!Go!', 'Error'],
    correctIndex: 1,
    explanation: '"Go" * 3 = "GoGoGo", then + "!" makes "GoGoGo!".'
  },
  {
    id: 'g3',
    title: 'Trace #3: Division Type',
    codeLines: [
      'x = 10',
      'print(x / 2)'
    ],
    hint: 'Remember: single slash / always outputs a float with .0!',
    options: ['5', '5.0', '2.0', '10'],
    correctIndex: 1,
    explanation: '10 / 2 evaluates to 5.0 (float).'
  },
  {
    id: 'g4',
    title: 'Trace #4: Chained Range',
    codeLines: [
      'n = 7',
      'print(5 < n < 10)'
    ],
    hint: 'Is 7 greater than 5 AND less than 10?',
    options: ['5 < 7 < 10', '7', 'True', 'False'],
    correctIndex: 2,
    explanation: 'Both 5 < 7 and 7 < 10 are True, so it prints True.'
  },
  {
    id: 'g5',
    title: 'Trace #5: Parentheses + Exponent',
    codeLines: [
      'x = 2',
      'y = (x + 1) ** 2',
      'print(y - 1)'
    ],
    hint: '(2 + 1) = 3, then 3 ** 2 = 9, then subtract 1.',
    options: ['8', '5', '9', '10'],
    correctIndex: 0,
    explanation: '(2 + 1) = 3, 3 ** 2 = 9, and 9 - 1 = 8.'
  }
];

/* =========================================================================
   PRACTICE WORLDS (10 Worlds × 10 Questions = 100 Questions)
   ========================================================================= */
export const PRACTICE_WORLDS = [
  { id: 'w1', name: 'Expression Spark', icon: '⚡', range: 'Q1–Q10' },
  { id: 'w2', name: 'PEMDAS Valley', icon: '⚙️', range: 'Q11–Q20' },
  { id: 'w3', name: 'Parentheses Peak', icon: '🏔️', range: 'Q21–Q30' },
  { id: 'w4', name: 'String Factory', icon: '🔤', range: 'Q31–Q40' },
  { id: 'w5', name: 'Division Dock', icon: '➗', range: 'Q41–Q50' },
  { id: 'w6', name: 'Boolean Bridge', icon: '🟢', range: 'Q51–Q60' },
  { id: 'w7', name: 'Logic Gate', icon: '🔌', range: 'Q61–Q70' },
  { id: 'w8', name: 'Chain Canyon', icon: '⛓️', range: 'Q71–Q80' },
  { id: 'w9', name: 'Bug Buster Bay', icon: '🐞', range: 'Q81–Q90' },
  { id: 'w10', name: 'Engine Master Core', icon: '🏆', range: 'Q91–Q100' }
];

export function makeQuestion(worldIdx, qIdx) {
  const worldQuestions = PRACTICE_QUESTION_BANK[worldIdx] || PRACTICE_QUESTION_BANK[0];
  return worldQuestions[qIdx] || worldQuestions[0];
}
