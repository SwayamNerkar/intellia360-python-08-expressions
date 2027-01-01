const q = (id, prompt, hint, options, correctIndex, codeLines, explanation, extra = {}) => ({
  id,
  audioKey: `q_${id}`,
  hintAudioKey: `h_${id}`,
  prompt,
  spokenPrompt: extra.spokenPrompt || prompt,
  hint,
  spokenHint: extra.spokenHint || hint,
  options,
  correctIndex,
  diagramData: {
    showBox: Boolean(extra.varName),
    varName: extra.varName || null,
    valueDisplay: extra.valueDisplay || null,
    dataType: extra.dataType || null,
    hideTypeBadge: extra.hideTypeBadge !== undefined ? extra.hideTypeBadge : true,
    codeLines
  },
  explanation
});

export const PRACTICE_QUESTION_BANK = [
  /* ==================== WORLD 1: EXPRESSION SPARK (EASY) ==================== */
  [
    q('w1_1', 'Which of these is a Python expression (evaluates to a value)?', 'An expression computes a value, while a statement performs an action like assignment.', ['score = 10', '5 + 3', 'print(8)', 'import math'], 1, ['# Compare:', '5 + 3', 'score = 10'], '5 + 3 is an expression because it evaluates to 8.'),
    q('w1_2', 'What does the expression 7 + 8 evaluate to?', 'Add 7 and 8 together.', ['14', '15', '16', '78'], 1, ['7 + 8'], '7 + 8 evaluates to 15.'),
    q('w1_3', 'What is the result of 20 - 6?', 'Subtract 6 from 20.', ['12', '14', '16', '26'], 1, ['20 - 6'], '20 - 6 evaluates to 14.'),
    q('w1_4', 'What does 4 * 6 evaluate to in Python?', 'The * symbol means multiplication.', ['10', '20', '24', '46'], 2, ['4 * 6'], '4 * 6 multiplies 4 by 6 to get 24.'),
    q('w1_5', 'What data type does 9 + 4 produce?', 'Adding two whole numbers gives a whole number.', ['int', 'float', 'str', 'bool'], 0, ['9 + 4'], '9 + 4 = 13, which is an int (integer).'),
    q('w1_6', 'Which line is a statement, NOT just an expression?', 'Assignment with = is a statement.', ['10 * 2', 'x = 20', '4 + 5', '9 > 3'], 1, ['x = 20'], 'x = 20 is an assignment statement that stores 20 in x.'),
    q('w1_7', 'If a = 5 and b = 3, what does a + b evaluate to?', 'Replace a with 5 and b with 3.', ['8', '15', '53', '2'], 0, ['a = 5', 'b = 3', 'a + b'], 'a + b becomes 5 + 3 = 8.'),
    q('w1_8', 'If coins = 12, what does coins - 5 evaluate to?', 'Subtract 5 from 12.', ['7', '17', '60', '5'], 0, ['coins = 12', 'coins - 5'], '12 - 5 evaluates to 7.'),
    q('w1_9', 'What does 0 * 99 evaluate to?', 'Anything multiplied by 0 is 0.', ['99', '1', '0', 'Error'], 2, ['0 * 99'], '0 * 99 evaluates to 0.'),
    q('w1_10', 'What does 3 + 4 + 5 evaluate to?', 'Add all three numbers together.', ['11', '12', '13', '60'], 1, ['3 + 4 + 5'], '3 + 4 = 7, and 7 + 5 = 12.')
  ],

  /* ==================== WORLD 2: PEMDAS VALLEY (EASY) ==================== */
  [
    q('w2_1', 'What does 2 + 3 * 4 evaluate to?', 'Multiply before you add!', ['20', '14', '24', '9'], 1, ['2 + 3 * 4'], '3 * 4 = 12 runs first, then 2 + 12 = 14.'),
    q('w2_2', 'What does 10 - 2 * 3 evaluate to?', 'Multiply 2 * 3 before subtracting from 10.', ['24', '4', '6', '8'], 1, ['10 - 2 * 3'], '2 * 3 = 6 runs first, then 10 - 6 = 4.'),
    q('w2_3', 'Which operator runs FIRST in 5 + 6 * 2?', 'Multiplication (*) has higher precedence than addition (+).', ['+', '*', 'Both at once', 'Left to right'], 1, ['5 + 6 * 2'], '* runs before + in PEMDAS.'),
    q('w2_4', 'What does 2 ** 3 evaluate to?', '** is the exponent (power) operator: 2 × 2 × 2.', ['6', '8', '9', '5'], 1, ['2 ** 3'], '2 ** 3 means 2 to the power of 3, which is 8.'),
    q('w2_5', 'What does 1 + 3 ** 2 evaluate to?', 'Exponents (**) run before addition (+).', ['16', '10', '7', '12'], 1, ['1 + 3 ** 2'], '3 ** 2 = 9 runs first, then 1 + 9 = 10.'),
    q('w2_6', 'What does 4 * 2 ** 2 evaluate to?', 'Exponents (**) run before multiplication (*).', ['64', '16', '8', '12'], 1, ['4 * 2 ** 2'], '2 ** 2 = 4 runs first, then 4 * 4 = 16.'),
    q('w2_7', 'What does 15 - 5 + 2 evaluate to?', '+ and - are tied, so Python goes left to right.', ['8', '12', '10', '18'], 1, ['15 - 5 + 2'], 'Left to right: 15 - 5 = 10, then 10 + 2 = 12.'),
    q('w2_8', 'What does 3 * 4 + 2 * 5 evaluate to?', 'Do both multiplications first, then add.', ['70', '22', '34', '20'], 1, ['3 * 4 + 2 * 5'], '3 * 4 = 12 and 2 * 5 = 10; 12 + 10 = 22.'),
    q('w2_9', 'What does 5 ** 2 - 5 evaluate to?', 'Compute 5 ** 2 first, then subtract 5.', ['0', '20', '5', '15'], 1, ['5 ** 2 - 5'], '5 ** 2 = 25, and 25 - 5 = 20.'),
    q('w2_10', 'In PEMDAS, which of these has the HIGHEST priority?', 'Think of the M and E in PEMDAS.', ['+', '-', '*', '**'], 3, ['# Highest priority?'], 'Exponents (**) have higher priority than *, +, and -.')
  ],

  /* ==================== WORLD 3: PARENTHESES PEAK (EASY) ==================== */
  [
    q('w3_1', 'What does (2 + 3) * 4 evaluate to?', 'Parentheses always go first!', ['14', '20', '24', '9'], 1, ['(2 + 3) * 4'], '(2 + 3) = 5 runs first, then 5 * 4 = 20.'),
    q('w3_2', 'What does (10 - 2) * 3 evaluate to?', 'Subtract inside the parentheses first.', ['4', '24', '16', '28'], 1, ['(10 - 2) * 3'], '(10 - 2) = 8, then 8 * 3 = 24.'),
    q('w3_3', 'What does (1 + 2) ** 2 evaluate to?', 'Add inside ( ) first, then square it.', ['5', '9', '6', '4'], 1, ['(1 + 2) ** 2'], '(1 + 2) = 3, then 3 ** 2 = 9.'),
    q('w3_4', 'What does 2 * (3 + 4) evaluate to?', 'Evaluate (3 + 4) first.', ['10', '14', '24', '9'], 1, ['2 * (3 + 4)'], '(3 + 4) = 7, then 2 * 7 = 14.'),
    q('w3_5', 'What does (6 + 4) / 2 evaluate to?', 'Evaluate (6 + 4) = 10, then divide by 2 (gives a float!).', ['5', '5.0', '8.0', '8'], 1, ['(6 + 4) / 2'], '(6 + 4) = 10, and 10 / 2 = 5.0.'),
    q('w3_6', 'What does (2 + 3) * (4 + 1) evaluate to?', 'Solve both sets of parentheses, then multiply.', ['15', '25', '17', '20'], 1, ['(2 + 3) * (4 + 1)'], '5 * 5 = 25.'),
    q('w3_7', 'What does 12 - (3 + 4) evaluate to?', 'Solve (3 + 4) first, then subtract from 12.', ['13', '5', '9', '7'], 1, ['12 - (3 + 4)'], '12 - 7 = 5.'),
    q('w3_8', 'What does ((2 + 1) * 3) + 1 evaluate to?', 'Start with the innermost parentheses (2 + 1).', ['10', '9', '7', '12'], 0, ['((2 + 1) * 3) + 1'], '(2 + 1) = 3, 3 * 3 = 9, 9 + 1 = 10.'),
    q('w3_9', 'Which expression equals 18?', 'Test each option carefully.', ['2 + 4 * 3', '(2 + 4) * 3', '2 * 4 + 3', '2 + (4 * 3)'], 1, ['# Target: 18'], '(2 + 4) * 3 = 6 * 3 = 18.'),
    q('w3_10', 'What does 5 * (8 - 8) evaluate to?', 'Inside (8 - 8) is 0.', ['40', '5', '0', '32'], 2, ['5 * (8 - 8)'], '5 * 0 = 0.')
  ],

  /* ==================== WORLD 4: STRING FACTORY (MEDIUM) ==================== */
  [
    q('w4_1', 'What does "Py" + "thon" evaluate to?', '+ joins two strings together.', ['"Py + thon"', '"Python"', '"Py thon"', 'Error'], 1, ['"Py" + "thon"'], '"Py" + "thon" concatenates to "Python".'),
    q('w4_2', 'What does "Ha" * 3 evaluate to?', '* repeats a string.', ['"Ha3"', '"HaHaHa"', '"Ha Ha Ha"', 'Error'], 1, ['"Ha" * 3'], '"Ha" * 3 repeats "Ha" three times: "HaHaHa".'),
    q('w4_3', 'What does "5" + "3" evaluate to?', 'Both are strings because of the quotes!', ['8', '"8"', '"53"', 'Error'], 2, ['"5" + "3"'], 'Adding two strings joins their characters: "53".'),
    q('w4_4', 'What does "Go" + "!" * 2 evaluate to?', '* runs before + even for strings!', ['"Go!Go!"', '"Go!!"', '"Go!2"', 'Error'], 1, ['"Go" + "!" * 2'], '"!" * 2 = "!!" runs first, then "Go" + "!!" = "Go!!".'),
    q('w4_5', 'What does ("A" + "B") * 2 evaluate to?', 'Parentheses join "A" + "B" first, then repeat twice.', ['"ABB"', '"AAB"', '"ABAB"', '"AB2"'], 2, ['("A" + "B") * 2'], '"AB" * 2 = "ABAB".'),
    q('w4_6', 'What does "Hi" * 0 evaluate to?', 'Repeating a string 0 times gives an empty string.', ['"Hi"', '""', '0', 'Error'], 1, ['"Hi" * 0'], 'Multiplying a string by 0 produces the empty string "".'),
    q('w4_7', 'What is the data type of "Byte" + "Bot"?', 'Joining two strings gives a string.', ['int', 'float', 'str', 'bool'], 2, ['"Byte" + "Bot"'], 'String concatenation always returns a str.'),
    q('w4_8', 'What does 2 * "Yo" evaluate to?', 'In Python, int * str works the same as str * int!', ['"YoYo"', '"2Yo"', 'Error', '"Yo2"'], 0, ['2 * "Yo"'], '2 * "Yo" repeats "Yo" twice: "YoYo".'),
    q('w4_9', 'What happens if you run "Age: " + 10?', 'Can Python add a str and an int with +?', ['"Age: 10"', '10', 'TypeError', '"Age: "'], 2, ['"Age: " + 10'], 'Mixing str and int with + raises a TypeError!'),
    q('w4_10', 'What does "7" * 3 evaluate to?', '"7" is a string, not a number.', ['21', '"21"', '"777"', 'Error'], 2, ['"7" * 3'], '"7" * 3 repeats the character "7" three times: "777".')
  ],

  /* ==================== WORLD 5: DIVISION DOCK (MEDIUM) ==================== */
  [
    q('w5_1', 'What does 8 / 2 evaluate to in Python 3?', 'Single slash / ALWAYS returns a float!', ['4', '4.0', '2.0', '0'], 1, ['8 / 2'], '8 / 2 evaluates to 4.0 (a float).'),
    q('w5_2', 'What does 9 // 2 evaluate to?', '// is floor division: it drops the decimal part.', ['4.5', '4', '5', '1'], 1, ['9 // 2'], '9 // 2 = 4 (an int).'),
    q('w5_3', 'What does 7 % 3 evaluate to?', '% (modulo) gives the remainder after division.', ['2', '1', '3', '2.33'], 1, ['7 % 3'], '3 goes into 7 twice (6) with remainder 1.'),
    q('w5_4', 'What is the data type of 5 + 2.0?', 'Mixing int and float produces a float.', ['int', 'float', 'str', 'bool'], 1, ['5 + 2.0'], '5 + 2.0 = 7.0, which is a float.'),
    q('w5_5', 'What does 10 % 2 evaluate to?', '10 divides evenly by 2, so what is the remainder?', ['5', '2', '0', '1'], 2, ['10 % 2'], '10 / 2 has remainder 0, so 10 % 2 = 0.'),
    q('w5_6', 'What does 15 // 4 evaluate to?', 'How many whole times does 4 fit into 15?', ['3.75', '3', '4', '2'], 1, ['15 // 4'], '4 * 3 = 12, so 15 // 4 = 3.'),
    q('w5_7', 'What does 3.0 * 2 evaluate to?', 'float * int gives a float.', ['6', '6.0', '5.0', '3.2'], 1, ['3.0 * 2'], '3.0 * 2 = 6.0 (float).'),
    q('w5_8', 'What does 10 / 2 + 1 evaluate to?', '10 / 2 = 5.0 (float), then add 1.', ['6', '6.0', '5.5', '3.0'], 1, ['10 / 2 + 1'], '5.0 + 1 = 6.0 (float).'),
    q('w5_9', 'Which expression evaluates to an int?', 'Remember / gives float, while // gives int (for two ints).', ['6 / 3', '6.0 + 1', '7 // 2', '4 * 1.0'], 2, ['# Which gives int?'], '7 // 2 evaluates to 3, which is an int.'),
    q('w5_10', 'What does 5 % 10 evaluate to?', '10 fits into 5 zero times, leaving all 5 as remainder!', ['0', '2', '5', '0.5'], 2, ['5 % 10'], '5 = 10 * 0 + 5, so 5 % 10 = 5.')
  ],

  /* ==================== WORLD 6: BOOLEAN BRIDGE (MEDIUM) ==================== */
  [
    q('w6_1', 'What does 10 > 5 evaluate to?', 'Is 10 greater than 5?', ['True', 'False', '10', '5'], 0, ['10 > 5'], '10 is greater than 5, so 10 > 5 is True.'),
    q('w6_2', 'What does 4 == 9 evaluate to?', '== checks if two values are equal.', ['True', 'False', '4', 'Error'], 1, ['4 == 9'], '4 is not equal to 9, so 4 == 9 is False.'),
    q('w6_3', 'What does 7 != 3 evaluate to?', '!= means "not equal to".', ['True', 'False', '4', 'Error'], 0, ['7 != 3'], '7 is not equal to 3, so 7 != 3 is True.'),
    q('w6_4', 'What does 5 >= 5 evaluate to?', '>= means "greater than or equal to".', ['True', 'False', '5', 'Error'], 0, ['5 >= 5'], '5 is equal to 5, so 5 >= 5 is True.'),
    q('w6_5', 'What does 8 < 8 evaluate to?', '< means strictly less than.', ['True', 'False', '8', '0'], 1, ['8 < 8'], '8 is not strictly less than 8, so 8 < 8 is False.'),
    q('w6_6', 'What data type does 3 + 2 == 5 return?', 'Comparisons always return a Boolean.', ['int', 'float', 'str', 'bool'], 3, ['3 + 2 == 5'], '5 == 5 evaluates to True, which is a bool.'),
    q('w6_7', 'What does "cat" == "cat" evaluate to?', 'Two identical strings are equal.', ['True', 'False', '"cat"', 'Error'], 0, ['"cat" == "cat"'], '"cat" == "cat" is True.'),
    q('w6_8', 'What does 5 == 5.0 evaluate to in Python?', 'Python compares numeric value: is 5 equal to 5.0?', ['True', 'False', 'Error', '5.0'], 0, ['5 == 5.0'], '5 and 5.0 have the same numeric value, so 5 == 5.0 is True!'),
    q('w6_9', 'What does 2 + 3 > 10 evaluate to?', 'Arithmetic (+ ) runs before comparison (>).', ['True', 'False', '5', 'Error'], 1, ['2 + 3 > 10'], '2 + 3 = 5, and 5 > 10 is False.'),
    q('w6_10', 'What does "5" == 5 evaluate to?', 'A string "5" is NOT equal to an integer 5.', ['True', 'False', 'Error', '"5"'], 1, ['"5" == 5'], 'Different types (str vs int) are not equal, so "5" == 5 is False.')
  ],

  /* ==================== WORLD 7: LOGIC GATE (MEDIUM) ==================== */
  [
    q('w7_1', 'What does True and False evaluate to?', 'For "and", BOTH sides must be True.', ['True', 'False', 'and', 'Error'], 1, ['True and False'], 'True and False evaluates to False.'),
    q('w7_2', 'What does True or False evaluate to?', 'For "or", at least ONE side must be True.', ['True', 'False', 'or', 'Error'], 0, ['True or False'], 'True or False evaluates to True.'),
    q('w7_3', 'What does not True evaluate to?', '"not" flips a Boolean value.', ['True', 'False', 'None', 'Error'], 1, ['not True'], 'not True flips True to False.'),
    q('w7_4', 'What does not False evaluate to?', '"not" flips False to the opposite.', ['True', 'False', '0', 'Error'], 0, ['not False'], 'not False evaluates to True.'),
    q('w7_5', 'What does (5 > 2) and (3 < 10) evaluate to?', 'Check both comparisons: True and True.', ['True', 'False', '5', '10'], 0, ['(5 > 2) and (3 < 10)'], 'Both 5 > 2 (True) and 3 < 10 (True) are True, so result is True.'),
    q('w7_6', 'What does (4 == 9) or (2 + 2 == 4) evaluate to?', 'False or True = ?', ['True', 'False', '4', 'Error'], 0, ['(4 == 9) or (2 + 2 == 4)'], 'False or True evaluates to True.'),
    q('w7_7', 'What does False and False evaluate to?', 'Both sides are False.', ['True', 'False', 'None', 'Error'], 1, ['False and False'], 'False and False is False.'),
    q('w7_8', 'What does not (10 > 20) evaluate to?', '10 > 20 is False. Flip it with not!', ['True', 'False', '10', '20'], 0, ['not (10 > 20)'], '10 > 20 is False, and not False is True.'),
    q('w7_9', 'If x = 4, what does (x > 0) and (x < 3) evaluate to?', '4 > 0 is True, but 4 < 3 is False.', ['True', 'False', '4', 'Error'], 1, ['x = 4', '(x > 0) and (x < 3)'], 'True and False evaluates to False.'),
    q('w7_10', 'What does True and True and False evaluate to?', 'All three must be True for "and" to be True.', ['True', 'False', 'Error', 'None'], 1, ['True and True and False'], 'True and True is True, then True and False is False.')
  ],

  /* ==================== WORLD 8: CHAIN CANYON (HARD) ==================== */
  [
    q('w8_1', 'What does 1 < 5 < 10 evaluate to?', 'Chained comparison: is 1 < 5 AND 5 < 10?', ['True', 'False', '5', 'Error'], 0, ['1 < 5 < 10'], 'Both 1 < 5 and 5 < 10 are True, so 1 < 5 < 10 is True.'),
    q('w8_2', 'If x = 12, what does 1 < x < 10 evaluate to?', '1 < 12 is True, but is 12 < 10 True?', ['True', 'False', '12', 'Error'], 1, ['x = 12', '1 < x < 10'], '12 < 10 is False, so 1 < 12 < 10 is False.'),
    q('w8_3', 'What does 10 <= 10 < 20 evaluate to?', '10 <= 10 is True, and 10 < 20 is True.', ['True', 'False', '10', '20'], 0, ['10 <= 10 < 20'], 'Both parts are True, so the chained comparison is True.'),
    q('w8_4', 'What does 5 > 3 > 1 evaluate to?', 'Is 5 > 3 AND 3 > 1?', ['True', 'False', '3', 'Error'], 0, ['5 > 3 > 1'], '5 > 3 is True and 3 > 1 is True, so result is True.'),
    q('w8_5', 'What does True or False and False evaluate to?', '"and" has higher precedence than "or"!', ['True', 'False', 'Error', 'None'], 0, ['True or False and False'], 'False and False = False first; then True or False = True.'),
    q('w8_6', 'What does not False and False evaluate to?', '"not" runs before "and"!', ['True', 'False', 'Error', 'None'], 1, ['not False and False'], 'not False = True first; then True and False = False.'),
    q('w8_7', 'If a = 2 and b = 3, what does a < b < 5 evaluate to?', 'Plug in a = 2 and b = 3: 2 < 3 < 5.', ['True', 'False', '3', 'Error'], 0, ['a = 2', 'b = 3', 'a < b < 5'], '2 < 3 and 3 < 5 are both True!'),
    q('w8_8', 'What does 3 == 3 != 4 evaluate to?', 'Chained: 3 == 3 (True) and 3 != 4 (True).', ['True', 'False', 'Error', '3'], 0, ['3 == 3 != 4'], 'Both 3 == 3 and 3 != 4 are True, so result is True.'),
    q('w8_9', 'What does (True or False) and False evaluate to?', 'Parentheses force "or" to run first!', ['True', 'False', 'Error', 'None'], 1, ['(True or False) and False'], '(True or False) = True, then True and False = False.'),
    q('w8_10', 'What does 1 + 2 < 4 < 2 * 3 evaluate to?', 'Arithmetic runs before comparisons: 3 < 4 < 6.', ['True', 'False', '4', 'Error'], 0, ['1 + 2 < 4 < 2 * 3'], '3 < 4 < 6 is True!')
  ],

  /* ==================== WORLD 9: BUG BUSTER BAY (HARD) ==================== */
  [
    q('w9_1', 'Which expression causes a TypeError?', 'You cannot add a str and an int with +.', ['"Hi" * 3', '"Hi" + "3"', '"Hi" + 3', '3 * "Hi"'], 2, ['# Spot the TypeError'], '"Hi" + 3 mixes str and int with +, causing a TypeError.'),
    q('w9_2', 'What happens when Python evaluates 10 / (2 - 2)?', '2 - 2 equals 0!', ['0', '0.0', 'ZeroDivisionError', '10'], 2, ['10 / (2 - 2)'], 'Dividing by 0 raises a ZeroDivisionError.'),
    q('w9_3', 'Which line has a SyntaxError?', 'Compare = (assignment) vs == (comparison).', ['x = 5 == 5', 'x = (5 = 5)', 'x = 5 != 5', 'x = 5 >= 5'], 1, ['# Spot the SyntaxError'], 'Single = cannot be used inside (5 = 5); use == instead.'),
    q('w9_4', 'What does 2 ** 3 ** 2 evaluate to?', 'Exponents (**) evaluate RIGHT to LEFT: 3 ** 2 first!', ['64', '512', '12', '36'], 1, ['2 ** 3 ** 2'], '3 ** 2 = 9 first, then 2 ** 9 = 512!'),
    q('w9_5', 'What happens if you run "10" - "5"?', 'Strings support + and *, NOT subtraction -.', ['5', '"5"', 'TypeError', '105'], 2, ['"10" - "5"'], 'You cannot subtract strings; Python raises a TypeError.'),
    q('w9_6', 'What does "Hi" * 2.5 cause?', 'You can only multiply a string by an int, not a float.', ['"HiHi"', '"HiHiHi"', 'TypeError', '5.0'], 2, ['"Hi" * 2.5'], 'Multiplying a str by a float raises a TypeError.'),
    q('w9_7', 'Which fix makes "Score: " + 100 work without crashing?', 'Both sides of + must be strings.', ['"Score: " + "100"', '"Score: " - 100', 'Score: + 100', '"Score: " / 100'], 0, ['# Bug: "Score: " + 100'], 'Wrapping 100 in quotes ("100") makes both sides strings!'),
    q('w9_8', 'Why does True AND False cause a SyntaxError?', 'Check the capitalization of Python keywords.', ['True should be true', 'AND should be and', 'False should be false', 'Needs parentheses'], 1, ['True AND False'], 'Logical operators (and, or, not) must be lowercase in Python.'),
    q('w9_9', 'What does 5 // 0 cause?', 'Floor division by zero is still division by zero!', ['0', '0.0', 'ZeroDivisionError', 'None'], 2, ['5 // 0'], 'Floor division by 0 raises a ZeroDivisionError.'),
    q('w9_10', 'What does "5" * "2" cause?', 'You cannot multiply two strings together.', ['"10"', '"55"', 'TypeError', '10'], 2, ['"5" * "2"'], 'String * String raises a TypeError; one side must be an int.')
  ],

  /* ==================== WORLD 10: ENGINE MASTER CORE (HARD) ==================== */
  [
    q('w10_1', 'What is printed? x = 3; y = x + 2 * 4; print(y)', '2 * 4 runs first, then add x (3).', ['20', '11', '14', '9'], 1, ['x = 3', 'y = x + 2 * 4', 'print(y)'], '2 * 4 = 8, then 3 + 8 = 11.'),
    q('w10_2', 'What is printed? a = (2 + 3) ** 2 - 5; print(a)', '(2 + 3) = 5, 5 ** 2 = 25, minus 5.', ['20', '25', '6', '10'], 0, ['a = (2 + 3) ** 2 - 5', 'print(a)'], '5 ** 2 = 25, and 25 - 5 = 20.'),
    q('w10_3', 'What is the value and type of 12 / 3 + 1?', '12 / 3 = 4.0 (float), then + 1.', ['5 (int)', '5.0 (float)', '4.0 (float)', '3 (int)'], 1, ['12 / 3 + 1'], '12 / 3 is 4.0 (float), and 4.0 + 1 = 5.0 (float).'),
    q('w10_4', 'What is printed? s = "Py"; print(s * 2 + "!")', 's * 2 = "PyPy", then + "!".', ['"Py2!"', 'PyPy!', 'Py!Py!', 'Error'], 1, ['s = "Py"', 'print(s * 2 + "!")'], 'print() displays PyPy! without outer quotes.'),
    q('w10_5', 'What is printed? n = 8; print(5 < n <= 8)', 'Is 5 < 8 AND 8 <= 8?', ['True', 'False', '8', 'Error'], 0, ['n = 8', 'print(5 < n <= 8)'], 'Both 5 < 8 and 8 <= 8 are True, so it prints True.'),
    q('w10_6', 'What is printed? print((10 % 3) + (10 // 3))', '10 % 3 = 1, and 10 // 3 = 3.', ['4', '4.33', '3', '1'], 0, ['print((10 % 3) + (10 // 3))'], '1 + 3 = 4.'),
    q('w10_7', 'What is printed? x = 4; print(x > 2 and not (x == 4))', 'x > 2 is True, x == 4 is True so not(True) is False.', ['True', 'False', '4', 'Error'], 1, ['x = 4', 'print(x > 2 and not (x == 4))'], 'True and False evaluates to False.'),
    q('w10_8', 'What is the result type of (4 + 6) == 10?', '== compares two values.', ['int', 'float', 'str', 'bool'], 3, ['(4 + 6) == 10'], '10 == 10 evaluates to True, which is a bool.'),
    q('w10_9', 'What is printed? a = 2; b = 3; print((a + b) * (b - 1))', 'a + b = 5, b - 1 = 2, then 5 * 2.', ['10', '7', '8', '12'], 0, ['a = 2', 'b = 3', 'print((a + b) * (b - 1))'], '5 * 2 = 10.'),
    q('w10_10', 'Final Boss! What is printed? x = 2; print(x ** 3 + 4 / 2)', '2 ** 3 = 8, 4 / 2 = 2.0, then 8 + 2.0.', ['10', '10.0', '6.0', '12.0'], 1, ['x = 2', 'print(x ** 3 + 4 / 2)'], '8 + 2.0 = 10.0 (float)!')
  ]
];
