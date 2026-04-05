// app.js

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Example validation logic
            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;

            if (username && password) {
                // Redirect to dashboard
                window.location.href = "dashboard.html";
            } else {
                alert("Please enter both username and password.");
            }
        });
    }

    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Example validation logic
            const newUsername = document.getElementById("newUsername").value;
            const newPassword = document.getElementById("newPassword").value;

            if (newUsername && newPassword) {
                // Redirect to login page after successful sign-up
                alert("Sign-up successful! Redirecting to login page.");
                window.location.href = "login.html";
            } else {
                alert("Please enter both username and password.");
            }
        });
    }
});
