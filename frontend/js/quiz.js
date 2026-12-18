const questions = [
    {
        question: "1. Which language is used for web development?",
        options: ["HTML", "Java", "C", "Python"],
        answer: "HTML"
    },
    {
        question: "2. Which is used to style a webpage?",
        options: ["Java", "CSS", "C++", "Python"],
        answer: "CSS"
    },
    {
        question: "3. Which language makes webpages interactive?",
        options: ["HTML", "CSS", "JavaScript", "C"],
        answer: "JavaScript"
    },
    {
        question: "4. What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

function startQuiz() {
    document.getElementById("welcome-screen").style.display = "none";
    document.getElementById("quiz-screen").style.display = "block";

    showQuestion();
}

function showQuestion() {
    selectedAnswer = "";
    document.getElementById("feedback").textContent = "";

    const q = questions[currentQuestion];

    document.getElementById("question-count").textContent =
        "Question " + (currentQuestion + 1) + " of " + questions.length;

    document.getElementById("progress-bar").style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    document.getElementById("question").textContent = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;

        button.onclick = function() {
            selectedAnswer = option;

            document.getElementById("feedback").textContent =
                option === q.answer
                    ? "Correct answer!"
                    : "Wrong answer! Correct answer: " + q.answer;

            document.querySelectorAll("#options button")
                .forEach(btn => btn.style.backgroundColor = "#007bff");

            button.style.backgroundColor =
                option === q.answer ? "green" : "red";
        };

        optionsDiv.appendChild(button);
    });
}

function nextQuestion() {
    if (selectedAnswer === "") {
        alert("Please select an answer!");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        document.getElementById("quiz-screen").style.display = "none";
        document.getElementById("result-screen").style.display = "block";

        document.getElementById("score").textContent =
            "Your score: " + score + " / " + questions.length;
    }
}