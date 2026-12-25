import { useState , useEffect } from "react";
function TodoList () {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("react-tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];

    });
    useEffect(() => {
        localStorage.setItem("react-tasks" , JSON.stringify(tasks));
     }, [tasks]);

   

    function handleAdd(event) {
        event.preventDefault();
        if(task.trim() === "") return;
        setTasks([...tasks, {text: task, done: false}]);
        setTask("");
    }
    function handLeDelete(indexToDelete) {
        setTasks(tasks.filter((item, index) => index !== indexToDelete));
    }
   function handLeToggle(indexToToggle) {
        setTasks(
            tasks.map((item, index) => index === indexToToggle ? {...item, done: !item.done} : item)
        )
   }

    return (
        <section className="todo-card">
            <h2>Todo List</h2>
            <form className="todo-form" onSubmit={handleAdd}>
                <input value={task} onChange={(event) => setTask(event.target.value)}
                 placeholder="Write a task" />
                 <button type="submit">Add Task</button>
            </form>
            <ul className="todo-list">
                {tasks.map((item, index) => (
                    
                
               <li className="todo-item" key={index}>
                    <input type="checkbox" checked={item.done} onChange={() => handLeToggle(index)}
                    />
                    <span style={{textDecoration: item.done ? "Line-through" : "none"}}>
                        {item.text}
                    </span>
                    <button onClick={()  => handLeDelete(index)}>Delete</button>
               </li>
                ))}
                
            </ul>
        </section>

    );
}

export default TodoList;
