// Store tasks in an array and redraw the list after each change.
const tasks = [];
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function displayTasks() {
  taskList.replaceChildren();
  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    const name = document.createElement("span");
    name.textContent = task;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "danger";
    button.textContent = "Delete";
    button.addEventListener("click", () => {
      tasks.splice(index, 1);
      displayTasks();
    });
    item.append(name, button);
    taskList.append(item);
  });
}

document.getElementById("taskForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const task = taskInput.value.trim();
  if (!task) return;
  tasks.push(task);
  taskInput.value = "";
  displayTasks();
  taskInput.focus();
});

document.getElementById("clearTasks").addEventListener("click", () => {
  tasks.length = 0;
  displayTasks();
});
