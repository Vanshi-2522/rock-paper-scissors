// LOAD SCORE FROM LOCAL STORAGE
let userScore = Number(localStorage.getItem("userScore")) || 0;
let compScore = Number(localStorage.getItem("compScore")) || 0;

let timeLeft = 5;
let timer;

let isPaused = false;

// SELECT ELEMENTS
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");

const userScorePara = document.querySelector(".user-score");
const compScorePara = document.querySelector(".computer-score");

const userChoiceText = document.querySelector(".user-choice");
const compChoiceText = document.querySelector(".comp-choice");

const timerText = document.querySelector(".timer");

// SHOW STORED SCORE
userScorePara.innerText = userScore;
compScorePara.innerText = compScore;

// EMOJI MAP
const choiceEmoji = {
  rock: "✊",
  paper: "📃",
  scissors: "✂️",
};

// GENERATE COMPUTER CHOICE
const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const random = Math.floor(Math.random() * 3);
  return options[random];
};

// DRAW FUNCTION
const drawGame = () => {
  msg.innerText = "It's a Draw!";
  msg.style.backgroundColor = "gray";
};

// SHOW WINNER
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;

    msg.innerText = "You Win! 🎉";
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;

    msg.innerText = "You Lose! 😢";
    msg.style.backgroundColor = "darkred";
  }

  // SAVE SCORE
  localStorage.setItem("userScore", userScore);
  localStorage.setItem("compScore", compScore);
};

// MAIN GAME FUNCTION
const playGame = (userChoice) => {
  clearInterval(timer);

  const compChoice = genCompChoice();

  // SHOW CHOICES
  userChoiceText.innerText = `You: ${choiceEmoji[userChoice]}`;
  compChoiceText.innerText = `Computer: ${choiceEmoji[compChoice]}`;

  // REMOVE OLD EFFECT
  choices.forEach((c) => c.classList.remove("win", "lose"));

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin;

    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "rock" ? true : false;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }

    // HIGHLIGHT RESULT
    document.getElementById(userChoice).classList.add(userWin ? "win" : "lose");

    showWinner(userWin, userChoice, compChoice);
  }

  // START NEXT ROUND TIMER
  startTimer();
};

// TIMER FUNCTION
function startTimer() {
  clearInterval(timer);

  timeLeft = 5;

  timerText.innerText = "Time Left: " + timeLeft;

  timer = setInterval(() => {
    timeLeft--;

    timerText.innerText = "Time Left: " + timeLeft;

    if (timeLeft === 0) {
      msg.innerText = "⏰ Too Slow! Computer Wins";
      msg.style.backgroundColor = "red";

      compScore++;
      compScorePara.innerText = compScore;

      localStorage.setItem("compScore", compScore);

      // RESET DISPLAY
      userChoiceText.innerText = "You: ❓";
      compChoiceText.innerText = "Computer: ❓";

      clearInterval(timer);

      // START NEXT ROUND
      setTimeout(startTimer, 1000);
    }
  }, 1000);
}

// CLICK EVENTS
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    // stop playing if paused
    if (isPaused) {
      return;
    }

    const userChoice = choice.getAttribute("id");

    playGame(userChoice);
  });
});

// RESET SCORE BUTTON
document.querySelector(".reset").addEventListener("click", () => {
  userScore = 0;
  compScore = 0;

  userScorePara.innerText = 0;
  compScorePara.innerText = 0;

  localStorage.clear();

  msg.innerText = "Score Reset!";
  msg.style.backgroundColor = "black";

  // reset choices display
  userChoiceText.innerText = "You: ❓";
  compChoiceText.innerText = "Computer: ❓";

  // restart timer from 5
  startTimer();
});

//  Pause Btn

const pauseBtn = document.querySelector(".pause");

pauseBtn.addEventListener("click", () => {
  if (isPaused) {
    startTimer();
    pauseBtn.innerText = "Pause";
    isPaused = false;
  } else {
    clearInterval(timer);
    pauseBtn.innerText = "Resume";
    isPaused = true;
  }
});

// START TIMER WHEN PAGE LOADS
startTimer();
