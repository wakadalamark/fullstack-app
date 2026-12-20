const API_URL = 'http://localhost:3000/api/items';

const form = document.getElementById('item-form');
const input = document.getElementById('item-input');
const list = document.getElementById('item-list');
const statusMsg = document.getElementById('status-msg');

// READ: Load all items from backend
async function fetchItems() {
  try {
    statusMsg.textContent = '';
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch items');

    const items = await response.json();
    renderItems(items);
  } catch (err) {
    statusMsg.textContent = 'Error: Could not connect to backend server.';
    console.error(err);
  }
}

// Render items into the DOM
function renderItems(items) {
  list.innerHTML = '';

  items.forEach((item) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = item.name;
    if (item.completed) span.classList.add('completed');
    span.addEventListener('click', () => toggleItem(item._id, !item.completed));

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'actions';

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'btn-delete';
    deleteBtn.addEventListener('click', () => deleteItem(item._id));

    actionsDiv.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(actionsDiv);
    list.appendChild(li);
  });
}

// CREATE: Add a new item
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = input.value.trim();
  if (!name) return;

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name })
    });

    if (!response.ok) throw new Error('Failed to create item');

    input.value = '';
    fetchItems();
  } catch (err) {
    statusMsg.textContent = 'Error creating item.';
    console.error(err);
  }
});

// UPDATE: Toggle completed state
async function toggleItem(id, completed) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed })
    });

    if (!response.ok) throw new Error('Failed to update item');
    fetchItems();
  } catch (err) {
    statusMsg.textContent = 'Error updating item.';
    console.error(err);
  }
}

// DELETE: Remove an item
async function deleteItem(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) throw new Error('Failed to delete item');
    fetchItems();
  } catch (err) {
    statusMsg.textContent = 'Error deleting item.';
    console.error(err);
  }
}

// Initial fetch on page load
fetchItems();
