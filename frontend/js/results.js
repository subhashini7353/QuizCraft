function displayResult(result) {

    document.getElementById("percentage").textContent =
        result.percentage + "%";

    document.getElementById("score").textContent =
        result.correctAnswers + " / " + result.totalQuestions;

    document.getElementById("correct").textContent =
        result.correctAnswers;

    document.getElementById("incorrect").textContent =
        result.incorrectAnswers;

    document.getElementById("total").textContent =
        result.totalQuestions;

    let message = "Keep Practicing!";

    if (result.percentage >= 80) {
        message = "Excellent Work!";
    } else if (result.percentage >= 60) {
        message = "Good Job!";
    } else if (result.percentage >= 40) {
        message = "Nice Try!";
    }

    document.getElementById("performance").textContent =
        message;
}

// Temporary demonstration data.
// Replace this with the backend result when integrating.
const sampleResult = {
    correctAnswers: 8,
    incorrectAnswers: 2,
    totalQuestions: 10,
    percentage: 80
};

displayResult(sampleResult);

function restartQuiz() {
    sessionStorage.removeItem("resultSaved");
    window.location.href = "quiz.html";
}


function goHome() {
    window.location.href = "index.html";
}

// Save the current quiz result in browser storage
function saveQuizResult(result) {
    let history = JSON.parse(localStorage.getItem("quizHistory")) || [];

    // Avoid saving the same attempt again when the page refreshes
    if (sessionStorage.getItem("resultSaved") === "true") {
        return;
    }

    const newResult = {
        quizName: "Java Quiz",
        score: result.correctAnswers + "/" + result.totalQuestions,
        percentage: result.percentage,
        date: new Date().toLocaleDateString()
    };

    history.push(newResult);

    localStorage.setItem("quizHistory", JSON.stringify(history));
    sessionStorage.setItem("resultSaved", "true");
}

// Display previous quiz results
function displayPreviousResults() {
    const history = JSON.parse(localStorage.getItem("quizHistory")) || [];

    const section = document.getElementById("historySection");
    const body = document.getElementById("historyBody");
    const summary = document.getElementById("historySummary");

    section.hidden = false;
    body.innerHTML = "";

    summary.textContent = "Total quizzes attempted: " + history.length;

    if (history.length === 0) {
        body.innerHTML = "<tr><td colspan='4'>No previous results found.</td></tr>";
        return;
    }

    history.forEach(result => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${result.quizName}</td>
            <td>${result.score}</td>
            <td>${result.percentage}%</td>
            <td>${result.date}</td>
        `;

        body.appendChild(row);
    });
}

// Connect the Previous Results button
document.getElementById("historyBtn").addEventListener("click", function () {
    displayPreviousResults();
});

// Save the current result
saveQuizResult(sampleResult);