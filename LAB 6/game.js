// Game state variables
let gameStarted = false;
let playerName = "";
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Image mapping for each choice
const imageMap = {
  rock: "rock.jpg",
  paper: "paper.jpg",
  scissors: "scissor.jpg"
};

// Start the game after validating player name
function startGame() {
  const input = document.getElementById("playerName").value.trim();
  if (input === "") {
    alert("Please enter your name.");
    return;
  }

  playerName = input;
  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + playerName + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date();
}

// Pick a random choice for the computer
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const index = Math.floor(Math.random() * 3);
  return choices[index];
}

// Play one round and update UI, score, and history
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update images and labels
  document.getElementById("playerImg").src = imageMap[playerChoice];
  document.getElementById("computerImg").src = imageMap[computerChoice];
  document.getElementById("playerLabel").innerHTML = playerChoice.toUpperCase();
  document.getElementById("computerLabel").innerHTML = computerChoice.toUpperCase();

  let outcome = "";
  const resultEl = document.getElementById("result");

  if (playerChoice === computerChoice) {
    outcome = "Draw";
    draws++;
    resultEl.innerHTML = "Round " + roundCount + ": It's a Draw!";
    resultEl.style.color = "grey";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    wins++;
    resultEl.innerHTML = "Round " + roundCount + ": " + playerName + " Wins!";
    resultEl.style.color = "green";
  } else {
    outcome = "Lose";
    losses++;
    resultEl.innerHTML = "Round " + roundCount + ": Computer Wins!";
    resultEl.style.color = "red";
  }

  // Store result and update scoreboard
  results.push(outcome);
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Append row to history table
  const historyBody = document.getElementById("historyBody");
  historyBody.innerHTML +=
    "<tr>" +
    "<td>" + roundCount + "</td>" +
    "<td>" + playerChoice + "</td>" +
    "<td>" + computerChoice + "</td>" +
    "<td>" + outcome + "</td>" +
    "</tr>";
}

// Count wins with a for loop and display win percentage
function showSummary() {
  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const totalRounds = results.length;
  const percentage = totalRounds === 0 ? 0 : Math.round((winCount / totalRounds) * 100);
  document.getElementById("summary").innerHTML =
    "You played " + totalRounds + " rounds and won " + percentage + "%.";
}

// Reset scores, history, and summary
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = "0";
  document.getElementById("losses").innerHTML = "0";
  document.getElementById("draws").innerHTML = "0";
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").style.color = "";
  document.getElementById("summary").innerHTML = "";
  document.getElementById("playerImg").src = imageMap.rock;
  document.getElementById("computerImg").src = imageMap.rock;
  document.getElementById("playerLabel").innerHTML = "ROCK";
  document.getElementById("computerLabel").innerHTML = "ROCK";
}
