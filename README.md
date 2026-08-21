# BlogHub – Full Stack Blog Application

BlogHub is a full-stack blogging application where users can register, log in, create blogs, read blogs, edit their own blogs, and delete them securely.

## 🚀 Features

- User Registration & Login
- JWT-based Authentication
- Protected Dashboard
- User-specific Blog Management
- Create, Read, Update & Delete Blogs
- Password Hashing with bcrypt
- MongoDB Database Integration
- REST API using Node.js & Express.js
- Responsive User Interface
- Secure Logout

## 🛠️ Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- JWT
- bcrypt

### Database
- MongoDB

### Tools
- Git
- GitHub
- VS Code

## 📂 Project Structure

```text
codomax-blog/
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── index.html
├── login.html
├── register.html
├── dashboard.html
├── create-blog.html
├── blog-details.html
├── server.js
├── package.json
├── .gitignore
└── README.md

## ⚙️ How to Run Locally

### 1. Clone the repository

git clone https://github.com/Anand-dev123/codomax-blog.git

### 2. Go to the project folder

cd codomax-blog

### 3. Install dependencies

npm install

### 4. Create a `.env` file

Add your MongoDB connection string and JWT secret:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

### 5. Start the server

node server.js

### 6. Open the application

Open `index.html` in your browser.

The backend runs on:

http://localhost:5000