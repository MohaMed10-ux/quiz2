const questions = [
    { question: "Quel est le langage de programmation utilisé pour le web ?", options: ["Python", "Java", "JavaScript", "C++"], answer: 2 },
    { question: "Quelle balise est utilisée pour les titres en HTML ?", options: ["<title>", "<h1>", "<head>", "<header>"], answer: 1 },
    { question: "Que signifie CSS ?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], answer: 0 },
    { question: "Le DOM en JavaScript signifie ?", options: ["Document Object Model", "Data Object Manager", "Digital Object Model", "Display Object Manager"], answer: 0 },
    { question: "Quel attribut HTML est utilisé pour inclure des fichiers JS ?", options: ["<link>", "<meta>", "<script>", "<style>"], answer: 2 },
];

let currentQuestion = 0;
let score = 0;
let timer;
const timerDuration = 15;

const startTimer = () => {
    let timeLeft = timerDuration;
    document.getElementById("timer").textContent = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            showCorrectAnswer();
            goToNextQuestion();
        }
    }, 1000);
};

const stopTimer = () => clearInterval(timer);

const loadQuestion = () => {
    const q = questions[currentQuestion];
    document.getElementById("question").textContent = q.question;
    const optionsContainer = document.getElementById("options");
    optionsContainer.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => handleAnswer(index);
        optionsContainer.appendChild(button);
    });

    document.getElementById("progress").textContent = `Question ${currentQuestion + 1}/${questions.length}`;
    startTimer();
};

const handleAnswer = (index) => {
    stopTimer();
    const q = questions[currentQuestion];
    const options = document.getElementById("options").children;

    if (index === q.answer) score++;

    Array.from(options).forEach((button, i) => {
        button.disabled = true;
        button.classList.add(i === q.answer ? "correct" : "wrong");
    });

    goToNextQuestion();
};

const goToNextQuestion = () => {
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < questions.length) loadQuestion();
        else showResults();
    }, 2000);
};

const showResults = () => {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("results").classList.remove("hidden");
    document.getElementById("score").textContent = `Votre score : ${score}/${questions.length}`;
};

document.getElementById("startQuiz").onclick = () => {
    document.getElementById("home").classList.add("hidden");
    document.getElementById("rules").classList.remove("hidden");
};

document.getElementById("startGame").onclick = () => {
    document.getElementById("rules").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");
    loadQuestion();
};

document.getElementById("replay").onclick = () => location.reload();
document.getElementById("exit").onclick = () => location.reload();
document.getElementById("goBack").onclick = () => {
    document.getElementById("rules").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
};
