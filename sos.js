const gameBoard = document.getElementById('game-board');
const messageElement = document.getElementById('game-message');
const resetButton = document.getElementById('reset-button');
const cells = [];
const boardState = [
    ['', '', ''],
    ['', '', ''],
    ['', '', '']
];

let currentPlayer = 'X';
let isGameActive = true;

// Define all possible winning combinations (indices of the boardState array)
const winningCombos = [
    // Rows
    [[0, 0], [0, 1], [0, 2]],
    [[1, 0], [1, 1], [1, 2]],
    [[2, 0], [2, 1], [2, 2]],
    // Columns
    [[0, 0], [1, 0], [2, 0]],
    [[0, 1], [1, 1], [2, 1]],
    [[0, 2], [1, 2], [2, 2]],
    // Diagonals
    [[0, 0], [1, 1], [2, 2]],
    [[0, 2], [1, 1], [2, 0]]
];

/**
 * Initializes the game board by creating 9 cell elements.
 */
function createBoard() {
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.addEventListener('click', handleCellClick);
            gameBoard.appendChild(cell);
            cells.push(cell); // Store reference to the DOM element
        }
    }
}

/**
 * Handles a player clicking on a cell.
 * @param {Event} event - The click event.
 */
function handleCellClick(event) {
    if (!isGameActive) return;

    const cell = event.target;
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);

    // Check if the cell is already occupied
    if (boardState[row][col] === '') {
        // Update state and UI
        boardState[row][col] = currentPlayer;
        cell.textContent = currentPlayer;
        cell.dataset.player = currentPlayer; // Optional: for CSS styling

        // Check for win or draw
        if (checkWin()) {
            endGame(false);
        } else if (checkDraw()) {
            endGame(true);
        } else {
            // Switch turn
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            messageElement.textContent = `Player ${currentPlayer}'s Turn`;
        }
    }
}

/**
 * Checks if the current player has won the game.
 * @returns {boolean} True if the current player won, otherwise false.
 */
function checkWin() {
    for (const combo of winningCombos) {
        const [a, b, c] = combo;

        // Check if all three cells in the combo have the current player's mark
        if (boardState[a[0]][a[1]] === currentPlayer &&
            boardState[b[0]][b[1]] === currentPlayer &&
            boardState[c[0]][c[1]] === currentPlayer) {

            // Highlight the winning cells
            combo.forEach(([r, c]) => {
                const cellIndex = r * 3 + c;
                cells[cellIndex].classList.add('winning-cell');
            });
            return true;
        }
    }
    return false;
}

/**
 * Checks if the game has ended in a draw (all cells filled, no winner).
 * @returns {boolean} True if it's a draw, otherwise false.
 */
function checkDraw() {
    // Check if every cell is filled
    return boardState.flat().every(cell => cell !== '');
}

/**
 * Ends the game and updates the message.
 * @param {boolean} isDraw - True if the game is a draw.
 */
function endGame(isDraw) {
    isGameActive = false;
    if (isDraw) {
        messageElement.textContent = "It's a Draw! 🤝";
    } else {
        messageElement.textContent = `YOU WON.... 🥳🤩 ${currentPlayer} `;
    }
}

/**
 * Resets the game state and board UI.
 */
function resetGame() {
    // Reset state variables
    currentPlayer = 'X';
    isGameActive = true;
    
    // Clear the board state array
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            boardState[r][c] = '';
        }
    }

    // Clear the UI and remove winning highlights
    cells.forEach(cell => {
        cell.textContent = '';
        cell.removeAttribute('data-player');
        cell.classList.remove('winning-cell');
    });

    // Reset message
    messageElement.textContent = `Player ${currentPlayer}'s Turn`;
}

// Set up event listener for the reset button
resetButton.addEventListener('click', resetGame);

// Initial game setup
createBoard();