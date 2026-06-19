function formatDate(dateString) {
  return new Date(dateString).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function getStatusClass(status) {
  return status.toLowerCase().replaceAll(' ', '-');
}

export function createTaskCard(task) {
  const card = document.createElement('article');
  card.className = 'task-card';
  card.innerHTML = `
    <div class="task-card-top">
      <div>
        <h3>${task.title}</h3>
        <p class="created-date">Created: ${formatDate(task.created_at)}</p>
      </div>
      <span class="status-pill ${getStatusClass(task.status)}">${task.status}</span>
    </div>

    <p class="task-description">${task.description}</p>

    <div class="task-actions">
      <button class="btn complete-btn" data-action="complete" data-id="${task._id}" ${task.status === 'Completed' ? 'disabled' : ''}>
        ${task.status === 'Completed' ? 'Completed' : 'Complete Task'}
      </button>
      <button class="btn delete-btn" data-action="delete" data-id="${task._id}">Delete Task</button>
    </div>
  `;

  return card;
}
