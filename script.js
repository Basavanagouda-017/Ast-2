// Select DOM elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Event Listener 1: Load tasks from Local Storage when page opens
document.addEventListener('DOMContentLoaded', loadTasks);

// Event Listener 2: Add Task
addBtn.addEventListener('click', addTask);

// Function to Add Task
function addTask() {
    const taskText = taskInput.value;

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create the task element visually
    createTaskElement(taskText);

    // Save to Local Storage
    saveTaskToLocal(taskText);

    // Clear input
    taskInput.value = '';
}

// Function to Create HTML Elements for a Task
function createTaskElement(text) {
    const li = document.createElement('li');

    // Span for text (so we can strike it through later)
    const span = document.createElement('span');
    span.innerText = text;
    li.appendChild(span);

    // Toggle Complete on click
    li.addEventListener('click', function() {
        li.classList.toggle('completed');
    });

    // Delete Button
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'X';
    deleteBtn.classList.add('delete-btn');
    li.appendChild(deleteBtn);

    // Remove task logic
    deleteBtn.addEventListener('click', function(e) {
        e.stopPropagation(); // Prevent toggling 'completed' when clicking delete
        li.remove();
        removeTaskFromLocal(text);
    });

    taskList.appendChild(li);
}

// --- Local Storage Functions (The Challenge Part) ---

function saveTaskToLocal(task) {
    let tasks;
    if (localStorage.getItem('tasks') === null) {
        tasks = [];
    } else {
        tasks = JSON.parse(localStorage.getItem('tasks'));
    }
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    let tasks;
    if (localStorage.getItem('tasks') === null) {
        tasks = [];
    } else {
        tasks = JSON.parse(localStorage.getItem('tasks'));
    }
    tasks.forEach(function(task) {
        createTaskElement(task);
    });
}

function removeTaskFromLocal(task) {
    let tasks;
    if (localStorage.getItem('tasks') === null) {
        tasks = [];
    } else {
        tasks = JSON.parse(localStorage.getItem('tasks'));
    }
    // Filter out the task we want to delete
    const taskIndex = tasks.indexOf(task);
    tasks.splice(taskIndex, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}