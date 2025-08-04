export function Triqui() {
    return {
        setupHtml: `
            <div class="game-container triqui">
                <h2>Triqui (Tic-Tac-Toe)</h2>
                <div class="board" id="triqui-board">
                    <div class="cell" data-index="0"></div>
                    <div class="cell" data-index="1"></div>
                    <div class="cell" data-index="2"></div>
                    <div class="cell" data-index="3"></div>
                    <div class="cell" data-index="4"></div>
                    <div class="cell" data-index="5"></div>
                    <div class="cell" data-index="6"></div>
                    <div class="cell" data-index="7"></div>
                    <div class="cell" data-index="8"></div>
                </div>
                <button id="startTriqui" class="start-btn">Reiniciar</button>
                <div id="triqui-result"></div>
            </div>
        `
    };
}

export function setupTriqui() {
    let turn = 'X';
    let board = Array(9).fill('');
    const cells = document.querySelectorAll('#triqui-board .cell');
    const result = document.getElementById('triqui-result');
    cells.forEach(cell => {
        cell.textContent = '';
        cell.onclick = () => {
            const idx = cell.getAttribute('data-index');
            if (!board[idx]) {
                board[idx] = turn;
                cell.textContent = turn;
                turn = turn === 'X' ? 'O' : 'X';
                checkWinner();
            }
        };
    });
    document.getElementById('startTriqui').onclick = () => {
        board = Array(9).fill('');
        cells.forEach(cell => cell.textContent = '');
        result.textContent = '';
        turn = 'X';
    };
    function checkWinner() {
        const wins = [
            [0,1,2],[3,4,5],[6,7,8],
            [0,3,6],[1,4,7],[2,5,8],
            [0,4,8],[2,4,6]
        ];
        for (const line of wins) {
            const [a,b,c] = line;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                result.textContent = `¡Ganó ${board[a]}!`;
                cells.forEach(cell => cell.onclick = null);
                return;
            }
        }
        if (board.every(cell => cell)) {
            result.textContent = '¡Empate!';
        }
    }
}




