const express = require("express");
const cors = require("cors");

const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "data.json");
const users = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required.",
    });
  }

  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.trim().toLowerCase() &&
      u.password === password,
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid email or password.",
    });
  }

  const { password: userPassword, ...userWithoutPassword } = user;

  res.json(userWithoutPassword);
});

app.post("/api/register", (req, res) => {
  const { name, lastName, email, phoneNumber, password } = req.body;

  if (!name || !lastName || !email || !phoneNumber || !password) {
    return res.status(400).json({ message: "Please fill in all fields." });
  }

  const exists = users.some(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase(),
  );

  if (exists) {
    return res
      .status(409)
      .json({ message: "This email is already registered." });
  }

  const newUser = {
    id: Math.max(...users.map((u) => u.id)) + 1,
    name,
    lastName,
    email: email.trim(),
    phoneNumber,
    password,
    city: "",
    memberSince: new Date().toISOString().slice(0, 10),
    plan: { name: "Basic", price: 14.99 },
    usage: {
      usedGB: 0,
      remainingGB: 20,
      breakdown: { social: 0, video: 0, browsing: 0, other: 0 },
    },
    bill: { amount: 14.99, dueDate: "" },
  };

  users.push(newUser);
  fs.writeFileSync(dataPath, JSON.stringify(users, null, 2));

  const { password: userPassword, ...userWithoutPassword } = newUser;
  res.status(201).json(userWithoutPassword);
});

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
