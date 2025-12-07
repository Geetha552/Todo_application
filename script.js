const API_URL = "https://jsonplaceholder.typicode.com/todos";
const STORAGE_KEY = "todos";

// Initial Load
document.addEventListener("DOMContentLoaded", () => {
    if (!localStorage.getItem(STORAGE_KEY)) {
        fetchAndStoreTodos();
    } else {
        renderTodos();
    }
});

// Fetch first 20 todos and store in Local Storage
function fetchAndStoreTodos() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const first20 = data.slice(0, 20);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(first20));
            renderTodos();
        });
}

// Get todos from Local Storage
function getTodos() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// Save todos to Local Storage
function saveTodos(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// Delete todo by id
function deleteTodo(id) {
    const todos = getTodos().filter(todo => todo.id !== id);
    saveTodos(todos);
    renderTodos();
}

// Toggle completed status
function toggleTodo(id) {
    const todos = getTodos();
    const updated = todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    saveTodos(updated);
    renderTodos();
}

// Render todos to UI
function renderTodos() {
    const container = document.getElementById("todo-container");
    const todos = getTodos();

    container.innerHTML = ""; // clear old items

    if (todos.length === 0) {
        container.innerHTML = `<p>No Todos Available</p>`;
        return;
    }

    todos.forEach(todo => {
        const item = document.createElement("div");
        item.classList.add("todo-item");
        if (todo.completed) item.classList.add("completed");

        item.innerHTML = `
            <span>${todo.title}</span>
            <div>
                <button class="toggle-btn" onclick="toggleTodo(${todo.id})">
                    ${todo.completed ? "Undo" : "Done"}
                </button>
                <button class="delete-btn" onclick="deleteTodo(${todo.id})">
                    Delete
                </button>
            </div>
        `;

        container.appendChild(item);
    });
}
