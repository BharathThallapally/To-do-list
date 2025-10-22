// Select elements
const addBtn = document.getElementById('add-btn');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Add new task
addBtn.addEventListener('click', addTask);

// Allow Enter key to add task
taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    addTask();
  }
});

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  // Create list item
  const li = document.createElement('li');
  li.textContent = taskText;

  // Mark as complete when clicked
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // Create delete button
  const delBtn = document.createElement('button');
  delBtn.textContent = 'Delete';
  delBtn.classList.add('delete-btn');

  // Prevent delete click from toggling completion
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
  });

  // Add delete button to list item
  li.appendChild(delBtn);

  // Add to list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = '';
}
