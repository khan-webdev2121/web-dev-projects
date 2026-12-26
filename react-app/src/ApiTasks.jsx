import {useEffect, useState} from "react";

function ApiTasks() {
    const [tasks, setTasks] = useState ([]);
    const [newTask, setNewTask] = useState("");

    useEffect(() => {
        fetch("http://localhost:3000/api/tasks")
        .then((response) => response.json())
        .then((data) => setTasks(data)); 
    }), [];
function handleAdd(event) {
    event.preventDefault();

    fetch("http://localhost:3000/api/tasks",{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({text: newTask}),
    })

    .then((response) => response.json())
    .then((createdTask) => {
        setTasks([...tasks, createdTask]);
        setNewTask("");
    });
}

function handleDelete(id) {
    fetch(`http://localhost:3000/api/tasks/${id}`, {
        method: "DELETE",
    }).then(() => {
        setTasks(tasks.filter((task) => task.id !== id));
    });
}

function handleToggle(task) {
    fetch(`http://localhost:3000/api/tasks/${task.id}`, {
        method: "PATCH",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({done: !task.done}),
    })

    .then((response) => response.json())
    .then((updatedTask) => {
        setTasks(
            tasks.map((item) => item.id === updatedTask.id ? updatedTask: item)
        )
    })
}
return (
    <section>
        <h2>Tasks from Backend</h2>
        <form onSubmit={handleAdd}>
            <input value={newTask} onChange={(event) => setNewTask(event.target.value)}
            placeholder="Write a task"
            />
            <button type="submit">Add Task</button>
        </form>
        <ul>
            {tasks.map((task) => (
                <li key={task.id}>
                 <input type="checkbox" checked={task.done} onChange={() => handleToggle(task)}
                 />

                 <span style={{textDecoration: task.done ? "line-through" : "none",

                 }}>

                 {task.text}
                 </span>{" "}
                    <button onClick={() => handleDelete(task.id)}>Delete</button>
                </li>
            ))}
        </ul>
    </section>
);
}
export  default ApiTasks;