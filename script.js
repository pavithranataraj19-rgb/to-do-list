/* =========================================================
   TASKFLOW
   DOM MANIPULATION TO-DO LIST
========================================================= */


/* ================= ELEMENTS ================= */

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");

const categoryInput = document.getElementById("categoryInput");
const priorityInput = document.getElementById("priorityInput");

const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");

const allCount = document.getElementById("allCount");
const activeCount = document.getElementById("activeCount");
const completedCount = document.getElementById("completedCount");

const totalTasks = document.getElementById("totalTasks");
const doneTasks = document.getElementById("doneTasks");
const remainingTasks = document.getElementById("remainingTasks");

const progressBar = document.getElementById("progressBar");
const progressPercent = document.getElementById("progressPercent");

const sectionTitle = document.getElementById("sectionTitle");
const taskSummary = document.getElementById("taskSummary");

const themeBtn = document.getElementById("themeBtn");
const dateText = document.getElementById("dateText");

const editModal = document.getElementById("editModal");
const editInput = document.getElementById("editInput");

const closeModal = document.getElementById("closeModal");
const cancelEdit = document.getElementById("cancelEdit");
const saveEdit = document.getElementById("saveEdit");


/* ================= DATA ================= */

let tasks = JSON.parse(localStorage.getItem("taskflowTasks")) || [];

let currentFilter = "all";

let editingTaskId = null;


/* ================= DATE ================= */

const today = new Date();

dateText.textContent = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});


/* ================= SAVE ================= */

function saveTasks() {

    localStorage.setItem(
        "taskflowTasks",
        JSON.stringify(tasks)
    );
}


/* ================= ADD TASK ================= */

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = taskInput.value.trim();

    if (text === "") {
        return;
    }

    const newTask = {

        id: Date.now(),

        text: text,

        category: categoryInput.value,

        priority: priorityInput.value,

        completed: false,

        createdAt: new Date().toISOString()

    };

    tasks.unshift(newTask);

    saveTasks();

    taskInput.value = "";

    priorityInput.value = "Medium";

    categoryInput.value = "Personal";

    renderTasks();

    taskInput.focus();

});


/* ================= CREATE TASK DOM ================= */

function createTaskElement(task) {

    const article = document.createElement("article");

    article.className = "task-item";

    if (task.completed) {
        article.classList.add("completed");
    }


    /* Check Button */

    const checkButton = document.createElement("button");

    checkButton.className = "check";

    checkButton.innerHTML = task.completed ? "✓" : "";

    checkButton.title = "Complete task";


    checkButton.addEventListener("click", function() {

        toggleTask(task.id);

    });


    /* Content */

    const content = document.createElement("div");

    content.className = "task-content";


    const taskName = document.createElement("div");

    taskName.className = "task-name";

    taskName.textContent = task.text;


    const meta = document.createElement("div");

    meta.className = "task-meta";


    /* Category */

    const category = document.createElement("span");

    category.className = "badge category";

    category.textContent = task.category;


    /* Priority */

    const priority = document.createElement("span");

    priority.className = "badge";


    if (task.priority === "High") {

        priority.classList.add("priority-high");

        priority.textContent = "🔴 High";

    }

    else if (task.priority === "Medium") {

        priority.classList.add("priority-medium");

        priority.textContent = "🟡 Medium";

    }

    else {

        priority.classList.add("priority-low");

        priority.textContent = "🟢 Low";

    }


    meta.appendChild(category);

    meta.appendChild(priority);


    content.appendChild(taskName);

    content.appendChild(meta);


    /* Actions */

    const actions = document.createElement("div");

    actions.className = "task-actions";


    /* Edit */

    const editButton = document.createElement("button");

    editButton.className = "action-btn";

    editButton.innerHTML = "✎";

    editButton.title = "Edit task";


    editButton.addEventListener("click", function() {

        openEditModal(task.id);

    });


    /* Delete */

    const deleteButton = document.createElement("button");

    deleteButton.className = "action-btn delete-btn";

    deleteButton.innerHTML = "×";

    deleteButton.title = "Delete task";


    deleteButton.addEventListener("click", function() {

        deleteTask(task.id);

    });


    actions.appendChild(editButton);

    actions.appendChild(deleteButton);


    article.appendChild(checkButton);

    article.appendChild(content);

    article.appendChild(actions);


    return article;
}


/* ================= RENDER ================= */

