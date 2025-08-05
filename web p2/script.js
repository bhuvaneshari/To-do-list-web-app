const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();

  if (taskText !== '') {
    const li = document.createElement('li');

    li.innerHTML = `
      <span class="task-text">${taskText}</span>
      <button class="remove-btn">X</button>
    `;

   
    li.querySelector('.task-text').addEventListener('click', () => {
      li.classList.toggle('completed');
    });

    
    li.querySelector('.remove-btn').addEventListener('click', () => {
      taskList.removeChild(li);
    });

    taskList.appendChild(li);
    taskInput.value = '';
    taskInput.focus();
  }
});
