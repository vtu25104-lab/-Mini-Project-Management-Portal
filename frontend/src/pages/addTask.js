import { createTask } from '../services/taskService.js';

export function renderAddTaskPage(app) {
  app.innerHTML = `
    <section class="page-card form-card">
      <div class="page-heading">
        <div>
          <p class="eyebrow">New task</p>
          <h2>Add Task</h2>
        </div>
      </div>

      <form id="taskForm" novalidate>
        <div class="form-group">
          <label for="title">Task Title <span>*</span></label>
          <input type="text" id="title" placeholder="Example: Design dashboard UI" />
          <small id="titleError"></small>
        </div>

        <div class="form-group">
          <label for="description">Description <span>*</span></label>
          <textarea id="description" rows="6" placeholder="Write at least 20 characters about the task"></textarea>
          <small id="descriptionError"></small>
        </div>

        <div class="form-group">
          <label for="status">Status</label>
          <select id="status">
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
          </select>
        </div>

        <div id="formMessage" class="message-box hidden"></div>

        <div class="form-actions">
          <button type="submit" class="btn submit-btn">Create Task</button>
          <a href="#/" class="btn cancel-btn">Cancel</a>
        </div>
      </form>
    </section>
  `;

  const form = document.getElementById('taskForm');
  const titleInput = document.getElementById('title');
  const descriptionInput = document.getElementById('description');
  const statusInput = document.getElementById('status');
  const titleError = document.getElementById('titleError');
  const descriptionError = document.getElementById('descriptionError');
  const formMessage = document.getElementById('formMessage');

  const showMessage = (message, type = 'success') => {
    formMessage.textContent = message;
    formMessage.className = `message-box ${type}`;
  };

  const validateForm = () => {
    let isValid = true;
    titleError.textContent = '';
    descriptionError.textContent = '';

    if (!titleInput.value.trim()) {
      titleError.textContent = 'Title is required';
      isValid = false;
    }

    if (descriptionInput.value.trim().length < 20) {
      descriptionError.textContent = 'Description must be at least 20 characters';
      isValid = false;
    }

    return isValid;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const submitButton = form.querySelector('.submit-btn');
    submitButton.disabled = true;
    submitButton.textContent = 'Creating...';

    try {
      await createTask({
        title: titleInput.value.trim(),
        description: descriptionInput.value.trim(),
        status: statusInput.value
      });

      showMessage('Task created successfully');
      setTimeout(() => {
        window.location.hash = '#/';
      }, 700);
    } catch (error) {
      showMessage(error.message, 'error');
      submitButton.disabled = false;
      submitButton.textContent = 'Create Task';
    }
  });
}
