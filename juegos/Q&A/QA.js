        document.addEventListener('DOMContentLoaded', () => {
            const quiz = new QuizGame();
            quiz.init();
        });

        class QuizGame {
            constructor() {
                this.questions = [
                    { question: '¿Cuál es la capital de Francia?', answer: 'paris', hint: 'Ciudad conocida como la "Ciudad de la Luz"' },
                    { question: '¿Cuánto es 2 + 2?', answer: '4', hint: 'Operación matemática básica' },
                    { question: '¿De qué color es el cielo en un día despejado?', answer: 'azul', hint: 'Color del mar también' },
                    { question: '¿Cuántos días tiene una semana?', answer: '7', hint: 'Incluye fines de semana' },
                    { question: '¿Qué planeta es conocido como el "Planeta Rojo"?', answer: 'marte', hint: 'Segundo planeta más pequeño del sistema solar' },
                    { question: '¿Cuál es el río más largo del mundo?', answer: 'amazonas', hint: 'Se encuentra en América del Sur' },
                    { question: '¿En qué año llegó el hombre a la Luna?', answer: '1969', hint: 'Durante la misión Apolo 11' },
                    { question: '¿Cuál es la capital de España?', answer: 'madrid', hint: 'Ciudad conocida por su cultura y arte' },
                    { question: '¿Qué océano es el más grande del mundo?', answer: 'pacifico', hint: 'Cubre más de un tercio de la superficie terrestre' },
                    { question: '¿Cuál es el continente más pequeño?', answer: 'oceania', hint: 'Incluye Australia y muchas islas' },
                    { question: '¿Qué instrumento mide la temperatura?', answer: 'termometro', hint: 'Se usa para medir el calor' },
                    { question: '¿Cuál es el metal más ligero?', answer: 'litio', hint: 'Se usa en baterías recargables' },
                    { question: '¿Qué gas es esencial para la respiración humana?', answer: 'oxigeno', hint: 'Se encuentra en el aire que respiramos' },
                    { question: '¿Cuál es el idioma más hablado del mundo?', answer: 'chino', hint: 'Más de mil millones de hablantes' },
                    { question: '¿Qué animal es conocido como el "Rey de la Selva"?', answer: 'leon', hint: 'Tiene una melena distintiva' },
                    { question: '¿Cuál es el planeta más grande del sistema solar?', answer: 'jupiter', hint: 'Conocido por sus grandes tormentas y anillos' },
                    { question: '¿Qué órgano del cuerpo humano bombea sangre?', answer: 'corazon', hint: 'Esencial para la circulación sanguínea' },
                    { question: '¿Qué elemento químico tiene el símbolo "H"?', answer: 'hidrogeno', hint: 'El elemento más abundante en el universo' },
                    { question: '¿Cuál es el país más grande del mundo?', answer: 'rusia', hint: 'Se extiende por Europa y Asia' },
                    { question: '¿Qué instrumento musical tiene teclas blancas y negras?', answer: 'piano', hint: 'Se usa en muchos géneros musicales' },
                    { question: '¿Qué parte del cuerpo humano controla el pensamiento?', answer: 'cerebro', hint: 'Es el centro de control del sistema nervioso' },
                    { question: '¿Cuál es el océano más pequeño del mundo?', answer: 'artico', hint: 'Rodea el Polo Norte' },
                    { question: '¿Qué animal es conocido por su caparazón duro?', answer: 'tortuga', hint: 'Puede vivir tanto en tierra como en agua' },
                    { question: '¿Qué planeta es conocido por sus anillos?', answer: 'saturno', hint: 'El segundo planeta más grande del sistema solar' },
                    { question: '¿Cuál es el continente más grande?', answer: 'asia', hint: 'Contiene la mayor parte de la población mundial' },
                    { question: '¿Qué gas es el principal componente del aire?', answer: 'nitrogeno', hint: 'Representa aproximadamente el 78% del aire' },
                    { question: '¿Qué instrumento se usa para ver las estrellas?', answer: 'telescopio', hint: 'Permite observar objetos lejanos en el espacio' },
                    { question: '¿Qué animal es conocido por su habilidad para cambiar de color?', answer: 'camaleon', hint: 'Puede adaptarse a su entorno' },
                    { question: '¿Qué parte del cuerpo humano es responsable de la audición?', answer: 'oido', hint: 'Permite escuchar sonidos' },
                    { question: '¿Cuál es el metal más abundante en la corteza terrestre?', answer: 'aluminio', hint: 'Ligero y resistente a la corrosión' },
                    { question: '¿Qué planeta es conocido como el "Planeta Azul"?', answer: 'tierra', hint: 'Es el único planeta conocido con vida' },
                    { question: '¿Qué instrumento musical de cuerda se toca con un arco?', answer: 'violonchelo', hint: 'Tiene un sonido profundo y resonante' },
                    { question: '¿Qué órgano del cuerpo humano es responsable de la digestión?', answer: 'estomago', hint: 'Descompone los alimentos para la absorción' },
                    { question: '¿Cuál es el continente donde se encuentra el desierto del Sahara?', answer: 'africa', hint: 'El desierto más grande del mundo' },
                    { question: '¿Qué animal es conocido por su inteligencia y habilidad para resolver problemas?', answer: 'delfin', hint: 'Conocido por su comunicación compleja' },
                    { question: '¿Qué planeta es el más cercano al Sol?', answer: 'mercurio', hint: 'Tiene temperaturas extremas' },
                    { question: '¿Qué instrumento musical de viento se toca soplando a través de una lengüeta?', answer: 'saxofon', hint: 'Popular en el jazz y la música clásica' },
                    { question: '¿Qué órgano del cuerpo humano es responsable de la respiración?', answer: 'pulmones', hint: 'Permite la entrada de oxígeno y la salida de dióxido de carbono' },
                    { question: '¿Cuál es el continente donde se encuentra la selva amazónica?', answer: 'america del sur', hint: 'La selva tropical más grande del mundo' },
                    { question: '¿Qué animal es conocido por su capacidad de volar y migrar largas distancias?', answer: 'ave', hint: 'Puede ser un águila, un colibrí, etc.' },
                    { question: '¿Qué planeta es conocido por tener una atmósfera densa y nublada?', answer: 'venus', hint: 'A menudo llamado el "gemelo de la Tierra"' },
                    { question: '¿Qué instrumento musical de percusión se toca con baquetas?', answer: 'bateria', hint: 'Común en bandas de rock y jazz' },
                    { question: '¿Cuál es el continente donde se encuentra el monte Everest?', answer: 'asia', hint: 'La montaña más alta del mundo' },
                    { question: '¿Qué animal es conocido por su capacidad de nadar y vivir en el agua?', answer: 'pez', hint: 'Puede ser un tiburón, un pez payaso, etc.' },
                    { question: '¿Qué planeta es conocido por sus grandes tormentas y vientos fuertes?', answer: 'jupiter', hint: 'El planeta más grande del sistema solar' },
                    { question: '¿Quien escribió "Cien años de soledad"?', answer: 'gabriel garcia marquez', hint: 'Autor colombiano ganador del Premio Nobel de Literatura' },
                    { question: '¿Cuál es la capital de Japón?', answer: 'tokio', hint: 'Ciudad más poblada del mundo' },
                    { question: '¿Como se llama el dictador de Cuba?', answer: 'fidel castro', hint: 'Lider de la Revolución Cubana' },
                    { question: '¿Qué océano se encuentra al este de África?', answer: 'océano índico', hint: 'El tercer océano más grande del mundo' },
                    { question: '¿Qué persona goberno Alemania durante la Segunda Guerra Mundial?', answer: 'adolf hitler', hint: 'Líder del Partido Nazi' },  
                    { question: '¿Cuál es el continente donde se encuentra el desierto de Gobi?', answer: 'asia', hint: 'Desierto frío en Mongolia y China' },
                    { question: '¿Qué planeta es conocido por tener una atmósfera rica en metano?', answer: 'urano', hint: 'El séptimo planeta del sistema solar' },
                ];
                this.currentQuestionIndex = 0;
                this.score = { correct: 0, incorrect: 0 };
                this.answered = false;
            }

            init() {
                this.loadQuestion();
                this.setupEventListeners();
            }

            setupEventListeners() {
                document.getElementById('checkQA').addEventListener('click', () => this.checkAnswer());
                document.getElementById('startQA').addEventListener('click', () => this.nextQuestion());
                
                // Permitir usar la tecla Enter para verificar la respuesta
                document.getElementById('qa-answer').addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        this.checkAnswer();
                    }
                });
            }

            loadQuestion() {
                this.currentQuestionIndex = Math.floor(Math.random() * this.questions.length);
                const currentQuestion = this.questions[this.currentQuestionIndex];
                document.getElementById('qa-question').textContent = currentQuestion.question;
                document.getElementById('qa-answer').value = '';
                document.getElementById('qa-result').textContent = 'Responde para ver el resultado';
                document.getElementById('qa-result').className = 'result-container';
                this.answered = false;
                document.getElementById('qa-answer').focus();
            }

            checkAnswer() {
                if (this.answered) return;
                
                const userAnswer = document.getElementById('qa-answer').value.trim().toLowerCase();
                const correctAnswer = this.questions[this.currentQuestionIndex].answer;
                const resultDiv = document.getElementById('qa-result');
                
                if (!userAnswer) {
                    resultDiv.textContent = 'Por favor ingresa una respuesta';
                    resultDiv.className = 'result-container incorrect';
                    return;
                }
                
                if (userAnswer === correctAnswer) {
                    resultDiv.innerHTML = `
                        <div>¡Correcto!</div>
                        <div class="hint">${this.questions[this.currentQuestionIndex].hint || ''}</div>
                    `;
                    resultDiv.className = 'result-container correct';
                    this.score.correct++;
                } else {
                    resultDiv.innerHTML = `
                        <div>Incorrecto. La respuesta correcta es: <strong>${correctAnswer}</strong></div>
                        <div class="hint">${this.questions[this.currentQuestionIndex].hint || ''}</div>
                    `;
                    resultDiv.className = 'result-container incorrect';
                    this.score.incorrect++;
                }
                
                this.updateScore();
                this.answered = true;
            }

            nextQuestion() {
                // Eliminar la pregunta actual para evitar repeticiones consecutivas
                this.questions.splice(this.currentQuestionIndex, 1);
                
                // Si no quedan preguntas, reiniciar el quiz
                if (this.questions.length === 0) {
                    this.questions = [
                        { question: '¿Cuál es la capital de Francia?', answer: 'parís', hint: 'Ciudad conocida como la "Ciudad de la Luz"' },
                        { question: '¿Cuánto es 2 + 2?', answer: '4', hint: 'Operación matemática básica' },
                        { question: '¿De qué color es el cielo en un día despejado?', answer: 'azul', hint: 'Color del mar también' },
                        { question: '¿Cuántos días tiene una semana?', answer: '7', hint: 'Incluye fines de semana' },
                        { question: '¿Qué planeta es conocido como el "Planeta Rojo"?', answer: 'marte', hint: 'Segundo planeta más pequeño del sistema solar' },
                        { question: '¿Cuál es el río más largo del mundo?', answer: 'amazonas', hint: 'Se encuentra en América del Sur' },
                        { question: '¿En qué año llegó el hombre a la Luna?', answer: '1969', hint: 'Durante la misión Apolo 11' }
                    ];
                }
                
                this.loadQuestion();
            }

            updateScore() {
                document.getElementById('correct-count').textContent = this.score.correct;
                document.getElementById('incorrect-count').textContent = this.score.incorrect;
            }
        }