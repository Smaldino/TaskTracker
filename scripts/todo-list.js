let taskList = [];

// Load tasks from localStorage on startup
window.onload = function() {
  const savedTasks = localStorage.getItem('storageTaskList');
  if (savedTasks) {
    try {
      taskList = JSON.parse(savedTasks);
      // Ensure it's an array
      if (!Array.isArray(taskList)) taskList = [];
    } catch (e) {
      taskList = []; // fallback if parsing fails
    }
  }
  renderTaskList();
};

function addTask() {
  const inputElement = document.querySelector('.js-name-input');
  const dateElement = document.querySelector('.js-date-input');
  const name = inputElement.value.trim();
  const date = dateElement.value;

  if (name === '' || date === '') {
    alert('Please enter both task and date.');
    return;
  }

  taskList.push({ name, date });
  saveTasks(); // Save to localStorage
  renderTaskList();

  // Clear inputs
  inputElement.value = '';
  dateElement.value = '';
}

function saveTasks() {
  localStorage.setItem('storageTaskList', JSON.stringify(taskList));
}

function deleteTask(index) {
  taskList.splice(index, 1);
  saveTasks();
  renderTaskList();
}

function renderTaskList() {
  let taskListHTML = '';

  taskList.forEach(function(task, i) {
    taskListHTML += `
      <div class="js-task-info">${escapeHtml(task.name)}</div>
      <div class="js-task-info">${escapeHtml(task.date)}</div>
      <button class="delete-button" onclick="deleteTask(${i})">
        Delete
      </button>
    `;
  });

  document.querySelector('.task-container').innerHTML = taskListHTML;
}

// Helper to prevent XSS (optional but good practice)
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
