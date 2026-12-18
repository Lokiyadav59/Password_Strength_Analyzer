const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// USERS JSON FILE
const usersFile = path.join(__dirname, "users.json");

function getUsers() {
    if (!fs.existsSync(usersFile)) {
        fs.writeFileSync(usersFile, "[]");
    }

    const data = fs.readFileSync(usersFile, "utf8");
    return data.trim() ? JSON.parse(data) : [];
}

function saveUsers(users) {
    fs.writeFileSync(
        usersFile,
        JSON.stringify(users, null, 2)
    );
}

// REGISTER API
app.post("/api/register", (req, res) => {
    try {
        const { name, fullName, email, password } = req.body;

        const userName = name || fullName;

        if (!userName || !email || !password) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const users = getUsers();
        const cleanEmail = email.trim().toLowerCase();

        const existingUser = users.find(
            user => user.email === cleanEmail
        );

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        users.push({
            name: userName,
            email: cleanEmail,
            password: password
        });

        saveUsers(users);

        res.status(201).json({
            success: true,
            message: "Registration successful!"
        });

    } catch (error) {
        console.error("Register error:", error);

        res.status(500).json({
            message: "Registration failed"
        });
    }
});

// LOGIN API
app.post("/api/login", (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Enter email and password"
            });
        }

        const users = getUsers();

        const user = users.find(
            u =>
                u.email === email.trim().toLowerCase() &&
                u.password === password
        );

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        res.json({
            success: true,
            message: "Login successful!",
            name: user.name,
            token: "demo-token"
        });

    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            message: "Login failed"
        });
    }
});

// HOME PAGE
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "login.html"));
});

// START SERVER
app.listen(PORT, () => {
    console.log(
        `PassGuard server running at http://localhost:${PORT}`
    );
});