function renderTasks() {

    taskList.innerHTML = "";


    const searchTerm = searchInput.value
        .toLowerCase()
        .trim();


    let filteredTasks = tasks.filter(function(task) {

        const matchesSearch =
            task.text
                .toLowerCase()
                .includes(searchTerm);


        let matchesFilter = true;


        if (currentFilter === "active") {

            matchesFilter = !task.completed;

        }

        else if (currentFilter === "completed") {

            matchesFilter = task.completed;

        }


        return matchesSearch && matchesFilter;

    });


    filteredTasks.forEach(function(task) {

        const taskElement =
            createTaskElement(task);

        taskList.appendChild(taskElement);

    });


    updateEmptyState(filteredTasks.length);

    updateStatistics();

}


/* ================= EMPTY STATE ================= */

function updateEmptyState(count) {

    if (count === 0) {

        emptyState.classList.add("show");

    }

    else {

        emptyState.classList.remove("show");

    }

}


/* ================= COMPLETE TASK ================= */

function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {

            return {
                ...task,
                completed: !task.completed
            };

        }

        return task;

    });

    saveTasks();

    renderTasks();
}


/* ================= DELETE TASK ================= */

function deleteTask(id) {

    const task = tasks.find(function(task) {

        return task.id === id;

    });


    if (!task) {
        return;
    }


    tasks = tasks.filter(function(task) {

        return task.id !== id;

    });


    saveTasks();

    renderTasks();

}


/* ================= EDIT MODAL ================= */

function openEditModal(id) {

    const task = tasks.find(function(task) {

        return task.id === id;

    });


    if (!task) {
        return;
    }


    editingTaskId = id;

    editInput.value = task.text;

    editModal.classList.add("show");

    setTimeout(function() {

        editInput.focus();

        editInput.select();

    }, 100);

}


function closeEditModal() {

    editModal.classList.remove("show");

    editingTaskId = null;

}


closeModal.addEventListener(
    "click",
    closeEditModal
);


cancelEdit.addEventListener(
    "click",
    closeEditModal
);


saveEdit.addEventListener(
    "click",
    function() {

        const newText =
            editInput.value.trim();


        if (
            newText === "" ||
            editingTaskId === null
        ) {

            return;

        }


        tasks = tasks.map(function(task) {

            if (task.id === editingTaskId) {

                return {
                    ...task,
                    text: newText
                };

            }

            return task;

        });


        saveTasks();

        closeEditModal();

        renderTasks();

    }
);


/* ================= ENTER TO SAVE ================= */

editInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            saveEdit.click();

        }

        if (event.key === "Escape") {

            closeEditModal();

        }

    }
);


/* ================= FILTER ================= */

document
    .querySelectorAll(".nav-item")
    .forEach(function(button) {

        button.addEventListener(
            "click",
            function() {

                document
                    .querySelectorAll(".nav-item")
                    .forEach(function(item) {

                        item.classList.remove("active");

                    });


                button.classList.add("active");


                currentFilter =
                    button.dataset.filter;


                if (currentFilter === "all") {

                    sectionTitle.textContent =
                        "All Tasks";

                }

                else if (currentFilter === "active") {

                    sectionTitle.textContent =
                        "In Progress";

                }

                else {

                    sectionTitle.textContent =
                        "Completed";

                }


                renderTasks();

            }
        );

    });


/* ================= SEARCH ================= */

searchInput.addEventListener(
    "input",
    renderTasks
);


/* ================= STATISTICS ================= */

function updateStatistics() {

    const total = tasks.length;

    const completed =
        tasks.filter(function(task) {

            return task.completed;

        }).length;


    const remaining =
        total - completed;


    const percentage =
        total === 0
            ? 0
            : Math.round(
                (completed / total) * 100
            );


    /* Dashboard */

    totalTasks.textContent = total;

    doneTasks.textContent = completed;

    remainingTasks.textContent = remaining;


    progressPercent.textContent =
        percentage + "%";


    progressBar.style.width =
        percentage + "%";


    /* Sidebar */

    allCount.textContent = total;

    activeCount.textContent = remaining;

    completedCount.textContent = completed;


    /* Summary */

    taskSummary.textContent =
        total === 1
            ? "1 task"
            : `${total} tasks`;

}


/* ================= DARK MODE ================= */

themeBtn.addEventListener(
    "click",
    function() {

        document.body.classList.toggle("dark");


        const dark =
            document.body.classList.contains("dark");


        localStorage.setItem(
            "taskflowTheme",
            dark ? "dark" : "light"
        );


        themeBtn.querySelector("span")
            .textContent =
            dark ? "☀" : "☾";

    }
);


/* ================= LOAD THEME ================= */

const savedTheme =
    localStorage.getItem("taskflowTheme");


if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.querySelector("span")
        .textContent = "☀";

}


/* ================= INITIAL RENDER ================= */

renderTasks();
