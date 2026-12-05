
// LOAD AND CALCULATE STATISTICS

async function loadStatistics() {

    const message =
        document.getElementById("statisticsMessage");

    message.textContent = "Loading statistics...";

    try {

        // Retrieve all tasks
        const tasks = await apiRequest(
            "tasks?select=*&order=id.asc"
        );

        // Retrieve all categories
        const categories = await apiRequest(
            "categories?select=*&order=name.asc"
        );

        // Calculate total tasks
        const totalTasks = tasks.length;

        // Calculate completed tasks
        const completedTasks = tasks.filter(
            task => task.completed === true
        ).length;

        // Calculate incomplete tasks
        const incompleteTasks =
            totalTasks - completedTasks;

        // Calculate completion percentage
        const completionRate = totalTasks === 0
            ? 0
            : (completedTasks / totalTasks) * 100;

        // Display statistics
        document.getElementById("totalTasks")
            .textContent = totalTasks;

        document.getElementById("completedTasks")
            .textContent = completedTasks;

        document.getElementById("incompleteTasks")
            .textContent = incompleteTasks;

        document.getElementById("completionRate")
            .textContent =
            completionRate.toFixed(1) + "%";

        // Calculate tasks in each category
        const categoryStatistics =
            document.getElementById("categoryStatistics");

        categoryStatistics.innerHTML = "";

        categories.forEach(category => {

            const count = tasks.filter(
                task => Number(task.category_id) ===
                    Number(category.id)
            ).length;

            const row = document.createElement("div");

            row.className = "category-stat";

            const name = document.createElement("span");

            name.textContent = category.name;

            const number = document.createElement("strong");

            number.textContent = count + " tasks";

            row.appendChild(name);

            row.appendChild(number);

            categoryStatistics.appendChild(row);

        });

        message.textContent =
            "Statistics updated successfully!";

    } catch (error) {

        message.textContent =
            "Error: " + error.message;

    }

}


// REFRESH BUTTON

document.getElementById("refreshButton")
    .addEventListener("click", loadStatistics);


// LOAD STATISTICS WHEN PAGE OPENS

loadStatistics();
