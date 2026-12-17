const API_BASE = window.APP_API_URL || "http://localhost:3000";
const form = document.getElementById("task-form");
const input = document.getElementById("task-title");
const list = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const statusDot = document.getElementById("api-status");
const statusText = document.getElementById("status-text");

async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE}/health`);
    if (!response.ok) throw new Error("API not healthy");
    statusDot.className = "status-dot online";
    statusText.textContent = "Backend API is online";
  } catch {
    statusDot.className = "status-dot offline";
    statusText.textContent = "Backend API is unavailable";
  }
}

async function loadTasks() {
  try {
    const response = await fetch(`${API_BASE}/api/tasks`);
    if (!response.ok) throw new Error("Could not load tasks");
    const tasks = await response.json();
    list.innerHTML = "";
    emptyState.hidden = tasks.length > 0;
    emptyState.textContent = tasks.length ? "" : "No tasks yet. Add your first task above.";
    for (const task of tasks) {
      const item = document.createElement("li");
      const title = document.createElement("span");
      title.textContent = task.title;
      const remove = document.createElement("button");
      remove.textContent = "Delete";
      remove.type = "button";
      remove.addEventListener("click", () => deleteTask(task.id));
      item.append(title, remove);
      list.appendChild(item);
    }
  } catch (error) {
    emptyState.hidden = false;
    emptyState.textContent = "Unable to load tasks. Check whether the backend and database are running.";
  }
}

async function deleteTask(id) {
  await fetch(`${API_BASE}/api/tasks/${id}`, { method: "DELETE" });
  await loadTasks();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  const response = await fetch(`${API_BASE}/api/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });
  if (response.ok) {
    input.value = "";
    await loadTasks();
  } else {
    alert("Could not save the task. Please check the backend.");
  }
});

checkHealth();
loadTasks();
