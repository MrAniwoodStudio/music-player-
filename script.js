function addTask() {
    var taskInput = document.getElementById("taskInput");
    var taskList = document.getElementById("taskList");
    var priority = document.getElementById("priority").value;
    var category = document.getElementById("category").value;
    var dueDate = document.getElementById("dueDate").value;

    if (taskInput.value === "") {
        alert("Please enter a task!");
        return;
    }

    var li = document.createElement("li");
    li.classList.add(priority);
    var taskDetails = document.createElement("div");
    taskDetails.textContent = taskInput.value;
    
    var deleteButton = document.createElement("span");
    deleteButton.textContent = "❌";
    deleteButton.classList.add("delete");
    deleteButton.onclick = function() {
        li.remove();
    };

    li.appendChild(taskDetails);
    li.appendChild(deleteButton);
    taskList.appendChild(li);
    taskInput.value = "";

    // Set reminder if due date is provided
    if (dueDate) {
        var reminderDate = new Date(dueDate);
        var currentDate = new Date();
        
        if (reminderDate > currentDate) {
            var timeUntilReminder = reminderDate - currentDate;
            setTimeout(function() {
                showReminder(taskInput.value);
            }, timeUntilReminder);
        } else {
            alert("Due date must be in the future!");
        }
    }
}

function showReminder(task) {
    var notificationTitle = "Reminder:";
    var notificationOptions = {
        body: task,
        icon: 'icon.png'
    };

    if (!("Notification" in window)) {
        alert("This browser does not support system notifications");
    } else if (Notification.permission === "granted") {
        var notification = new Notification(notificationTitle, notificationOptions);
    } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(function (permission) {
            if (permission === "granted") {
                var notification = new Notification(notificationTitle, notificationOptions);
            }
        });
    }
}
