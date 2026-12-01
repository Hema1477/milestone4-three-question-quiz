const questions = [
  { text: 'Which tag is a heading?', choices: ['h1', 'p', 'div'], answer: 0 },
  { text: 'Which language styles a page?', choices: ['CSS', 'SQL', 'C++'], answer: 0 },
  { text: 'How many days in a week?', choices: ['5', '7', '9'], answer: 1 }
];

let index = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const feedbackEl = document.getElementById('feedback');
const nextButton = document.getElementById('next');
const scoreEl = document.getElementById('score');
const progressEl = document.getElementById('progress');

function renderQuestion() {
  const current = questions[index];
  questionEl.textContent = current.text;
  progressEl.textContent = `Question ${index + 1} of ${questions.length}`;
  feedbackEl.textContent = '';
  scoreEl.textContent = '';
  answersEl.replaceChildren();
  answered = false;
  nextButton.disabled = true;
  nextButton.textContent = index === questions.length - 1 ? 'Finish quiz' : 'Next';

  current.choices.forEach((choice, choiceIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-button';
    button.textContent = choice;
    button.addEventListener('click', () => chooseAnswer(choiceIndex));
    answersEl.appendChild(button);
  });
}

function chooseAnswer(choiceIndex) {
  // Ignore additional clicks so each question is scored only once.
  if (answered) return;

  answered = true;
  const current = questions[index];
  const isCorrect = choiceIndex === current.answer;

  if (isCorrect) {
    score += 1;
    feedbackEl.textContent = 'Correct!';
  } else {
    feedbackEl.textContent = `Incorrect. The correct answer is ${current.choices[current.answer]}.`;
  }

  // Disable every answer after the first selection.
  answersEl.querySelectorAll('button').forEach((button) => {
    button.disabled = true;
  });
  nextButton.disabled = false;
}

nextButton.addEventListener('click', () => {
  // Do not move forward until the current question has been answered.
  if (!answered) return;

  if (index < questions.length - 1) {
    index += 1;
    renderQuestion();
    return;
  }

  questionEl.textContent = 'Quiz complete!';
  progressEl.textContent = 'You answered all three questions.';
  answersEl.replaceChildren();
  feedbackEl.textContent = '';
  nextButton.hidden = true;
  let resultMessage = '';

if (score === 3) {
  resultMessage = '🎉😄🏆 — All answers correct!';
} else if (score === 2) {
  resultMessage = '😊👍 — Good job! One answer was incorrect.';
} else if (score === 1) {
  resultMessage = '🙂💪 — Keep practising!';
} else {
  resultMessage = '💪📚 — Try again!';
}

scoreEl.textContent = `Your score: ${score}/${questions.length} ${resultMessage}`;
});

renderQuestion();
