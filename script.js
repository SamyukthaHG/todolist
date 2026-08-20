// ========================================
// TO-DO LIST - TASK 3
// ========================================


// Get HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll(".filter-btn");


// Application state
let tasks = [];


// Current filter
let currentFilter = "all";


// ========================================
// LOAD TASKS FROM LOCAL STORAGE
// ========================================

function loadTasks() {

    const savedTasks = window.localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

    displayTasks();
}


// ========================================
// SAVE TASKS TO LOCAL STORAGE
// ========================================

function saveTasks() {

    window.localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// ========================================
// CREATE TASK
// ========================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task!");

        return;
    }


    const newTask = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    displayTasks();

});


// ========================================
// DISPLAY TASKS
// ========================================

function displayTasks() {

    taskList.innerHTML = "";


    let filteredTasks = tasks;


    // Active filter
    if (currentFilter === "active") {

        filteredTasks = tasks.filter(function(task) {

            return task.completed === false;

        });

    }


    // Completed filter
    if (currentFilter === "completed") {

        filteredTasks = tasks.filter(function(task) {

            return task.completed === true;

        });

    }


    // No tasks
    if (filteredTasks.length === 0) {

        const emptyMessage = document.createElement("li");

        emptyMessage.className = "empty-message";

        emptyMessage.textContent = "No tasks found.";

        taskList.appendChild(emptyMessage);

    }


    // Create task elements
    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";


        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.className = "complete-btn";

        checkbox.dataset.id = task.id;

        checkbox.checked = task.completed;


        const taskText = document.createElement("span");

        taskText.className = "task-text";

        taskText.textContent = task.text;


        if (task.completed) {

            taskText.classList.add("completed");

        }


        const editButton = document.createElement("button");

        editButton.className = "edit-btn";

        editButton.dataset.id = task.id;

        editButton.textContent = "Edit";


        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.dataset.id = task.id;

        deleteButton.textContent = "Delete";


        li.appendChild(checkbox);

        li.appendChild(taskText);

        li.appendChild(editButton);

        li.appendChild(deleteButton);


        taskList.appendChild(li);

    });


    updateTaskCount();

}


// ========================================
// EVENT DELEGATION
// ========================================

taskList.addEventListener("click", function(event) {

    const clickedElement = event.target;

    const taskId = Number(clickedElement.dataset.id);


    // ====================================
    // DELETE
    // ====================================

    if (clickedElement.classList.contains("delete-btn")) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this task?"
        );


        if (confirmDelete) {

            tasks = tasks.filter(function(task) {

                return task.id !== taskId;

            });


            saveTasks();

            displayTasks();

        }

    }


    // ====================================
    // EDIT / UPDATE
    // ====================================

    if (clickedElement.classList.contains("edit-btn")) {

        const task = tasks.find(function(task) {

            return task.id === taskId;

        });


        if (task) {

            const newText = prompt(
                "Edit your task:",
                task.text
            );


            if (
                newText !== null &&
                newText.trim() !== ""
            ) {

                task.text = newText.trim();

                saveTasks();

                displayTasks();

            }

        }

    }

});


// ========================================
// COMPLETE / ACTIVE
// ========================================

taskList.addEventListener("change", function(event) {

    if (event.target.classList.contains("complete-btn")) {

        const taskId = Number(
            event.target.dataset.id
        );


        const task = tasks.find(function(task) {

            return task.id === taskId;

        });


        if (task) {

            task.completed = event.target.checked;

            saveTasks();

            displayTasks();

        }

    }

});


// ========================================
// FILTER
// ========================================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {


        filterButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        currentFilter = button.dataset.filter;


        displayTasks();

    });

});


// ========================================
// TASK COUNT
// ========================================

function updateTaskCount() {

    const activeTasks = tasks.filter(function(task) {

        return task.completed === false;

    });


    const count = activeTasks.length;


    if (count === 1) {

        taskCount.textContent = "1 task remaining";

    } else {

        taskCount.textContent =
            count + " tasks remaining";

    }

}


// ========================================
// START APPLICATION
// ========================================

loadTasks();