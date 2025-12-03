const questions = [
  {
    question: "What is the largest internal organ in the human body?",
    answers: [
      { text: "Lungs", correct: false },
      { text: "Heart", correct: false },
      { text: "Kidneys", correct: false },
      { text: "Liver", correct: true },
    ],
  },
  {
    question: "What is the percentage of the Earth covered by water?",
    answers: [
      { text: "51%", correct: false },
      { text: "61%", correct: false },
      { text: "71%", correct: true },
      { text: "81%", correct: false },
    ],
  },
  {
    question: "Which one of the following scientists invented the World Wide Web?",
    answers: [
      { text: "Tim Berners-Lee", correct: true },
      { text: "Stephen Hawking", correct: false },
      { text: "Alan Turing", correct: false },
      { text: "James D. Watson", correct: false },
    ],
  },
  {
    question: "What is the equivalent of 100 Celsius in Fahrenheit?",
    answers: [
      { text: "152", correct: false },
      { text: "182", correct: false },
      { text: "212", correct: true },
      { text: "232", correct: false },
    ],
  },
  {
    question: "In which Italian city can you find the Colosseum?",
    answers: [
      { text: "Rome", correct: true },
      { text: "Milan", correct: false },
      { text: "Venice", correct: false },
      { text: "Florence", correct: false },
    ],
  },
];

const startContainer = document.getElementById("start-container");
const usernameInput = document.getElementById("username");
const startButton = document.getElementById("start-btn");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const scoreContainer = document.getElementById("score-container");
const scoreElement = document.getElementById("score");
const totalElement = document.getElementById("total");
const playerName = document.getElementById("player-name");
const quiz = document.getElementById("quiz");
const controls = document.querySelector(".controls");

let currentQuestionIndex = 0;
let score = 0;
let username = "";

startButton.addEventListener("click", () => {
  username = usernameInput.value.trim();
  if (!username) {
    alert("Please enter your name to start the quiz!");
    return;
  }
  startContainer.classList.add("hidden");
  quiz.style.display = "block";
  controls.style.display = "flex";
  startQuiz();
});

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.classList.add("hidden");
  scoreContainer.classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", () => selectAnswer(button, answer.correct));
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.classList.add("hidden");
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(button, correct) {
  const allButtons = answerButtons.children;
  for (let btn of allButtons) {
    btn.disabled = true;
    if (btn.textContent === button.textContent) {
      btn.classList.add(correct ? "correct" : "wrong");
    }
  }
  if (correct) score++;
  nextButton.classList.remove("hidden");
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  quiz.style.display = "none";
  controls.style.display = "none";      
  scoreContainer.classList.remove("hidden");
  playerName.textContent = username;
  scoreElement.textContent = score;
  totalElement.textContent = questions.length;
}

restartButton.addEventListener("click", () => {
  scoreContainer.classList.add("hidden");
  startContainer.classList.remove("hidden");
  usernameInput.value = "";
  currentQuestionIndex = 0;
  score = 0;
});
