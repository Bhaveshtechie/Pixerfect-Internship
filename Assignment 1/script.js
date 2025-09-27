const input = document.getElementById("task-input");
const deadlineInput = document.getElementById("task-deadline");
const completed_tasks = document.getElementById("completed-tasks");
const pending_tasks = document.getElementById("pending-tasks");
const add_button = document.getElementById("add-button");
const clear_completed = document.getElementById("clear-completed");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const todayTasks = document.getElementById("today-tasks");

let tasks = [];

// Load tasks from localStorage
window.onload = function () {
  const saved = localStorage.getItem("tasks");
  if (saved) {
    tasks = JSON.parse(saved);
    tasks.forEach((t) => create_task(t.text, t.deadline, t.completed, t.id));
    updateProgress();
  }
};

add_button.onclick = function () {
  const input_value = input.value.trim();
  const deadline_value = deadlineInput.value;

  if (input_value === "") {
    alert("Please enter a task name!!");
    return;
  }

  const newTask = {
    id: "" + Date.now(),
    text: input_value,
    deadline: deadline_value,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  create_task(newTask.text, newTask.deadline, newTask.completed, newTask.id);

  input.value = "";
  deadlineInput.value = "";
  updateProgress();
};

function create_task(text, deadline, completed, id) {
  const new_task = document.createElement("li");
  new_task.id = id;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;
  checkbox.addEventListener("change", () => {
    toggle_task(new_task, checkbox);
  });

  const task_name = document.createElement("span");
  task_name.innerText = text;

  const deadline_span = document.createElement("small");
  if (deadline) {
    deadline_span.innerText = ` (Deadline: ${deadline})`;
  }

  const delete_button = document.createElement("button");
  delete_button.textContent = "X";
  delete_button.classList.add("delete-button");
  delete_button.addEventListener("click", () => {
    new_task.classList.add("fade-out");
    setTimeout(() => {
      tasks = tasks.filter((t) => t.id !== id);
      saveTasks();
      new_task.remove();
      updateProgress();
    }, 300);
  });

  new_task.appendChild(checkbox);
  new_task.appendChild(task_name);
  if (deadline) new_task.appendChild(deadline_span);
  new_task.appendChild(delete_button);

  if (completed) {
    new_task.classList.add("completed");
    completed_tasks.appendChild(new_task);
  } else {
    pending_tasks.appendChild(new_task);
  }
}

function toggle_task(new_task, checkbox) {
  const taskId = new_task.id;
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return;

  if (checkbox.checked) {
    task.completed = true;
    new_task.classList.add("completed");
    completed_tasks.appendChild(new_task);
  } else {
    task.completed = false;
    new_task.classList.remove("completed");
    pending_tasks.appendChild(new_task);
  }
  saveTasks();
  updateProgress();
}

clear_completed.onclick = function () {
  tasks = tasks.filter((t) => !t.completed);
  saveTasks();
  completed_tasks.innerHTML = "<h2>Completed Tasks</h2>";
  updateProgress();
};

function updateProgress() {
  const total = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  progressText.textContent = `${completedCount} of ${total} tasks completed (${percent}%)`;
  progressFill.style.width = percent + "%";

  const today = new Date().toISOString().split("T")[0];
  const todayCount = tasks.filter(
    (t) => t.deadline === today && !t.completed
  ).length;
  todayTasks.textContent =
    todayCount > 0
      ? `You have to complete ${todayCount} tasks today`
      : "No pending tasks for today 🎉";
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
