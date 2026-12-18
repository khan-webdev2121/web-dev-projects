const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const todoMessage = document.querySelector("#todo-message");

// this function is used to save the Tasks in localstorage.
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks" , JSON.stringify(tasks));
}

function renderTasks () {
    todoList.innerHTML = "";
    
    tasks.forEach(function (task, index){
         const listItem = document.createElement("li");
         listItem.className = "todo-item";

         const checkbox = document.createElement("input")
         checkbox.type = "checkbox";
         checkbox.checked = task.completed;
         
         saveTasks();

         const taskText = document.createElement("span");
         taskText.className = "todo-text";
         taskText.textContent = task.text;


         const deleteButton = document.createElement("button");
         deleteButton.type = "button";
         deleteButton.className = "delete-button";
         deleteButton.textContent = "Delete";

         if (task.completed) {
            listItem.classList.add("completed");

         }

            checkbox.addEventListener("change" , function (){
                tasks[index].completed = checkbox.checked;
                renderTasks();
            });

            deleteButton.addEventListener("click" , function (){
                tasks.splice(index,1);
                renderTasks();
            })
         

         listItem.append(checkbox, taskText, deleteButton);
         todoList.appendChild(listItem);
    })
}

todoForm.addEventListener("submit" , function(event){
    event.preventDefault();

    const taskText = todoInput.value.trim();

    if (taskText === ""){
        todoMessage.textContent = "Please write a task.";
        return;
    }

    todoMessage.textContent = "";

    tasks.push({
        text:taskText,
        completed : false
    });

    saveTasks();

    todoInput.value = "";
    renderTasks();
});

renderTasks();