# Tic-Tac-Toe

An interactive web-based **Tic-Tac-Toe** game built with HTML, CSS, and vanilla JavaScript as **Task 3** of the **Prodigy InfoTech** internship. It supports both local two-player gameplay and a single-player mode against an unbeatable AI opponent powered by the Minimax algorithm.

## Features

- **Two-Player Mode**: Play locally with a friend, alternating turns between `X` and `O`.
- **Play vs Computer Mode**: Challenge an AI opponent (`O`) that evaluates optimal moves using the **Minimax** algorithm.
- **Automatic Win & Draw Detection**: Checks all row, column, and diagonal winning combinations after each move and detects draws when the board is full.
- **Game Controls**: Switch between modes at any time (automatically resets the board) or use the **Restart Game** button to start a fresh round.
- **Responsive Clean UI**: 3×3 CSS Grid board with hover feedback and live turn/result status display.

## Project Structure

```text
Tic-Tac-Toe/
├── README.md
└── tic-tac-toe/
    ├── index.html   # Game layout, mode selector, board grid, and status controls
    ├── style.css    # Board grid layout, cell styling, and hover effects
    └── script.js    # Game state management, win/draw checks, and Minimax AI
```

## Getting Started

No build tools, package managers, or external dependencies are required.

1. Clone the repository:
   ```bash
   git clone https://github.com/Mathan-1002/Tic-Tac-Toe.git
   ```
2. Navigate to the project folder and open `tic-tac-toe/index.html` in your web browser:
   ```bash
   cd Tic-Tac-Toe/tic-tac-toe
   ```
   Double-click `index.html` or serve the directory with any static file server.

## How to Play

1. Choose a mode at the top: **Two Player** (default) or **Play vs Computer**.
2. Click any empty cell on the 3×3 board to place your mark (`X` always goes first).
3. In **Play vs Computer** mode, the AI (`O`) responds immediately with its optimal move.
4. Click **Restart Game** or switch modes to reset the board and play again.

## Technologies Used

- **HTML5**
- **CSS3** (Flexbox & CSS Grid)
- **JavaScript (ES6+)**
