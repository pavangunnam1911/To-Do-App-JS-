const openFormBtn = document.getElementById('OpenFormBtn');
const formPopup = document.getElementById('FormPopup');
const cancelBtn = document.getElementById('CancelBtn');
const submitBtn = document.getElementById('SubmitTaskBtn');
const editTaskBtn = document.getElementById('EditTaskBtn');
const deleteTaskBtn = document.getElementById('DeleteTaskBtn');
const taskList = document.getElementById('TaskList');
const formTitle = document.getElementById('FormTitle');
const searchInput = document.getElementById('SearchTask');
const taskIdInput = document.getElementById('TaskId');
const taskNameInput = document.getElementById('TaskName');
const taskDescInput = document.getElementById('TaskDesc');
const taskPriorityInput = document.getElementById('TaskPriority');
const errorDisplay = document.getElementById('ErrorDisplay');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function CloseForm(){
    formPopup.style.display = 'none';
    resetForm(); 
}

function OpenForm(){
    formPopup.style.display = 'flex';
    formTitle.textContent = 'Add New Task';
    resetForm(); 
}

function HideTask(){
    submitBtn.style.display = 'none';
}
function resetForm() {
    taskIdInput.value = '';
    taskNameInput.value = '';
    taskDescInput.value = '';
    taskPriorityInput.value = 'High';
    errorDisplay.textContent = '';
    editTaskBtn.style.display = 'none';
    deleteTaskBtn.style.display = 'none';
}

function saveTasksToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTaskList() {
    taskList.innerHTML = ''; 
    tasks.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.classList.add('taskItem');
        taskItem.dataset.taskId = task.id;

        taskItem.innerHTML = `
            <div class="taskName">${task.name}</div>
        `;

        taskItem.addEventListener('click', function() {
            showTaskDetails(task);
        });

        taskList.appendChild(taskItem);
    });
}

function showTaskDetails(task) {
    OpenForm();

    taskIdInput.value = task.id || new Date().toISOString() ;
    taskNameInput.value = task.name;
    taskDescInput.value = task.description;
    taskPriorityInput.value = task.priority;

    formTitle.textContent = 'Edit Task';
    editTaskBtn.style.display = 'inline-block';
    deleteTaskBtn.style.display = 'inline-block';


    editTaskBtn.addEventListener('click', function() {
        editTask(task.id);
    });
    deleteTaskBtn.addEventListener('click', function() {
         deleteTask(task.id);
    });
}


function createTask() {
    const taskId = taskIdInput.value.trim();
    const taskName = taskNameInput.value.trim();
    const taskDesc = taskDescInput.value.trim();
    const taskPriority = taskPriorityInput.value.trim();

    if (!taskName || !taskDesc) {
        errorDisplay.textContent = 'Please fill out all fields.';
        return;
    }

    const newTask = {
        id: taskId ,
        name: taskName,
        description: taskDesc,
        priority: taskPriority
    };

    tasks.push(newTask);
    saveTasksToLocalStorage();
    renderTaskList();
    CloseForm();
}

function editTask(taskId) {
    const task = tasks.find(t => t.id === taskId);

    if (!task) return;

    task.name = taskNameInput.value.trim();
    task.description = taskDescInput.value.trim();
    task.priority = taskPriorityInput.value.trim();

    saveTasksToLocalStorage();
    renderTaskList();
    taskPriorityInput.focus();

    
}

function deleteTask(taskId) {
    tasks = tasks.filter(t => t.id !== taskId);
    saveTasksToLocalStorage();
    renderTaskList();
    CloseForm();
}

CloseForm();

searchInput.addEventListener('input', function () {
    const searchTerm = this.value.toLowerCase();

    const taskItems = document.querySelectorAll('.taskItem');
    
    taskItems.forEach(item => {
        const taskName = item.querySelector('.taskName').textContent.toLowerCase();
        if (taskName.includes(searchTerm)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
});

openFormBtn.addEventListener('click', OpenForm);
cancelBtn.addEventListener('click', CloseForm);
submitBtn.addEventListener('click', createTask);


renderTaskList();
