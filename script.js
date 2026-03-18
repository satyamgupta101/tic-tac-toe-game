const cells = document.querySelectorAll(".cell");
const winnerText = document.querySelector(".winner-message");
const resetBtn = document.querySelector(".reset-btn");

let currentPlayer = "X";
let gameActive = true;

// Winning combinations
const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // rows

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // columns

  [0, 4, 8],
  [2, 4, 6] // diagonals
];

// Add click event to each cell
cells.forEach((cell, index) => {
  cell.addEventListener("click", () => handleClick(cell, index));
});

function handleClick(cell, index) {
  // prevent override & stop if game finished
  if (cell.innerText !== "" || !gameActive) return;

  // mark X or O
  cell.innerText = currentPlayer;

  // check winner
  if (checkWinner()) {
    winnerText.innerText = `🏆 Winner: ${currentPlayer}`;
    gameActive = false;
    return;
  }

  // check draw
  if (isDraw()) {
    winnerText.innerText = "😐 It's a Draw!";
    gameActive = false;
    return;
  }

  // switch player
  currentPlayer = currentPlayer === "X" ? "O" : "X";
}

// Check winner
function checkWinner() {
  return winningPatterns.some(pattern => {
    const [a, b, c] = pattern;

    return (
      cells[a].innerText !== "" &&
      cells[a].innerText === cells[b].innerText &&
      cells[a].innerText === cells[c].innerText
    );
  });
}

// Check draw
function isDraw() {
  return [...cells].every(cell => cell.innerText !== "");
}

// Reset game
resetBtn.addEventListener("click", resetGame);

function resetGame() {
  cells.forEach(cell => {
    cell.innerText = "";
  });

  currentPlayer = "X";
  gameActive = true;
  winnerText.innerText = "🏆 Winner:";
}