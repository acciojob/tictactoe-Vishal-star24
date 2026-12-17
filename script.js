// STEP - 1 (Select all elements)
const Player1 = document.getElementById("player-1");
const Player2 = document.getElementById("player-2");
const button = document.getElementById("submit-btn");
const login = document.getElementById("login");
const game = document.getElementById("game");
const message = document.querySelector(".message");
const AllCells = document.querySelectorAll(".cells");

// STEP - 2 (Implementing click event on button)
let plr1;
let plr2;

button.addEventListener("click", () => {

    plr1 = Player1.value;
    plr2 = Player2.value;

    login.style.display = "none";
    game.style.display = "block";

    // STEP - 3 (Current player's turn)
    message.innerText = `${plr1}, you're up`;
});

// STEP - 4 (Winning combinations)
const winner = [
    // Rows Winner Combination
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    // Columns Winner Combination
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9],
    // Diagonal Winner Combination
    [1, 5, 9],
    [3, 5, 7]
];

// STEP - 5 (Cell click: X/O display)
let turn = 1;
let gameOver = false;

AllCells.forEach((v) => {
    v.addEventListener("click", (e) => {

        // Check if game is over
        if (gameOver) {
            return;
        }

        // Check if cell is already occupied
        if (e.target.innerText !== "") {
            return;
        }

        // Check maximum 9 moves
        if (turn > 9) {
            return;
        }

        // Display X/O
        if (turn % 2 === 0) {
            e.target.innerText = "O";
        } else {
            e.target.innerText = "X";
        }

        let winnerFound = false;

        winner.forEach((cells) => {

            const cell1 = document.getElementById(cells[0]);
            const cell2 = document.getElementById(cells[1]);
            const cell3 = document.getElementById(cells[2]);

            if (
                cell1.innerText === cell2.innerText &&
                cell2.innerText === cell3.innerText &&
                cell1.innerText !== ""
            ) {

                winnerFound = true;

                // Highlight winning cells
                cell1.classList.add("winner-cell");
                cell2.classList.add("winner-cell");
                cell3.classList.add("winner-cell");

                // STEP - 6 (Winner announcement)
                if (cell1.innerText === "X") {
                    message.innerText = `${plr1}, congratulations you won!`;
                } else {
                    message.innerText = `${plr2}, congratulations you won!`;
                }

            }

        });

        // Stop game if winner is found
        if (winnerFound) {
            gameOver = true;
            return;
        }

        // Check draw condition
        if (turn === 9) {
            message.innerText = "It's a draw!";
            gameOver = true;
            return;
        }

        // Increment turn
        turn++;

        // Show next player's turn
        if (turn % 2 === 0) {
            message.innerText = `${plr2}, you're up`;
        } else {
            message.innerText = `${plr1}, you're up`;
        }

    });

});
