    let taskInput = document.getElementById("taskInput");
    let addBtn = document.getElementById("addBtn");
    let taskList = document.getElementById("taskList");

    let tasks = [];

    addBtn.addEventListener("click", function () {
     let taskText = taskInput.value.trim();

    
      if (taskText === "") {
        alert("Please enter a task!");
        return;
      }

      tasks.push(taskText);

      displayTask(taskText);

      taskInput.value = "";
    });

    function displayTask(taskText) {
      let taskDiv = document.createElement("div");
      taskDiv.classList.add("task");

      let taskName = document.createElement("span");
      taskName.textContent = taskText;

      let deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("delete-btn");

      deleteBtn.addEventListener("click", function () {
        taskDiv.remove();
      });

      taskDiv.appendChild(taskName);
      taskDiv.appendChild(deleteBtn);

      taskList.appendChild(taskDiv);
    }
 