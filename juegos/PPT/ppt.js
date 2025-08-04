document.addEventListener('DOMContentLoaded', () => {
            const game = new PPTGame();
            game.init();
        });

        class PPTGame {
            constructor() {
                this.opciones = {
                    piedra: { emoji: '🪨', vence: 'tijera' },
                    papel: { emoji: '📄', vence: 'piedra' },
                    tijera: { emoji: '✂️', vence: 'papel' }
                };
                this.scores = {
                    wins: 0,
                    draws: 0,
                    losses: 0
                };
            }

            init() {
                this.setupEventListeners();
                this.updateScoreboard();
            }

            setupEventListeners() {
                document.querySelectorAll('.option-btn').forEach(btn => {
                    btn.addEventListener('click', () => this.playRound(btn.dataset.choice));
                });

                document.getElementById('startPPT').addEventListener('click', () => this.resetScore());
            }

            playRound(userChoice) {
                // Obtener elección aleatoria de la PC
                const choices = Object.keys(this.opciones);
                const pcChoice = choices[Math.floor(Math.random() * choices.length)];
                
                // Mostrar elecciones
                document.getElementById('user-choice').textContent = this.opciones[userChoice].emoji;
                document.getElementById('pc-choice').textContent = this.opciones[pcChoice].emoji;
                
                // Determinar resultado
                const resultText = document.getElementById('result-text');
                resultText.className = 'result-text';
                
                if (userChoice === pcChoice) {
                    resultText.textContent = '¡Empate!';
                    resultText.classList.add('draw');
                    this.scores.draws++;
                } else if (this.opciones[userChoice].vence === pcChoice) {
                    resultText.textContent = '¡Ganaste!';
                    resultText.classList.add('win');
                    this.scores.wins++;
                } else {
                    resultText.textContent = '¡Perdiste!';
                    resultText.classList.add('lose');
                    this.scores.losses++;
                }
                
                this.updateScoreboard();
            }

            updateScoreboard() {
                document.getElementById('wins').textContent = this.scores.wins;
                document.getElementById('draws').textContent = this.scores.draws;
                document.getElementById('losses').textContent = this.scores.losses;
            }

            resetScore() {
                this.scores = { wins: 0, draws: 0, losses: 0 };
                this.updateScoreboard();
                document.getElementById('user-choice').textContent = '?';
                document.getElementById('pc-choice').textContent = '?';
                document.getElementById('result-text').textContent = 'Elige una opción para comenzar';
                document.getElementById('result-text').className = 'result-text';
            }
        }