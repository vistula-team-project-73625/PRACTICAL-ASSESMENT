
// Store all categories
let categories = [];

// Store the ID of the task being edited
let editingTaskId = null;


// LOAD CATEGORIES
async function loadCategories() {

    try {

        categories = await apiRequest(
            "categories?select=*&order=name.asc"
        );

        const categorySelect =
            document.getElementById("category");

        const categoryFilter =
            document.getElementById("categoryFilter");

        categorySelect.innerHTML =
            '<option value="">Select category</option>';

        categoryFilter.innerHTML =
            '<option value="all">All Categories</option>';

        categories.forEach(category => {

            const option1 = document.createElement("option");

            option1.value = category.id;
            option1.textContent = category.name;

            categorySelect.appendChild(option1);

            const option2 = document.createElement("option");

            option2.value = category.id;
            option2.textContent = category.name;

            categoryFilter.appendChild(option2);

        });

    } catch (error) {

        showMessage(error.message);

    }
}


// DISPLAY TASKS
async function loadTasks() {

    try {

        const categoryId =
            document.getElementById("categoryFilter").value;

        const status =
            document.getElementById("statusFilter").value;

        let endpoint =
            "tasks?select=*,categories(name)&order=id.desc";

        if (categoryId !== "all") {

            endpoint += `&category_id=eq.${categoryId}`;

        }

        if (status !== "all") {

            endpoint += `&completed=eq.${status}`;

        }

        const tasks = await apiRequest(endpoint);

        displayTasks(tasks);

    } catch (error) {

        showMessage(error.message);

    }
}


// SHOW TASKS ON THE PAGE
function displayTasks(tasks) {

    const taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.textContent = "No tasks found.";

        return;

    }

    tasks.forEach(task => {

        const taskDiv = document.createElement("div");

        taskDiv.className = "task";

        if (task.completed) {

            taskDiv.classList.add("completed");

        }

        const heading = document.createElement("h3");

        heading.textContent = task.title;

        const description = document.createElement("p");

        description.textContent =
            task.description || "No description";

        const category = document.createElement("span");

        category.className = "category-label";

        category.textContent =
            task.categories?.name || "No category";

        const status = document.createElement("p");

        status.textContent = task.completed
            ? "Completed"
            : "Incomplete";

        const completeButton = document.createElement("button");

        completeButton.textContent = task.completed
            ? "Mark Incomplete"
            : "Mark Completed";

        completeButton.addEventListener("click", () => {
            toggleTask(task.id, task.completed);
        });

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editTask(task);
        });

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        taskDiv.appendChild(heading);
        taskDiv.appendChild(description);
        taskDiv.appendChild(category);
        taskDiv.appendChild(status);
        taskDiv.appendChild(completeButton);
        taskDiv.appendChild(editButton);
        taskDiv.appendChild(deleteButton);

        taskList.appendChild(taskDiv);

    });

}


// ADD OR UPDATE TASK
document.getElementById("taskForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const title =
            document.getElementById("title").value.trim();

        const description =
            document.getElementById("description").value.trim();

        const categoryId =
            document.getElementById("category").value;

        if (!categoryId) {
            showMessage("Please select a category.");
            return;
        }

        const taskData = {
            title: title,
            description: description,
            category_id: Number(categoryId)
        };

        try {

            if (editingTaskId !== null) {

                await apiRequest(
                    `tasks?id=eq.${editingTaskId}`,
                    {
                        method: "PATCH",
                        body: JSON.stringify(taskData)
                    }
                );

                showMessage("Task updated successfully!");

            } else {

                await apiRequest("tasks", {
                    method: "POST",
                    body: JSON.stringify(taskData)
                });

                showMessage("Task added successfully!");

            }

            editingTaskId = null;

            document.getElementById("submitButton")
                .textContent = "Add Task";

            this.reset();

            await loadTasks();

        } catch (error) {

            showMessage(error.message);

        }

    });


// EDIT TASK
function editTask(task) {

    editingTaskId = task.id;

    document.getElementById("title").value =
        task.title;

    document.getElementById("description").value =
        task.description || "";

    document.getElementById("category").value =
        task.category_id;

    document.getElementById("submitButton")
        .textContent = "Update Task";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// MARK COMPLETED OR INCOMPLETE
async function toggleTask(id, currentStatus) {

    try {

        await apiRequest(
            `tasks?id=eq.${id}`,
            {
                method: "PATCH",
                body: JSON.stringify({
                    completed: !currentStatus
                })
            }
        );

        await loadTasks();

    } catch (error) {

        showMessage(error.message);

    }

}


// DELETE TASK
async function deleteTask(id) {

    const confirmed =
        confirm("Are you sure you want to delete this task?");

    if (!confirmed) return;

    try {

        await apiRequest(
            `tasks?id=eq.${id}`,
            {
                method: "DELETE"
            }
        );

        showMessage("Task deleted!");

        await loadTasks();

    } catch (error) {

        showMessage(error.message);

    }

}


// CREATE CATEGORY
document.getElementById("categoryForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const name =
            document.getElementById("categoryName")
                .value.trim();

        if (!name) return;

        try {

            await apiRequest("categories", {
                method: "POST",
                body: JSON.stringify({
                    name: name
                })
            });

            this.reset();

            await loadCategories();

            showMessage("Category created!");

        } catch (error) {

            showMessage(error.message);

        }

    });


// FILTER EVENTS
document.getElementById("categoryFilter")
    .addEventListener("change", loadTasks);

document.getElementById("statusFilter")
    .addEventListener("change", loadTasks);


// SHOW MESSAGE
function showMessage(message) {

    document.getElementById("message")
        .textContent = message;

}


// INITIALIZE APPLICATION
async function initializeApp() {

    await loadCategories();

    await loadTasks();

}

initializeApp();
