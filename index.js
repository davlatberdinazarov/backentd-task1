import express from 'express';
import cors from 'cors';
import path from 'path';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// FAKE DB
const users = ["Ali", "Vali", "Abbos"];

// ROUTES
app.get('/users', (req, res) => {
    try {
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

app.post('/users', (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ message: "Name is required" });
        }
        if (name.length < 3) {
            return res.status(400).json({ message: "Name must be at least 3 characters long" });
        }
        if (users.includes(name)) {
            return res.status(400).json({ message: "User already exists" });
        }
        users.push(name);
        res.status(201).json({ message: "User added", users });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// START SERVER

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});