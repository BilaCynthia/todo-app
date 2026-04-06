const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const taskCountElement = document.getElementById('task-count');
const clearCompletedBtn = document.getElementById('clear-completed');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function updateTaskCount() {
    const activeTasks = todos.filter(todo => !todo.completed).length;
    taskCountElement.textContent = activeTasks;
}

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.classList.add('todo-item');
        if (todo.completed) li.classList.add('completed');
        li.dataset.index = index;
        
        li.innerHTML = `
            <div class="todo-content" onclick="toggleTodo(${index})">
                <div class="todo-checkbox">
                    <i class="fa-solid fa-check" style="font-size: 0.7rem;"></i>
                </div>
                <span class="todo-text">${escapeHTML(todo.text)}</span>
            </div>
            <button class="delete-btn" onclick="deleteTodo(event, ${index})" aria-label="Delete">
                <i class="fa-regular fa-trash-can"></i>
            </button>
        `;
        todoList.appendChild(li);
    });
    updateTaskCount();
}

function addTodo(e) {
    e.preventDefault();
    const text = input.value.trim();
    if (text !== '') {
        todos.unshift({ text, completed: false }); // Add to the top
        saveTodos();
        renderTodos();
        input.value = '';
    }
}

function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodos();
}

function deleteTodo(event, index) {
    event.stopPropagation();
    const item = document.querySelector(\`.todo-item[data-index="\${index}"]\`);
    item.classList.add('deleting');
    
    // Wait for the slideOut animation to finish
    setTimeout(() => {
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
    }, 300);
}

function clearCompleted() {
    todos = todos.filter(todo => !todo.completed);
    saveTodos();
    renderTodos();
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// Event Listeners
form.addEventListener('submit', addTodo);
clearCompletedBtn.addEventListener('click', clearCompleted);

// Initial render
renderTodos();
