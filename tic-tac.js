const cells = document.querySelectorAll("[data-cell]");
const board = document.getElementById("board");
const message = document.getElementById("message");

let isPlayerTurn = true;
const PLAYER = "X";
const COMPUTER = "O";

const WIN_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function startGame() {
  isPlayerTurn = true;
  message.innerText = '';
  cells.forEach(cell => {
    cell.innerText = "";
    cell.classList.remove("x", "o");
    cell.addEventListener("click", handleClick, { once: true });
  });
}

function handleClick(e) {
  const cell = e.target;
  if (!isPlayerTurn) return;

  cell.innerText = PLAYER;
  cell.classList.add("x");

  if (checkWin(PLAYER)) {
    endGame(`${PLAYER} Wins!`);
    return;
  }

  if (isDraw()) {
    endGame("It's a Draw!");
    return;
  }

  isPlayerTurn = false;

  setTimeout(() => {
    computerMove();
    isPlayerTurn = true;
  }, 500);
}

function computerMove() {
  const availableCells = [...cells].filter(cell => cell.innerText === "");
  if (availableCells.length === 0) return;

  // Pick a random empty cell
  const randomCell = availableCells[Math.floor(Math.random() * availableCells.length)];
  randomCell.innerText = COMPUTER;
  randomCell.classList.add("o");
  randomCell.removeEventListener("click", handleClick);

  if (checkWin(COMPUTER)) {
    endGame(`${COMPUTER} Wins!`);
    return;
  }

  if (isDraw()) {
    endGame("It's a Draw!");
  }
}

function checkWin(player) {
  return WIN_COMBINATIONS.some(combination => {
    return combination.every(index => {
      return cells[index].innerText === player;
    });
  });
}

function isDraw() {
  return [...cells].every(cell => cell.innerText === "X" || cell.innerText === "O");
}

function endGame(result) {
  message.innerText = result;
  cells.forEach(cell => cell.removeEventListener("click", handleClick));
}

// Start the game initially
startGame();
