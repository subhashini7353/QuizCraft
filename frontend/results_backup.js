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
    window.location.href = "quiz.html";
}

function goHome() {
    window.location.href = "index.html";
}