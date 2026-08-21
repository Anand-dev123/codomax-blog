// Read Blog

function readBlog(title) {
    window.location.href =
        "blog-details.html?title=" + encodeURIComponent(title);
}


// Register

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {

            const response = await fetch(
                "http://localhost:5000/api/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: name,
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                window.location.href = "login.html";

            } else {

                alert(data.message);
            }

        } catch (error) {

            console.error(error);

            alert("Unable to connect to server!");
        }
    });
}


// Login

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value;

        const password =
            document.getElementById("loginPassword").value;

        try {

            const response = await fetch(
                "http://localhost:5000/api/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {

                alert(data.message);

                window.location.href = "dashboard.html";

            } else {

                alert(data.message);
            }

        } catch (error) {

            console.error(error);

            alert("Unable to connect to server!");
        }
    });
}


// Create Blog

const blogForm = document.getElementById("blogForm");

if (blogForm) {

    blogForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const title =
            document.getElementById("blogTitle").value;
        const author =
            document.getElementById("author").value;    

        const content =
            document.getElementById("blogContent").value;

        try {

            const response = await fetch(
                "http://localhost:5000/api/blogs",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        title: title,
                        author:author,
                        content: content
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                alert(data.message);
                return;
            }

            alert(data.message);

            window.location.href = "dashboard.html";

        } catch (error) {

            alert("Server connection failed!");

            console.error(error);
        }
    });
}


// Logout

function logout() {

    alert("You have been logged out.");

    window.location.href = "index.html";
}