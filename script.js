// 할일 데이터 관리
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// DOM 요소
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const progressList = document.getElementById('progressList');
const doneList = document.getElementById('doneList');

// 초기 렌더링
renderTasks();

// 이벤트 리스너
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

// 드래그 앤 드롭 이벤트 설정
setupDragAndDrop();

// 할일 추가
function addTask() {
    const content = taskInput.value.trim();
    if (!content) return;

    const task = {
        id: Date.now(),
        content: content,
        status: 'todo'
    };

    tasks.push(task);
    saveTasks();
    renderTasks();
    taskInput.value = '';
    taskInput.focus();
}

// 할일 삭제
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// 상태 변경
function moveTask(id, direction) {
    const statusOrder = ['todo', 'progress', 'done'];
    const task = tasks.find(t => t.id === id);

    if (!task) return;

    const currentIndex = statusOrder.indexOf(task.status);
    const newIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;

    if (newIndex >= 0 && newIndex < statusOrder.length) {
        task.status = statusOrder[newIndex];
        saveTasks();
        renderTasks();
    }
}

// LocalStorage 저장
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// 할일 렌더링
function renderTasks() {
    todoList.innerHTML = '';
    progressList.innerHTML = '';
    doneList.innerHTML = '';

    tasks.forEach(task => {
        const taskElement = createTaskElement(task);

        switch (task.status) {
            case 'todo':
                todoList.appendChild(taskElement);
                break;
            case 'progress':
                progressList.appendChild(taskElement);
                break;
            case 'done':
                doneList.appendChild(taskElement);
                break;
        }
    });
}

// 드래그 앤 드롭 설정
function setupDragAndDrop() {
    const taskLists = document.querySelectorAll('.task-list');

    taskLists.forEach(list => {
        list.addEventListener('dragover', handleDragOver);
        list.addEventListener('dragleave', handleDragLeave);
        list.addEventListener('drop', handleDrop);
    });
}

// 드래그 시작
function handleDragStart(e) {
    e.target.classList.add('dragging');
    e.dataTransfer.setData('text/plain', e.target.dataset.id);
    e.dataTransfer.effectAllowed = 'move';
}

// 드래그 종료
function handleDragEnd(e) {
    e.target.classList.remove('dragging');
    document.querySelectorAll('.task-list').forEach(list => {
        list.classList.remove('drag-over');
    });
}

// 드래그 오버
function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    e.currentTarget.classList.add('drag-over');
}

// 드래그 떠남
function handleDragLeave(e) {
    e.currentTarget.classList.remove('drag-over');
}

// 드롭
function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');

    const taskId = parseInt(e.dataTransfer.getData('text/plain'));
    const targetList = e.currentTarget;
    const newStatus = targetList.closest('.column').dataset.status;

    const task = tasks.find(t => t.id === taskId);
    if (task && task.status !== newStatus) {
        task.status = newStatus;
        saveTasks();
        renderTasks();
    }
}

// 할일 요소 생성
function createTaskElement(task) {
    const div = document.createElement('div');
    div.className = 'task-item';
    div.dataset.id = task.id;
    div.draggable = true;
    div.addEventListener('dragstart', handleDragStart);
    div.addEventListener('dragend', handleDragEnd);

    const content = document.createElement('div');
    content.className = 'task-content';
    content.textContent = task.content;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    // 이전 상태로 버튼 (todo가 아닐 때만)
    if (task.status !== 'todo') {
        const prevBtn = document.createElement('button');
        prevBtn.className = 'btn-prev';
        prevBtn.textContent = '← 이전';
        prevBtn.onclick = () => moveTask(task.id, 'prev');
        actions.appendChild(prevBtn);
    }

    // 다음 상태로 버튼 (done이 아닐 때만)
    if (task.status !== 'done') {
        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn-next';
        nextBtn.textContent = '다음 →';
        nextBtn.onclick = () => moveTask(task.id, 'next');
        actions.appendChild(nextBtn);
    }

    // 삭제 버튼
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-delete';
    deleteBtn.textContent = '삭제';
    deleteBtn.onclick = () => deleteTask(task.id);
    actions.appendChild(deleteBtn);

    div.appendChild(content);
    div.appendChild(actions);

    return div;
}
