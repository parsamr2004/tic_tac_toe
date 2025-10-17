const statusDisplay = document.querySelector('.game--status');

let currentPlayer = 'X';
let gameState = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let cellCount = 0;

const currentPlayerTurn = () => `It's ${currentPlayer}'s turn`;

statusDisplay.innerHTML = currentPlayerTurn();

function handleCellPlayed(clickedCell, clickedCellIndex) {
  gameState[clickedCellIndex] = currentPlayer;
  clickedCell.innerHTML = currentPlayer;

  cellCount++;

  if (gameState[0] === gameState[1] && gameState[1] === gameState[2] && gameState[0] !== "") {
    gameActive = false;
    statusDisplay.innerHTML = `Player ${gameState[0]} has won`;
  } else if (gameState[3] === gameState[4] && gameState[4] === gameState[5] && gameState[3] !== "") {
    gameActive = false;
    statusDisplay.innerHTML = `Player ${gameState[3]} has won`;
  } else if (gameState[6] === gameState[7] && gameState[7] === gameState[8] && gameState[6] !== "") {
    gameActive = false;
    statusDisplay.innerHTML = `Player ${gameState[6]} has won`;
  } else if (gameState[0] === gameState[3] && gameState[3] === gameState[6] && gameState[0] !== "") {
    gameActive = false;
    statusDisplay.innerHTML = `Player ${gameState[0]} has won`;
  } else if (gameState[1] === gameState[4] && gameState[4] === gameState[7] && gameState[1] !== "") {
    gameActive = false;
    statusDisplay.innerHTML = `Player ${gameState[1]} has won`;
  } else if (gameState[2] === gameState[5] && gameState[5] === gameState[8] && gameState[2] !== "") {
    gameActive = false;
    statusDisplay.innerHTML = `Player ${gameState[2]} has won`;
  } else if (gameState[0] === gameState[4] && gameState[4] === gameState[8] && gameState[0] !== "") {
    gameActive = false;
    statusDisplay.innerHTML = `Player ${gameState[0]} has won`;
  } else if (gameState[2] === gameState[4] && gameState[4] === gameState[6] && gameState[2] !== "") {
    gameActive = false;
    statusDisplay.innerHTML = `Player ${gameState[2]} has won`;
  }
}

function handlePlayerChange() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';

  if (gameActive === true && cellCount !== 9) {
    statusDisplay.innerHTML = currentPlayerTurn();
  } else if (gameActive === true && cellCount === 9) {
    statusDisplay.innerHTML = 'Game ended in a draw';
  }
}

function handleCellClick(clickedCellEvent) {
  const clickedCell = clickedCellEvent.target;
  const clickedCellIndex = parseInt(
    clickedCell.getAttribute('data-cell-index')
  );

  if (gameState[clickedCellIndex] !== '' || gameActive == false) {
    return;
  }

  handleCellPlayed(clickedCell, clickedCellIndex);
  handlePlayerChange();
}

function handleRestartGame() {
  currentPlayer = 'X';
  gameState = ['', '', '', '', '', '', '', '', ''];
  statusDisplay.innerHTML = currentPlayerTurn();
  document.querySelectorAll('.cell').forEach(cell => (cell.innerHTML = ''));
  cellCount = 0;
  gameActive = true;
}

document
  .querySelectorAll('.cell')
  .forEach(cell => cell.addEventListener('click', handleCellClick));
document
  .querySelector('.game--restart')
  .addEventListener('click', handleRestartGame);
