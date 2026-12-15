const express = require("express");
const Todo = require("./models/Todo");
const { default: mongoose } = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());

app.use(express.json());

mongoose
.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB Connected..!"))
.catch((err) => console.log(err));

// GET: get all the todos
app.get("/", async(req, res) => {
    res.status(200).send("Server is running successfully..!");
});

app.get("/health", async(req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Server is healthy..!"
    });
});

app.get("/todos", async (req, res) => {
    const todos = await Todo.find();
    res.json(todos);
});

// POST: create a new todo
app.post("/todos", async (req, res) => {
    const todo = await Todo.create({
        text: req.body.text
    });
    res.json(todo);
});

// DELETE a todo by it's id
app.delete("/todos/:id", async (req, res) => {
    await Todo.findByIdAndDelete(req.params.id);

    res.json({ message: "Deleted"});
});

app.listen(process.env.PORT || 5000, () => console.log("Server on port 5000"));