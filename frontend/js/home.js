// QuizCraft - Home Page JavaScript

function startQuiz(category) {

    // Store selected quiz category
    localStorage.setItem("selectedCategory", category);

    // Check whether the user is logged in
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {

        // Open quiz page
        window.location.href = "quiz.html";

    } else {

        // Ask user to login first
        alert("Please login first to start the " + category + " quiz.");

        // Open login page
        window.location.href = "login.html";
    }
}