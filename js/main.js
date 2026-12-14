var taskInput = document.getElementById("taskInput");
var addBtn = document.getElementById("addBtn");
var tasksBox = document.getElementById("tasksBox");

var taskCount = document.getElementById("taskCount");
var completedCount = document.getElementById("completedCount");

var finishAll = document.getElementById("finishAll");
var deleteAll = document.getElementById("deleteAll");
var tasks = [];


function addTask() {
    var taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please Enter A Task");
        return;
    }

    var task = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    tasks.push(task);

    taskInput.value = "";

    displayTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function displayTasks() {

    tasksBox.innerHTML = "";

    if (tasks.length === 0) {
        tasksBox.innerHTML = "<p>No Tasks To Show</p>";
    }

    tasks.forEach(function(task) {

        var taskDiv = document.createElement("div");
        taskDiv.className = "task-item";

        var taskText = document.createElement("p");
        taskText.textContent = task.name;

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
            taskText.style.color = "#999";
        }

        var finishBtn = document.createElement("button");
        finishBtn.textContent = "Finish";
        finishBtn.className = "finish";

        finishBtn.disabled = task.completed;

        finishBtn.addEventListener("click", function() {

            task.completed = true;

            displayTasks();

        });

        var updateBtn = document.createElement("button");
        updateBtn.textContent = "Update";
        updateBtn.className = "update";

        updateBtn.addEventListener("click", function() {

            var newName = prompt("Enter New Task", task.name);

            if (newName !== null && newName.trim() !== "") {

                task.name = newName.trim();

                displayTasks();

            }

        });


        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            displayTasks();

        });

        // Add Elements To Task Div

        taskDiv.appendChild(taskText);
        taskDiv.appendChild(finishBtn);
        taskDiv.appendChild(updateBtn);
        taskDiv.appendChild(deleteBtn);

        // Add Task Div To Tasks Box

        tasksBox.appendChild(taskDiv);

    });

    taskCount.textContent = tasks.length;

    completedCount.textContent = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

}

finishAll.addEventListener("click", function() {

    tasks.forEach(function(task) {
        task.completed = true;
    });

    displayTasks();

});

deleteAll.addEventListener("click", function() {

    tasks = [];

    displayTasks();

});
