let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

/* Navigation */
document.querySelectorAll(".nav-link").forEach(link => {
    link.onclick = () => {
        document.querySelector(".nav-link.active").classList.remove("active");
        link.classList.add("active");

        document.querySelector(".page.active").classList.remove("active");
        document.getElementById(link.dataset.page).classList.add("active");

        document.getElementById("pageTitle").textContent =
            link.textContent;

        updateDashboard();
    };
});

/* Add Task */
taskForm.onsubmit = e => {
    e.preventDefault();
    tasks.push({
        id: Date.now(),
        text: taskInput.value,
        dueDate: dueDate.value,
        priority: priority.value,
        completed: false
    });
    save();
    taskForm.reset();
    renderTasks();
    updateDashboard();
};

/* Save */
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Render Tasks */
function renderTasks() {
    taskList.innerHTML = "";

    tasks.filter(t => {
        if (filter === "pending") return !t.completed;
        if (filter === "completed") return t.completed;
        return true;
    }).forEach(task => {

        const div = document.createElement("div");
        div.className = "task";

        const overdue = task.dueDate &&
            new Date(task.dueDate) < new Date() &&
            !task.completed;

        if (overdue) div.classList.add("overdue");
        if (task.completed) div.style.opacity = "0.6";

        div.innerHTML = `
            <div>
                <strong>${task.text}</strong><br>
                <small>Due: ${task.dueDate || "N/A"}</small><br>
                <small class="priority ${task.priority}">${task.priority}</small>
            </div>
            <div>
                <button onclick="toggle(${task.id})">✔</button>
                <button onclick="editTask(${task.id})">✏</button>
                <button onclick="remove(${task.id})">🗑</button>
            </div>
        `;
        taskList.appendChild(div);
    });
}

/* Actions */
function toggle(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    save(); renderTasks(); updateDashboard();
}

function editTask(id) {
    const t = tasks.find(x => x.id === id);
    const text = prompt("Edit Task", t.text);
    if (text) t.text = text;
    save(); renderTasks(); updateDashboard();
}

function remove(id) {
    tasks = tasks.filter(t => t.id !== id);
    save(); renderTasks(); updateDashboard();
}

/* Filters */
document.querySelectorAll(".filters button").forEach(btn => {
    btn.onclick = () => {
        document.querySelector(".filters .active").classList.remove("active");
        btn.classList.add("active");
        filter = btn.dataset.filter;
        renderTasks();
    };
});

/* Dashboard */
function updateDashboard() {
    totalTasks.textContent = tasks.length;
    completedTasks.textContent = tasks.filter(t => t.completed).length;
    pendingTasks.textContent = tasks.filter(t => !t.completed).length;
}

/* Settings */
darkModeBtn.onclick = () => {
    document.body.classList.toggle("dark");
};

clearTasks.onclick = () => {
    if (confirm("Delete all tasks?")) {
        tasks = [];
        save();
        renderTasks();
        updateDashboard();
    }
};

/* Init */
renderTasks();
updateDashboard();
