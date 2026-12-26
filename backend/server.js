const express = require("express");

const app = express();
app.use(express.json());
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST , DELETE,PATCH");
    next();

});
const port = 3000;

app.get("/", (req, res) => {
    res.send("Hello from the backend!!");

});

app.get("/api/profile", (req, res) => {
    res.json({
        name: "Khan",
        goal: "web Developer",
        learning: ["React", "TypeScript", "Node.js"],
     });
});
let tasks = [
    {id: 1, text: "Learn Node.js" , done: false },
    {id: 2, text: "Build API", done: false},
];
app.get("/api/tasks",(req, res) => {
    res.json(tasks);
});

app.post("/api/tasks",(req, res) => {
    const newTask = {
        id: tasks.length + 1,
        text: req.body.text,
        done: false,
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.patch("/api/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((task) => task.id === id);
    task.done = req.body.done;
    res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
    const id= Number(req.params.id);
    tasks = tasks.filter((task) => task.id !== id);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);

});