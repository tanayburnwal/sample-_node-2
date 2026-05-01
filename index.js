const express = require("express");
const app = express();

app.use(express.json());

// In-memory "database"
let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];

// Fix: start from max existing ID + 1
let nextId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

// GET all users
app.get("/users", (req, res) => {
  res.status(200).json(users);
});


app.post("/users", (req, res) => {
  if (!req.body || !req.body.name) {
    return res.status(400).json({ error: "Name is required" });
  }

  const newUser = {
    id: nextId++,
    name: req.body.name
  };
  //arr.add(5);

  users.push(newUser);
  res.status(201).json({ message: "User added", user: newUser });
});

// PUT update user
app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex(u => u.id === id);

  if (index !== -1) {
    users[index] = { ...users[index], ...req.body, id };
    return res.json({ message: "User updated", user: users[index] });
  }

  res.status(404).json({ error: "User not found" });
});

// DELETE user
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = users.length;

  users = users.filter(u => u.id !== id);

  if (users.length < initialLength) {
    return res.json({ message: "User deleted" });
  }

  res.status(404).json({ error: "User not found" });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));