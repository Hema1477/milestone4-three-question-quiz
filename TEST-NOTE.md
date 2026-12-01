# Milestone 4 — Three-question quiz

## What I changed
I completed the supplied JavaScript so it displays the provided three questions and answer buttons, gives correct/incorrect feedback, counts only the first answer for each question, and shows the final score out of 3 after the last question.

## Test runs to perform and record

Please run these in your browser before submitting. The results below are expected outcomes, not a claim that I performed the browser tests for you.

### All-correct run
- Question 1: choose `h1` — Correct
- Question 2: choose `CSS` — Correct
- Question 3: choose `7` — Correct
- Expected final score: **3 out of 3**

### Mixed-answer run
- Question 1: choose `h1` — Correct
- Question 2: choose `SQL` — Incorrect
- Question 3: choose `7` — Correct
- Expected final score: **2 out of 3**

### Boundary check
After selecting an answer, try clicking another answer button. The other buttons should be disabled and the score should not increase twice. Also check that Next is disabled until an answer is selected.

## What I learned
I learned how to create buttons with JavaScript, handle click events, update a score, and prevent a question from being counted more than once.
