document.addEventListener('DOMContentLoaded', () => {
            const game = new TriquiGame();
            game.init();
        });

        class TriquiGame {
            constructor() {
                this.turn = 'X';
                this.board = Array(9).fill('');
                this.gameActive = true;
                this.winPatterns = [
                    [0, 1, 2], [3, 4, 5], [6, 7, 8], // horizontales
                    [0, 3, 6], [1, 4, 7], [2, 5, 8], // verticales
                    [0, 4, 8], [2, 4, 6]             // diagonales
                ];
            }

            init() {
                this.createBoard();
                this.setupEventListeners();
                this.updateTurnIndicator();
            }

            createBoard() {
                const boardElement = document.getElementById('triqui-board');
                boardElement.innerHTML = '';
                
                for (let i = 0; i < 9; i++) {
                    const cell = document.createElement('div');
                    cell.className = 'cell';
                    cell.dataset.index = i;
                    boardElement.appendChild(cell);
                }
            }

            setupEventListeners() {
                const cells = document.querySelectorAll('#triqui-board .cell');
                cells.forEach(cell => {
                    cell.addEventListener('click', () => this.handleCellClick(cell));
                });

                document.getElementById('startTriqui').addEventListener('click', () => this.resetGame());
            }

            handleCellClick(cell) {
                if (!this.gameActive) return;
                
                const index = parseInt(cell.dataset.index);
                
                if (this.board[index] !== '') return;
                
                this.board[index] = this.turn;
                cell.textContent = this.turn;
                cell.classList.add(this.turn.toLowerCase());
                
                this.checkGameResult();
                
                if (this.gameActive) {
                    this.turn = this.turn === 'X' ? 'O' : 'X';
                    this.updateTurnIndicator();
                }
            }

            checkGameResult() {
                // Verificar si hay un ganador
                for (const pattern of this.winPatterns) {
                    const [a, b, c] = pattern;
                    if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                        this.endGame(`¡Ganador: ${this.board[a]}!`, 'win');
                        this.highlightWinningCells(pattern);
                        return;
                    }
                }
                
                // Verificar empate
                if (!this.board.includes('')) {
                    this.endGame('¡Empate!', 'draw');
                }
            }

            highlightWinningCells(cells) {
                cells.forEach(index => {
                    document.querySelector(`.cell[data-index="${index}"]`).style.backgroundColor = '#d4edda';
                });
            }

            endGame(message, resultClass) {
                this.gameActive = false;
                const resultElement = document.getElementById('triqui-result');
                resultElement.textContent = message;
                resultElement.className = `result ${resultClass}`;
            }

            updateTurnIndicator() {
                const turnIndicator = document.querySelector('.turn-indicator span');
                turnIndicator.textContent = this.turn;
                turnIndicator.className = this.turn === 'X' ? 'x-turn' : 'o-turn';
            }

            resetGame() {
                this.turn = 'X';
                this.board = Array(9).fill('');
                this.gameActive = true;
                
                const cells = document.querySelectorAll('#triqui-board .cell');
                cells.forEach(cell => {
                    cell.textContent = '';
                    cell.className = 'cell';
                    cell.style.backgroundColor = '';
                });
                
                document.getElementById('triqui-result').textContent = '';
                document.getElementById('triqui-result').className = 'result';
                this.updateTurnIndicator();
            }
        }