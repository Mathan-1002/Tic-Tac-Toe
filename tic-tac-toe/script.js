const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const modeRadios = document.querySelectorAll('input[name="mode"]');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let mode = 'two'; // default mode

const winningConditions = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
];

// Listen for mode change
modeRadios.forEach(radio => {
    radio.addEventListener('change', () => {
        mode = document.querySelector('input[name="mode"]:checked').value;
        resetGame();
    });
});

function handleCellClick(e) {
    const index = e.target.dataset.index;
    if (board[index] !== '' || !gameActive) return;

    makeMove(index, currentPlayer);

    // If single-player mode and game is still active, let AI play
    if (mode === 'single' && gameActive && currentPlayer === 'O') {
        const aiMove = getBestMove();
        makeMove(aiMove, 'O');
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;
    checkWinner(player);

    if (gameActive) {
        currentPlayer = (player === 'X') ? 'O' : 'X';
        status.textContent = `${currentPlayer}'s turn`;
    }
}

function checkWinner(player) {
    let roundWon = false;
    for (let condition of winningConditions) {
        const [a,b,c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        status.textContent = `${player} wins!`;
        gameActive = false;
        return;
    }

    if (!board.includes('')) {
        status.textContent = "It's a draw!";
        gameActive = false;
        return;
    }
}

// Minimax AI: returns the best move for the computer
function getBestMove() {
    let bestScore = -Infinity;
    let move;
    for (let i = 0; i < board.length; i++) {
        if (board[i] === '') {
            board[i] = 'O';
            let score = minimax(board, 0, false);
            board[i] = '';
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }
    return move;
}

// Minimax algorithm
function minimax(newBoard, depth, isMaximizing) {
    let result = checkWinnerForMinimax(newBoard);
    if (result !== null) {
        const scores = { 'X': -10, 'O': 10, 'draw': 0 };
        return scores[result];
    }

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < newBoard.length; i++) {
            if (newBoard[i] === '') {
                newBoard[i] = 'O';
                let score = minimax(newBoard, depth + 1, false);
                newBoard[i] = '';
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < newBoard.length; i++) {
            if (newBoard[i] === '') {
                newBoard[i] = 'X';
                let score = minimax(newBoard, depth + 1, true);
                newBoard[i] = '';
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

// Helper function to check winner for minimax
function checkWinnerForMinimax(b) {
    for (let condition of winningConditions) {
        const [a,b1,c] = condition;
        if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
            return b[a];
        }
    }
    if (!b.includes('')) return 'draw';
    return null;
}

// Reset game
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    currentPlayer = 'X';
    cells.forEach(cell => cell.textContent = '');
    status.textContent = `${currentPlayer}'s turn`;
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);

status.textContent = `${currentPlayer}'s turn`;
