const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");
const questionContainerElement = document.getElementById("question-container");
const questionElement = document.getElementById("question");
const answerButtonsElement = document.getElementById("answer-buttons");
const resultsContainer = document.getElementById("results-container");
const resultsText = document.getElementById("results-text");
const restartButton = document.getElementById("restart-btn");

let shuffledQuestions, currentQuestionIndex;
let score = 0; // Tracks the user's score
const totalQuestions = 6; // Total number of questions in the quiz

startButton.addEventListener("click", startGame);
nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    setNextQuestion();
});
restartButton.addEventListener("click", restartGame);

function startGame() {
    startButton.classList.add("hide");
    resultsContainer.classList.add("hide");
    questionContainerElement.classList.remove("hide");
    shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    score = 0; // Reset the score
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

function showQuestion(question) {
    questionElement.innerText = question.question;
    question.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("btn");
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    clearStatusClass(document.body);
    nextButton.classList.add("hide");
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct;
    if (correct) {
        score++; // Increment score if the answer is correct
    }
    setStatusClass(document.body, correct);
    Array.from(answerButtonsElement.children).forEach((button) => {
        setStatusClass(button, button.dataset.correct);
    });
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.classList.remove("hide");
    } else {
        showResults(); // Show results when the quiz is over
    }
}

function setStatusClass(element, correct) {
    clearStatusClass(element);
    if (correct) {
        element.classList.add("correct");
    } else {
        element.classList.add("wrong");
    }
}

function clearStatusClass(element) {
    element.classList.remove("correct");
    element.classList.remove("wrong");
}

function showResults() {
    clearStatusClass(document.body);
    questionContainerElement.classList.add("hide");
    resultsContainer.classList.add("show");

    resultsText.textContent = `Your score is: ${score} / ${totalQuestions}`;
}

function restartGame() {
    clearStatusClass(document.body);
    resultsContainer.classList.remove("show");
    startButton.classList.remove("hide");
    startButton.innerText = "Start Quiz";
} resultsContainer.classList.add("hide");

const questions = [
    {
        question: 'What is 2 + 2?',
        answers: [
            { text: '4', correct: true },
            { text: '3', correct: false },
            { text: '5', correct: false },
            { text: '6', correct: false }
        ]
    },
    {
        question: 'Who was the first President of India?',
        answers: [
            { text: 'Dr. Rajendra Prasad', correct: true },
            { text: 'Dr. Lal Bahadur Shastri', correct: false },
            { text: 'Dr. Indira Gandhi', correct: false },
            { text: 'Dr. Jawaharlal Nehru', correct: false }
        ]
    },
    {
        question: ' What is the value of (15 × 4) ÷ 5?',
        answers: [
            { text: '60', correct: false },
            { text: '12', correct: true },
            { text: '35', correct: false },
            { text: '23', correct: false }
        ]
    },
    {
        question: 'Which Indian city is known as the "Silicon Valley of India"?',
        answers: [
            { text: 'Chennai', correct:false },
            { text: 'Pune', correct: false },
            { text: 'Bengaluru', correct: true },
            { text: 'Hyderabad', correct: false }
        ]
    },
    {
        question: ' Who wrote the Indian national anthem, "Jana Gana Mana"??',
        answers: [
            { text: 'Rabindranath Tagore', correct: true },
            { text: 'Bankim Chandra Chattopadhyay', correct: false },
            { text: 'Subramania Bharati', correct: false },
            { text: 'Sarojini Naidu', correct: false }
        ]
    },
    {
        question: 'What is the sum of the angles in a triangle?',
        answers: [
            { text: '180°', correct: true },
            { text: '360°', correct: false },
            { text: '120°', correct: false },
            { text: '90°', correct: false }
        ]
    },
      
];
