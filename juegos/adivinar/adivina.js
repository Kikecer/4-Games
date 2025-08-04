document.addEventListener('DOMContentLoaded', () => {
            const game = new GuessNumberGame();
            game.init();
        });

        class GuessNumberGame {
            constructor() {
                this.secretNumber = 0;
                this.attempts = 0;
                this.minRange = 1;
                this.maxRange = 100;
                this.gameOver = false;
            }

            init() {
                this.resetGame();
                this.setupEventListeners();
            }

            setupEventListeners() {
                document.getElementById('checkGuess').addEventListener('click', () => this.checkGuess());
                document.getElementById('startAdivina').addEventListener('click', () => this.resetGame());
                
                // Permitir usar la tecla Enter para adivinar
                document.getElementById('guessInput').addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        this.checkGuess();
                    }
                });
            }

            checkGuess() {
                if (this.gameOver) return;
                
                const input = document.getElementById('guessInput');
                const resultDiv = document.getElementById('adivina-result');
                const val = parseInt(input.value);
                
                if (isNaN(val) || val < this.minRange || val > this.maxRange) {
                    resultDiv.textContent = `Por favor ingresa un número entre ${this.minRange} y ${this.maxRange}`;
                    resultDiv.className = 'game-result error';
                    return;
                }
                
                this.attempts++;
                document.getElementById('attempts').textContent = this.attempts;
                
                if (val < this.secretNumber) {
                    resultDiv.textContent = 'Demasiado bajo. ¡Intenta con un número más alto!';
                    resultDiv.className = 'game-result hint';
                    this.minRange = Math.max(this.minRange, val + 1);
                } else if (val > this.secretNumber) {
                    resultDiv.textContent = 'Demasiado alto. ¡Intenta con un número más bajo!';
                    resultDiv.className = 'game-result hint';
                    this.maxRange = Math.min(this.maxRange, val - 1);
                } else {
                    resultDiv.textContent = `¡Correcto! El número era ${this.secretNumber}. Lo adivinaste en ${this.attempts} intentos.`;
                    resultDiv.className = 'game-result success';
                    this.gameOver = true;
                }
                
                input.value = '';
                input.focus();
            }

            resetGame() {
                this.secretNumber = Math.floor(Math.random() * 100) + 1;
                this.attempts = 0;
                this.minRange = 1;
                this.maxRange = 100;
                this.gameOver = false;
                
                document.getElementById('guessInput').value = '';
                document.getElementById('adivina-result').textContent = 'Ingresa un número y haz clic en "Adivinar"';
                document.getElementById('adivina-result').className = 'game-result hint';
                document.getElementById('attempts').textContent = '0';
                document.getElementById('guessInput').focus();
            }
        }