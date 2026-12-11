(() => {
  const taskList = document.getElementById("task-list"),
    inputBox = document.getElementById("input"),
    submitButton = document.getElementById("submit"),
    messageBox = document.getElementById("message");

  submitButton.addEventListener("click", e => {
    e.preventDefault();
    try {
      if (inputBox.value !== "") {
        const newTask = document.createElement("li");
        newTask.textContent = inputBox.value;
        taskList.appendChild(newTask);
      } else {
        throw "Please enter a task";
      }
      inputBox.value = "";
    } catch (error) {
      messageBox.innerHTML = error;
      messageBox.className = "text-danger";
    }
  });
})();