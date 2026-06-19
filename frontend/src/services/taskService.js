const API_BASE_URL = 'http://localhost:5000/tasks';

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}

export async function getTasks(status = 'All') {
  const query = status && status !== 'All' ? `?status=${encodeURIComponent(status)}` : '';
  const response = await fetch(`${API_BASE_URL}${query}`);
  return handleResponse(response);
}

export async function createTask(taskData) {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(taskData)
  });

  return handleResponse(response);
}

export async function completeTask(taskId) {
  const response = await fetch(`${API_BASE_URL}/${taskId}/complete`, {
    method: 'PATCH'
  });

  return handleResponse(response);
}

export async function deleteTask(taskId) {
  const response = await fetch(`${API_BASE_URL}/${taskId}`, {
    method: 'DELETE'
  });

  return handleResponse(response);
}
