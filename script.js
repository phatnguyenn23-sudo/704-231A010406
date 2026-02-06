const MSSV = "231A010406";
const STORAGE_KEY = `tasks_${MSSV}`;
const isEven = parseInt(MSSV.slice(-1)) % 2 === 0;

const form = document.getElementById("taskForm");
const taskName = document.getElementById("taskName");
const priority = document.getElementById("priority");

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function renderTasks() {
  document.querySelectorAll(".box").forEach(box => {
    box.querySelectorAll(".task").forEach(t => t.remove());
  });

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "task";
    div.textContent = task.name;

    // Logic chống AI
    if (task.name.length > 10) {
      div.style.color = isEven ? "red" : "deepskyblue";
    }

    document.getElementById(`p${task.priority}`).appendChild(div);
  });
}

form.addEventListener("submit", e => {
  e.preventDefault();

  const newTask = {
    name: taskName.value,
    priority: priority.value
  };

  tasks.push(newTask);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

  taskName.value = "";
  renderTasks();
});

renderTasks();
