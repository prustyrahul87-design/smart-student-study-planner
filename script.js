// ==========================================
// TASK DATA
// ==========================================

let tasks = [];

let currentFilter = "all";


// ==========================================
// GET ELEMENTS
// ==========================================

const subjectInput =
    document.getElementById("subject");

const taskInput =
    document.getElementById("task");

const priorityInput =
    document.getElementById("priority");

const deadlineInput =
    document.getElementById("deadline");

const addTaskBtn =
    document.getElementById("addTaskBtn");

const taskList =
    document.getElementById("taskList");

const totalTasks =
    document.getElementById("totalTasks");

const completedTasks =
    document.getElementById("completedTasks");

const pendingTasks =
    document.getElementById("pendingTasks");

const progress =
    document.getElementById("progress");

const today =
    document.getElementById("today");


// ==========================================
// SHOW TODAY'S DATE
// ==========================================

const currentDate = new Date();

today.textContent =
    currentDate.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );


// ==========================================
// ADD TASK BUTTON
// ==========================================

addTaskBtn.addEventListener(
    "click",
    addTask
);


// ==========================================
// ADD TASK
// ==========================================

function addTask() {

    const subject =
        subjectInput.value.trim();

    const taskName =
        taskInput.value.trim();

    const priority =
        priorityInput.value;

    const deadline =
        deadlineInput.value;


    if (
        subject === "" ||
        taskName === "" ||
        deadline === ""
    ) {

        alert(
            "Please fill in all the fields."
        );

        return;
    }


    const newTask = {

        id: Date.now(),

        subject: subject,

        task: taskName,

        priority: priority,

        deadline: deadline,

        completed: false

    };


    tasks.push(newTask);


    subjectInput.value = "";

    taskInput.value = "";

    priorityInput.value = "High";

    deadlineInput.value = "";


    updateApp();
}


// ==========================================
// DISPLAY TASKS
// ==========================================

function displayTasks() {

    taskList.innerHTML = "";


    let filteredTasks;


    if (currentFilter === "all") {

        filteredTasks = tasks;

    }

    else if (currentFilter === "pending") {

        filteredTasks =
            tasks.filter(
                task => !task.completed
            );

    }

    else {

        filteredTasks =
            tasks.filter(
                task => task.completed
            );

    }


    if (filteredTasks.length === 0) {

        taskList.innerHTML = `

            <div class="empty-message">

                <div class="empty-icon">
                    📚
                </div>

                <h3>No tasks found</h3>

                <p>
                    Add a study task to get started.
                </p>

            </div>

        `;

        return;
    }


    filteredTasks.forEach(
        task => {

            const card =
                document.createElement("div");


            card.className =
                "task-card";


            if (task.completed) {

                card.classList.add(
                    "completed"
                );

            }


            const date =
                new Date(
                    task.deadline +
                    "T00:00:00"
                );


            const formattedDate =
                date.toLocaleDateString(
                    "en-IN",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );


            const priorityClass =
                task.priority.toLowerCase();


            const priorityIcon =
                getPriorityIcon(
                    task.priority
                );


            card.innerHTML = `

                <div class="task-info">

                    <h3>
                        ${escapeHTML(task.task)}
                    </h3>

                    <p class="subject">
                        📚 ${escapeHTML(task.subject)}
                    </p>

                    <div class="task-details">

                        <span
                            class="badge ${priorityClass}">

                            ${priorityIcon}
                            ${task.priority}

                        </span>

                        <span
                            class="badge deadline">

                            📅 ${formattedDate}

                        </span>

                    </div>

                </div>


                <div class="task-actions">

                    <button
                        class="complete-btn"
                        onclick="toggleTask(${task.id})">

                        ${
                            task.completed
                            ? "↩ Undo"
                            : "✓ Complete"
                        }

                    </button>


                    <button
                        class="delete-btn"
                        onclick="deleteTask(${task.id})">

                        🗑 Delete

                    </button>

                </div>

            `;


            taskList.appendChild(card);

        }
    );
}


// ==========================================
// PRIORITY ICON
// ==========================================

function getPriorityIcon(priority) {

    if (priority === "High") {

        return "🔴";

    }


    if (priority === "Medium") {

        return "🟡";

    }


    return "🟢";
}


// ==========================================
// COMPLETE / UNDO TASK
// ==========================================

function toggleTask(id) {

    const task =
        tasks.find(
            task => task.id === id
        );


    if (!task) {

        return;

    }


    task.completed =
        !task.completed;


    updateApp();
}


// ==========================================
// DELETE TASK
// ==========================================

function deleteTask(id) {

    const confirmed =
        confirm(
            "Are you sure you want to delete this task?"
        );


    if (!confirmed) {

        return;

    }


    tasks =
        tasks.filter(
            task => task.id !== id
        );


    updateApp();
}


// ==========================================
// FILTER BUTTONS
// ==========================================

const filterButtons =
    document.querySelectorAll(
        ".filter-btn"
    );


filterButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            function() {

                currentFilter =
                    this.dataset.filter;


                filterButtons.forEach(
                    btn => {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );


                this.classList.add(
                    "active"
                );


                displayTasks();

            }
        );

    }
);


// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStatistics() {

    const total =
        tasks.length;


    const completed =
        tasks.filter(
            task => task.completed
        ).length;


    const pending =
        total - completed;


    let percentage = 0;


    if (total > 0) {

        percentage =
            Math.round(
                (completed / total) * 100
            );

    }


    totalTasks.textContent =
        total;


    completedTasks.textContent =
        completed;


    pendingTasks.textContent =
        pending;


    progress.textContent =
        percentage + "%";
}


// ==========================================
// UPDATE APP
// ==========================================

function updateApp() {

    displayTasks();

    updateStatistics();
}


// ==========================================
// PROTECT HTML
// ==========================================

function escapeHTML(text) {

    const element =
        document.createElement("div");


    element.textContent =
        text;


    return element.innerHTML;
}


// ==========================================
// KEYBOARD SHORTCUT
// ==========================================

document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.ctrlKey &&
            event.key === "Enter"
        ) {

            addTask();

        }

    }
);


// ==========================================
// START APPLICATION
// ==========================================

updateApp();