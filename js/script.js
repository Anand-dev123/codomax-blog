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
                "https://bloghub-y9ji.onrender.com/api/register",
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
                "https://bloghub-y9ji.onrender.com/api/login",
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

                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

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

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first!");
            window.location.href = "login.html";
            return;
        }

        const title =
            document.getElementById("blogTitle").value;

        const author =
            document.getElementById("author").value;

        const content =
            document.getElementById("blogContent").value;

        try {

            const response = await fetch(
                "https://bloghub-y9ji.onrender.com/api/blogs",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },

                    body: JSON.stringify({
                        title: title,
                        author: author,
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

            console.error(error);

            alert("Server connection failed!");
        }
    });
}

// Logout

function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("You have been logged out.");

    window.location.href = "index.html";
}
// Edit Blog
async function editBlog(id) {

    const title = prompt("Enter new blog title:");
    if (title === null) return;

    const author = prompt("Enter author name:");
    if (author === null) return;

    const content = prompt("Enter new blog content:");
    if (content === null) return;

    try {

        const response = await fetch(
            "https://bloghub-y9ji.onrender.com/api/blogs/" + id,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title,
                    author: author,
                    content: content
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        alert("Blog updated successfully!");

        location.reload();

    } catch (error) {

        console.error(error);

        alert("Unable to update blog!");
    }
}
// Delete Blog
async function deleteBlog(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(
            "https://bloghub-y9ji.onrender.com/api/blogs/" + id,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        alert("Blog deleted successfully!");

        location.reload();

    } catch (error) {

        console.error(error);

        alert("Unable to delete blog!");
    }
}