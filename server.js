const express = require("express");
const cors = require("cors");

const app = express();
const users=[];

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("BlogHub Backend is Running!");
});

app.post("/api/register", (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        return res.status(400).json({
            message: "User already exists"
        });
    }

    users.push({
        name,
        email,
        password
    });

    console.log("New User Registered:");
    console.log("Name:", name);
    console.log("Email:", email);

    res.json({
        message: "Registration successful!"
    });
});
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(
        user => user.email === email && user.password === password
    );

    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    res.json({
        message: "Login successful!",
        user: {
            name: user.name,
            email: user.email
        }
    });
});
// Create Blog API
app.post("/api/blogs", (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            message: "Title and content are required"
        });
    }

    const blog = {
        id: Date.now(),
        title,
        content
    };

    console.log("New Blog Created:");
    console.log("Title:", title);

    res.json({
        message: "Blog published successfully!",
        blog: blog
    });
});
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});