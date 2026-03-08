// PROJ-6: Load saved tasks from localStorage when page opens
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// PROJ-3: Add a new task when form is submitted
document.getElementById('task-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const input = document.getElementById('task-input');
  const text = input.value.trim();

  // Stop if input is empty
  if (!text) {
    alert('Please type a task first!');
    return;
  }

  // Create new task object
  tasks.push({
    id: Date.now(),
    text: text,
    completed: false
  });

  saveTasks();
  renderTasks();
  input.value = '';
});

// PROJ-4 & PROJ-5: Delete or complete a task
document.getElementById('task-list').addEventListener('click', function(e) {
  const li = e.target.closest('li');
  if (!li) return;

  const id = Number(li.dataset.id);

  // PROJ-4: Delete button clicked
  if (e.target.classList.contains('delete-btn')) {
    tasks = tasks.filter(t => t.id !== id);
  }
  // PROJ-5: Task text clicked — toggle complete
  else if (e.target.tagName === 'SPAN') {
    const task = tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
  }

  saveTasks();
  renderTasks();
});

// PROJ-7: Filter buttons
document.getElementById('filter-buttons').addEventListener('click', function(e) {
  if (!e.target.dataset.filter) return;

  // Update active button style
  document.querySelectorAll('#filter-buttons button').forEach(btn => {
    btn.classList.remove('active');
  });
  e.target.classList.add('active');

  renderTasks(e.target.dataset.filter);
});

// PROJ-6: Save tasks to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Render tasks to the page
function renderTasks(filter = 'all') {
  const list = document.getElementById('task-list');

  // Filter tasks based on selected filter
  let filtered = tasks;
  if (filter === 'active') filtered = tasks.filter(t => !t.completed);
  if (filter === 'completed') filtered = tasks.filter(t => t.completed);

  // Build the HTML
  list.innerHTML = filtered.map(t => `
    <li data-id="${t.id}" class="${t.completed ? 'completed' : ''}">
      <span>${t.text}</span>
      <button class="delete-btn">Delete</button>
    </li>
  `).join('');
}

// Show tasks when page first loads
renderTasks();