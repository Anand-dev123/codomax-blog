// Read Blog

function readBlog(title) {
    window.location.href =
        "blog-details.html?title=" + encodeURIComponent(title);
}


// Register

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        alert("Registration successful!");

        window.location.href = "login.html";
    });
}


// Login

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Login successful!");

        window.location.href = "dashboard.html";
    });
}


// Create Blog

const blogForm = document.getElementById("blogForm");

if (blogForm) {

    blogForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const title =
            document.getElementById("blogTitle").value;

        alert("Blog '" + title + "' published successfully!");

        window.location.href = "dashboard.html";
    });
}


// Logout

function logout() {

    alert("You have been logged out.");

    window.location.href = "index.html";
}