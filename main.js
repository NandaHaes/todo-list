const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// Ambil data dari localStorage saat halaman pertama kali dibuka
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Simpan array ke localStorage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Render ulang daftar tugas ke layar
function renderTodos() {
  todoList.innerHTML = '';

  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    if (todo.completed) {
      li.classList.add('completed');
    }

    const span = document.createElement('span');
    span.textContent = todo.text;
    // Klik teks untuk menandai selesai / belum
    span.addEventListener('click', () => {
      todos[index].completed = !todos[index].completed;
      saveTodos();
      renderTodos();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Hapus';
    deleteBtn.classList.add('delete-btn');
    // Klik tombol hapus
    deleteBtn.addEventListener('click', () => {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

// Event saat form disubmit
todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  
  if (text !== '') {
    todos.push({ text: text, completed: false });
    saveTodos();
    renderTodos();
    todoInput.value = '';
  }
});

// Jalankan render pertama kali
renderTodos();