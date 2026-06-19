import { createTaskCard } from '../components/TaskCard.js';
import { completeTask, deleteTask, getTasks } from '../services/taskService.js';

export function renderDashboard(app) {
  app.innerHTML = `
    <section class="page-card">
      <div class="page-heading">
        <div>
          <p class="eyebrow">All tasks</p>
          <h2>Dashboard</h2>
        </div>

        <div class="filter-box">
          <label for="statusFilter">Filter by status</label>
          <select id="statusFilter">
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div id="messageBox" class="message-box hidden"></div>
      <div id="taskContent"></div>
    </section>
  `;

  const statusFilter = document.getElementById('statusFilter');
  const taskContent = document.getElementById('taskContent');
  const messageBox = document.getElementById('messageBox');

  const showMessage = (message, type = 'success') => {
    messageBox.textContent = message;
    messageBox.className = `message-box ${type}`;
    setTimeout(() => messageBox.classList.add('hidden'), 2500);
  };

  const loadTasks = async () => {
    taskContent.innerHTML = `
      <div class="loading-state">
        <div class="spinner"></div>
        <p>Fetching tasks...</p>
      </div>
    `;

    try {
      const tasks = await getTasks(statusFilter.value);

      if (!tasks.length) {
        taskContent.innerHTML = `
          <div class="empty-state">
            <h3>No tasks found</h3>
            <p>Create a new task to start managing your project work.</p>
            <a href="#/add" class="btn add-empty-btn">Add Your First Task</a>
          </div>
        `;
        return;
      }

      const taskGrid = document.createElement('div');
      taskGrid.className = 'task-grid';

      tasks.forEach((task) => {
        taskGrid.appendChild(createTaskCard(task));
      });

      taskContent.innerHTML = '';
      taskContent.appendChild(taskGrid);
    } catch (error) {
      taskContent.innerHTML = `
        <div class="empty-state error-state">
          <h3>Unable to load tasks</h3>
          <p>${error.message}</p>
        </div>
      `;
    }
  };

  taskContent.addEventListener('click', async (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button) return;

    const taskId = button.dataset.id;
    const action = button.dataset.action;

    try {
      button.disabled = true;

      if (action === 'complete') {
        await completeTask(taskId);
        showMessage('Task marked as completed');
      }

      if (action === 'delete') {
        const confirmed = confirm('Are you sure you want to delete this task?');
        if (!confirmed) {
          button.disabled = false;
          return;
        }
        await deleteTask(taskId);
        showMessage('Task deleted successfully');
      }

      await loadTasks();
    } catch (error) {
      showMessage(error.message, 'error');
      button.disabled = false;
    }
  });

  statusFilter.addEventListener('change', loadTasks);
  loadTasks();
}
