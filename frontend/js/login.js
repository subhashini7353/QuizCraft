// QuizCraft - Login and Registration

// Show Login Form
function showLogin() {

    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";

    document.getElementById("loginTab").classList.add("active");
    document.getElementById("registerTab").classList.remove("active");

    document.getElementById("message").textContent = "";
}

// Show Registration Form
function showRegister() {

    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";

    document.getElementById("registerTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");

    document.getElementById("message").textContent = "";
}

// Register New User
document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    let users = JSON.parse(localStorage.getItem("quizUsers")) || [];

    // Check whether email already exists
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        document.getElementById("message").textContent = "Email already registered!";
        document.getElementById("message").style.color = "red";
        return;
    }

    // Save user details for this demo
    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("quizUsers", JSON.stringify(users));

    document.getElementById("message").textContent = "Registration successful! Please login.";
    document.getElementById("message").style.color = "green";

    document.getElementById("registerForm").reset();

    showLogin();
});

// Login Existing User
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("quizUsers")) || [];

    const validUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (validUser) {

        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", validUser.name);

        alert("Welcome " + validUser.name + "!");

        window.location.href = "index.html";

    } else {

        document.getElementById("message").textContent =
            "Invalid email or password!";

        document.getElementById("message").style.color = "red";
    }

});