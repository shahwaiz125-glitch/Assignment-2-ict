const tasks = [];

// Function to add a task
function addTask(task) {
    if(task == "" || task == undefined){
        console.log("task cannot be empty");
    }else if(tasks.includes(task)){
        console.log("task already in the todo list");
    }else{
        tasks.push(task);
        console.log("Task added: " + task);
  }
}

// Function to remove a task by its index
function removeTask(index) {
  if (index >= 0 && index < tasks.length) {
    var removedTask = tasks.splice(index, 1);
    console.log("Task removed: " + removedTask);
  } else {
    console.log("Error: Invalid task index.");
  }
}

// Function to display all tasks
function displayTasks() {
  console.log("To-Do List:");
  for (var i = 0; i < tasks.length; i++) {
    console.log((i + 1) + ": " + tasks[i]);
  }
}

// Function to clear all tasks
function clearTasks() {
  tasks.length = 0;
  console.log("All tasks cleared.");
}

addTask("Ict lab 7");
addTask("Pf assignment 3");
addTask(); // cannot be empty
addTask("Pf assignment 3"); // cannot be a duplicate

addTask("calculus assignment 3");
displayTasks();

console.log("removing 3rd task");
removeTask(2);
displayTasks();

console.log("clearing tasks");
clearTasks();
displayTasks();