// 전역 상태
let todos = [];
let currentFilter = 'all';

// DOM 요소
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const currentDateEl = document.getElementById('currentDate');
const filterBtns = document.querySelectorAll('.filter-btn');
const totalCountEl = document.getElementById('totalCount');
const activeCountEl = document.getElementById('activeCount');
const completedCountEl = document.getElementById('completedCount');

/**
 * 앱 초기화 함수
 * LocalStorage에서 데이터를 불러오고 초기 렌더링을 수행합니다.
 */
const init = () => {
    loadTodos();
    displayCurrentDate();
    renderTodos();
    updateStats();
    attachEventListeners();
};

/**
 * 이벤트 리스너 등록
 * 버튼 클릭 및 키보드 이벤트를 처리합니다.
 */
const attachEventListeners = () => {
    addBtn.addEventListener('click', handleAddTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleAddTodo();
        }
    });

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            currentFilter = e.target.dataset.filter;
            filterBtns.forEach((b) => b.classList.remove('active'));
            e.target.classList.add('active');
            renderTodos();
        });
    });
};

/**
 * 현재 날짜를 화면에 표시합니다.
 */
const displayCurrentDate = () => {
    currentDateEl.textContent = formatDate(new Date());
};

/**
 * 새로운 할일을 추가하는 핸들러 함수
 * 입력값을 검증하고 유효한 경우 할일 목록에 추가합니다.
 */
const handleAddTodo = () => {
    const text = todoInput.value.trim();

    // 빈 문자열 검증
    if (text === '') {
        alert('할일을 입력해주세요!');
        todoInput.focus();
        return;
    }

    if (!validateTodoInput(text)) {
        alert('할일을 입력해주세요 (1-100자)');
        return;
    }

    const newTodo = {
        id: generateId(),
        text,
        completed: false,
        createdAt: new Date().toISOString(),
    };

    todos.push(newTodo);
    saveTodos();
    renderTodos();
    updateStats();
    todoInput.value = '';
    todoInput.focus();
};

/**
 * 할일을 삭제합니다.
 * @param {string} id - 삭제할 할일의 고유 ID
 */
const deleteTodo = (id) => {
    if (confirm('정말 삭제하시겠습니까?')) {
        todos = todos.filter((todo) => todo.id !== id);
        saveTodos();
        renderTodos();
        updateStats();
    }
};

// TODO: 할일 수정 기능 구현

/**
 * 할일의 완료 상태를 토글합니다.
 * @param {string} id - 토글할 할일의 고유 ID
 */
const toggleTodo = (id) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
        updateStats();
    }
};

/**
 * 할일 목록을 화면에 렌더링합니다.
 * 현재 선택된 필터에 따라 할일을 표시합니다.
 */
const renderTodos = () => {
    const filteredTodos = getFilteredTodos();

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<li class="empty-message">할일이 없습니다</li>';
        return;
    }

    // FIXME: 삭제 버튼 이벤트 리스너 중복 문제
    todoList.innerHTML = filteredTodos
        .map((todo) => {
            const completedClass = todo.completed ? 'completed' : '';
            const checkedAttr = todo.completed ? 'checked' : '';

            return `
                <li class="todo-item ${completedClass}" data-id="${todo.id}">
                    <input
                        type="checkbox"
                        class="todo-checkbox"
                        ${checkedAttr}
                        onchange="toggleTodo('${todo.id}')"
                    >
                    <span class="todo-text">${escapeHtml(todo.text)}</span>
                    <span class="todo-time">${formatTime(new Date(todo.createdAt))}</span>
                    <button class="delete-btn" onclick="deleteTodo('${todo.id}')">삭제</button>
                </li>
            `;
        })
        .join('');
};

/**
 * 현재 필터 상태에 따라 필터된 할일 목록을 반환합니다.
 * @returns {Array} 필터링된 할일 배열
 */
const getFilteredTodos = () => {
    switch (currentFilter) {
        case 'active':
            return todos.filter((todo) => !todo.completed);
        case 'completed':
            return todos.filter((todo) => todo.completed);
        default:
            return todos;
    }
};

/**
 * 할일 통계 정보를 업데이트합니다.
 * 전체, 진행중, 완료된 할일의 개수를 표시합니다.
 */
const updateStats = () => {
    const total = todos.length;
    const active = todos.filter((t) => !t.completed).length;
    const completed = todos.filter((t) => t.completed).length;

    totalCountEl.textContent = `전체: ${total}`;
    activeCountEl.textContent = `진행중: ${active}`;
    completedCountEl.textContent = `완료: ${completed}`;
};

/**
 * 할일 목록을 LocalStorage에 저장합니다.
 */
const saveTodos = () => {
    try {
        localStorage.setItem('todos', JSON.stringify(todos));
    } catch (e) {
        console.error('저장 실패:', e);
    }
};

/**
 * LocalStorage에서 할일 목록을 불러옵니다.
 */
const loadTodos = () => {
    try {
        const stored = localStorage.getItem('todos');
        todos = stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.error('불러오기 실패:', e);
        todos = [];
    }
};

/**
 * 고유한 ID를 생성합니다.
 * @returns {string} 타임스탬프 기반의 고유 ID
 */
const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

/**
 * XSS 공격 방지를 위해 HTML 특수 문자를 이스케이프합니다.
 * @param {string} text - 이스케이프할 텍스트
 * @returns {string} 이스케이프된 텍스트
 */
const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};

// 앱 시작
init();
