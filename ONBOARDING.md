# 개발자 온보딩 가이드

> 할일 관리 앱 프로젝트에 오신 것을 환영합니다! 이 문서는 프로젝트를 처음 접하는 개발자를 위한 완벽한 가이드입니다.

---

## 목차

1. [프로젝트 개요](#1-프로젝트-개요)
2. [기술 스택](#2-기술-스택)
3. [파일 구조 상세 설명](#3-파일-구조-상세-설명)
4. [개발 환경 설정](#4-개발-환경-설정)
5. [코딩 컨벤션](#5-코딩-컨벤션)
6. [자주 하는 작업 예시](#6-자주-하는-작업-예시)
7. [트러블슈팅 가이드](#7-트러블슈팅-가이드)

---

## 1. 프로젝트 개요

### 프로젝트 소개

바닐라 JavaScript로 구현된 간단하면서도 실용적인 **할일 관리 애플리케이션**입니다. 프레임워크 없이 순수 JavaScript만으로 구현되어 있어, JavaScript의 기본기를 학습하거나 검토하기에 적합한 프로젝트입니다.

### 주요 기능

- ✅ 할일 추가/삭제/완료 처리
- 🔍 필터링 (전체/진행중/완료)
- 💾 LocalStorage를 통한 데이터 영구 저장
- 📊 실시간 통계 표시 (전체/진행중/완료 개수)
- 📱 반응형 디자인 (모바일 지원)
- 🔒 XSS 공격 방지 (HTML 이스케이프)
- ✨ 부드러운 애니메이션 효과

### 프로젝트 목표

1. **교육적 목적**: 바닐라 JS의 기본 개념 학습
2. **실용성**: 실제로 사용 가능한 할일 관리 기능
3. **코드 품질**: 깔끔하고 유지보수 가능한 코드
4. **테스트 커버리지**: Jest를 활용한 단위 테스트

---

## 2. 기술 스택

### 프론트엔드

| 기술 | 버전 | 용도 |
|------|------|------|
| **HTML5** | - | 마크업 구조 |
| **CSS3** | - | 스타일링 및 애니메이션 |
| **JavaScript (ES6+)** | - | 비즈니스 로직 |

### 개발 도구

| 도구 | 버전 | 용도 |
|------|------|------|
| **Jest** | ^29.7.0 | 단위 테스트 프레임워크 |
| **Babel** | ^7.24.0 | ES6+ 코드 트랜스파일 |
| **Git** | - | 버전 관리 |

### 브라우저 API

- **LocalStorage API**: 데이터 영구 저장
- **DOM API**: 요소 조작 및 이벤트 처리
- **Date API**: 날짜/시간 포맷팅

### 왜 프레임워크를 사용하지 않았나요?

1. **학습 목적**: JavaScript 기본기 학습에 집중
2. **단순성**: 작은 프로젝트에 프레임워크는 오버헤드
3. **성능**: 번들 사이즈가 작고 빠른 로딩
4. **호환성**: 모든 모던 브라우저에서 작동

---

## 3. 파일 구조 상세 설명

```
claude-practice/
│
├── index.html              # 메인 HTML 파일 (44줄)
├── styles.css              # 스타일시트 (216줄)
├── app.js                  # 메인 애플리케이션 로직 (228줄)
├── utils.js                # 유틸리티 함수 모음 (223줄)
│
├── package.json            # npm 프로젝트 설정
├── jest.config.js          # Jest 테스트 설정
├── .babelrc                # Babel 트랜스파일 설정
├── jest.setup.js           # Jest 글로벌 설정
├── app.test.js             # 단위 테스트 (570+줄)
│
├── .gitignore              # Git 제외 파일 목록
├── README.md               # 프로젝트 설명서
├── API_DOCUMENTATION.md    # API 상세 문서
└── ONBOARDING.md           # 이 파일
```

### 핵심 파일 상세 설명

#### 📄 `index.html` (44줄)

**목적**: 애플리케이션의 HTML 구조 정의

**주요 섹션**:
```html
<!-- 헤더 섹션 -->
<div class="header">
    <h1>할일 관리</h1>
    <p id="currentDate">2025년 01월 08일 (수)</p>
</div>

<!-- 입력 섹션 -->
<div class="input-section">
    <input type="text" id="todoInput" placeholder="할일을 입력하세요...">
    <button id="addBtn">추가</button>
</div>

<!-- 필터 버튼 -->
<div class="filter-buttons">
    <button class="filter-btn active" data-filter="all">전체</button>
    <button class="filter-btn" data-filter="active">진행중</button>
    <button class="filter-btn" data-filter="completed">완료</button>
</div>

<!-- 할일 목록 -->
<ul id="todoList"></ul>

<!-- 통계 -->
<div class="stats">...</div>
```

**스크립트 로딩 순서**:
1. `utils.js` (유틸리티 함수 먼저 로드)
2. `app.js` (메인 로직)

---

#### 🎨 `styles.css` (216줄)

**목적**: 모든 UI 스타일링 및 애니메이션

**주요 섹션**:

1. **전역 스타일** (1-30줄)
   ```css
   * { margin: 0; padding: 0; box-sizing: border-box; }
   body {
       background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
   }
   ```

2. **컨테이너 레이아웃** (32-50줄)
   ```css
   .container {
       max-width: 600px;
       margin: 50px auto;
       background: white;
       border-radius: 20px;
       box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
   }
   ```

3. **입력 섹션** (70-110줄)
   - Flexbox 레이아웃
   - 포커스 효과
   - 버튼 호버 애니메이션

4. **할일 아이템** (130-165줄)
   - 체크박스 커스텀 스타일
   - 완료 상태 시각적 표현 (줄 긋기)
   - 삭제 버튼 호버 효과

5. **애니메이션** (200-216줄)
   ```css
   @keyframes fadeIn {
       from { opacity: 0; transform: translateY(-10px); }
       to { opacity: 1; transform: translateY(0); }
   }
   ```

6. **반응형 디자인** (180-195줄)
   ```css
   @media (max-width: 480px) {
       .container { margin: 20px; padding: 20px; }
       input { font-size: 14px; }
   }
   ```

---

#### ⚙️ `app.js` (228줄)

**목적**: 애플리케이션의 핵심 비즈니스 로직

**전역 상태**:
```javascript
let todos = [];           // 할일 목록 배열
let currentFilter = 'all'; // 현재 필터 상태
```

**DOM 요소 참조**:
```javascript
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
// ... 등
```

**주요 함수** (총 13개):

| 함수명 | 라인 | 역할 |
|--------|------|------|
| `init()` | 19-25 | 앱 초기화 (엔트리 포인트) |
| `attachEventListeners()` | 31-47 | 이벤트 리스너 등록 |
| `displayCurrentDate()` | 52-54 | 현재 날짜 표시 |
| `handleAddTodo()` | 60-88 | 할일 추가 핸들러 |
| `deleteTodo(id)` | 94-101 | 할일 삭제 |
| `toggleTodo(id)` | 109-117 | 완료 상태 토글 |
| `renderTodos()` | 123-152 | 할일 목록 렌더링 |
| `getFilteredTodos()` | 158-167 | 필터링된 할일 반환 |
| `updateStats()` | 173-181 | 통계 업데이트 |
| `saveTodos()` | 186-192 | LocalStorage에 저장 |
| `loadTodos()` | 197-205 | LocalStorage에서 로드 |
| `generateId()` | 211-213 | 고유 ID 생성 |
| `escapeHtml(text)` | 220-224 | XSS 방지 이스케이프 |

**데이터 흐름**:
```
사용자 입력
  → handleAddTodo()
  → todos 배열 업데이트
  → saveTodos() (LocalStorage 저장)
  → renderTodos() (화면 갱신)
  → updateStats() (통계 갱신)
```

**중요한 패턴**:
```javascript
// 할일 추가 시 항상 이 순서로 실행
todos.push(newTodo);  // 1. 데이터 추가
saveTodos();          // 2. 저장
renderTodos();        // 3. 렌더링
updateStats();        // 4. 통계 업데이트
```

---

#### 🛠️ `utils.js` (223줄)

**목적**: 재사용 가능한 유틸리티 함수 모음

**함수 카테고리** (총 16개):

**1. 날짜/시간 포맷팅** (4개)
- `formatDate(date)`: "2025년 01월 08일 (수)" 형식
- `formatTime(date)`: "14:30" 형식
- `formatDateTime(date)`: 날짜+시간 결합
- `formatRelativeTime(date)`: "2분 전", "1시간 전" 등

**2. 유효성 검증** (4개)
- `validateTodoInput(text)`: 할일 입력 검증 (1-100자)
- `validateEmail(email)`: 이메일 형식 검증
- `isValidDate(date)`: Date 객체 유효성
- `parseDate(dateString)`: 안전한 날짜 파싱

**3. 문자열 처리** (2개)
- `parseNumber(value, defaultValue)`: 안전한 숫자 파싱
- `truncateText(text, maxLength)`: 텍스트 자르기

**4. 배열/객체 유틸** (3개)
- `removeDuplicates(array)`: 중복 제거
- `isArray(value)`: 배열 체크
- `isEmptyObject(obj)`: 빈 객체 체크

**5. 고급 기능** (2개)
- `debounce(func, wait)`: 함수 디바운싱
- `safeLocalStorage()`: LocalStorage 래퍼

**사용 예시**:
```javascript
// app.js에서 사용
displayCurrentDate() {
    currentDateEl.textContent = formatDate(new Date());
}

// 입력 검증
if (!validateTodoInput(text)) {
    alert('할일을 입력해주세요 (1-100자)');
    return;
}
```

---

#### 🧪 `app.test.js` (570+줄)

**목적**: Jest 단위 테스트 스위트

**테스트 구성**:

```javascript
describe('Todo Management App - Unit Tests', () => {

    // 각 테스트 전 초기화
    beforeEach(() => {
        todos = [];
        currentFilter = 'all';
        // localStorage 모킹 초기화
    });

    // 1. generateId() 테스트 (3개)
    describe('generateId()', () => {
        test('[정상] 고유한 ID를 생성해야 함', ...);
        test('[정상] ID는 문자열이어야 함', ...);
        test('[엣지] 연속으로 생성해도 중복되지 않아야 함', ...);
    });

    // 2. escapeHtml() 테스트 (5개)
    // 3. validateTodoInput() 테스트 (7개)
    // 4. saveTodos() 테스트 (4개)
    // 5. loadTodos() 테스트 (4개)
    // 6. getFilteredTodos() 테스트 (6개)
    // 7. updateStats() 테스트 (5개)
    // 8. 통합 테스트 (2개)
    // 9. 경계값 테스트 (5개)
    // 10. 성능 테스트 (2개)
});
```

**테스트 현황**:
- ✅ 전체 43개 테스트 중 35개 통과 (81%)
- ❌ 8개 실패 (localStorage 모킹 제약)

**Mock 객체**:
```javascript
// DOM 요소 모킹
const mockTodoInput = { value: '', focus: jest.fn() };
const mockTodoList = { innerHTML: '' };

// 전역 함수 모킹
global.alert = jest.fn();
global.confirm = jest.fn();
global.localStorage = { ... };
```

---

#### 📦 `package.json`

**목적**: npm 프로젝트 설정 및 의존성 관리

```json
{
  "name": "todo-management-app",
  "version": "1.0.0",
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  },
  "devDependencies": {
    "@babel/core": "^7.24.0",
    "@babel/preset-env": "^7.24.0",
    "babel-jest": "^29.7.0",
    "jest": "^29.7.0",
    "jest-environment-jsdom": "^29.7.0"
  }
}
```

---

#### ⚙️ `jest.config.js`

**목적**: Jest 테스트 환경 설정

```javascript
module.exports = {
  testEnvironment: 'jsdom',  // 브라우저 환경 시뮬레이션
  transform: {
    '^.+\\.js$': 'babel-jest',  // ES6+ 코드 변환
  },
};
```

---

## 4. 개발 환경 설정

### 4.1 사전 요구사항

설치해야 할 도구:

```bash
# Node.js 설치 확인 (v14 이상 권장)
node --version

# npm 설치 확인
npm --version

# Git 설치 확인
git --version
```

### 4.2 프로젝트 클론 및 설치

```bash
# 1. 저장소 클론 (또는 다운로드)
git clone <repository-url>
cd claude-practice

# 2. 의존성 설치
npm install

# 3. 설치 확인
npm test
```

### 4.3 개발 도구 권장사항

#### 필수 도구

- **코드 에디터**: VS Code (권장)
- **브라우저**: Chrome DevTools 또는 Firefox Developer Edition
- **Git 클라이언트**: Git Bash, GitHub Desktop, 또는 내장 터미널

#### VS Code 확장 프로그램 (선택사항)

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",      // ESLint
    "esbenp.prettier-vscode",       // Prettier
    "ritwickdey.liveserver",        // Live Server
    "formulahendry.auto-rename-tag", // Auto Rename Tag
    "christian-kohler.path-intellisense" // Path Intellisense
  ]
}
```

#### Live Server 설정

1. VS Code에서 `index.html` 열기
2. 우클릭 → "Open with Live Server"
3. 브라우저에서 `http://localhost:5500` 자동 실행
4. 파일 저장 시 자동 새로고침

### 4.4 프로젝트 실행 방법

#### 방법 1: 직접 HTML 파일 열기

```bash
# 파일 탐색기에서 index.html을 브라우저로 드래그
# 또는
start index.html  # Windows
open index.html   # macOS
```

#### 방법 2: Live Server (권장)

```bash
# VS Code에서 Live Server 실행
# 또는 Python SimpleHTTPServer
python -m http.server 8000
```

#### 방법 3: Node.js HTTP 서버

```bash
# http-server 설치 (글로벌)
npm install -g http-server

# 실행
http-server
```

### 4.5 테스트 실행

```bash
# 모든 테스트 실행
npm test

# Watch 모드 (파일 변경 감지)
npm run test:watch

# 커버리지 리포트 생성
npm run test:coverage
```

**커버리지 결과 확인**:
```bash
# coverage/lcov-report/index.html 열기
```

### 4.6 Git 설정

```bash
# 초기 설정 (최초 1회)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 현재 브랜치 확인
git branch

# 새 기능 브랜치 생성
git checkout -b feature/new-feature
```

---

## 5. 코딩 컨벤션

### 5.1 JavaScript 스타일 가이드

#### 변수 선언

```javascript
// ✅ 좋은 예
const maxLength = 100;        // 변경되지 않는 값
let currentFilter = 'all';    // 변경 가능한 값

// ❌ 나쁜 예
var maxLength = 100;          // var 사용 금지
```

#### 함수 선언

```javascript
// ✅ 좋은 예 - Arrow Function
const handleAddTodo = () => {
    // 간결한 함수
};

const formatDate = (date) => {
    // 한 줄로 반환 가능한 경우
    return `${year}년 ${month}월 ${day}일`;
};

// ❌ 나쁜 예
function handleAddTodo() {  // function 키워드보다 const 선호
    // ...
}
```

#### 명명 규칙

```javascript
// 변수/함수: camelCase
const todoInput = document.getElementById('todoInput');
const handleAddTodo = () => {};

// 상수: UPPER_SNAKE_CASE (선택사항)
const MAX_TODO_LENGTH = 100;
const DEFAULT_FILTER = 'all';

// DOM 요소: 접미사 'El' 또는 'Elem'
const currentDateEl = document.getElementById('currentDate');
const todoListEl = document.getElementById('todoList');

// 불린 변수: is, has, should 등으로 시작
const isEmpty = todos.length === 0;
const hasCompleted = todos.some(t => t.completed);
```

### 5.2 코드 구조

#### 파일 구조

```javascript
// 1. 전역 상태
let todos = [];
let currentFilter = 'all';

// 2. DOM 요소 참조
const todoInput = document.getElementById('todoInput');
// ...

// 3. 초기화 함수
const init = () => {
    // ...
};

// 4. 이벤트 핸들러
const handleAddTodo = () => {
    // ...
};

// 5. 비즈니스 로직
const renderTodos = () => {
    // ...
};

// 6. 유틸리티 함수
const generateId = () => {
    // ...
};

// 7. 앱 시작
init();
```

#### 함수 크기

```javascript
// ✅ 좋은 예 - 작고 집중된 함수
const updateStats = () => {
    const total = todos.length;
    const active = todos.filter(t => !t.completed).length;
    const completed = todos.filter(t => t.completed).length;

    totalCountEl.textContent = `전체: ${total}`;
    activeCountEl.textContent = `진행중: ${active}`;
    completedCountEl.textContent = `완료: ${completed}`;
};

// ❌ 나쁜 예 - 너무 많은 역할
const handleEverything = () => {
    // 100줄 이상의 코드...
};
```

### 5.3 주석 작성

#### JSDoc 주석

```javascript
/**
 * 할일을 삭제합니다.
 * @param {string} id - 삭제할 할일의 고유 ID
 */
const deleteTodo = (id) => {
    // ...
};

/**
 * 날짜를 한국어 형식으로 포맷합니다.
 * @param {Date} date - 포맷할 날짜 객체
 * @returns {string} '2025년 01월 08일 (토)' 형식의 문자열
 */
const formatDate = (date) => {
    // ...
};
```

#### TODO/FIXME 주석

```javascript
// TODO: 할일 수정 기능 구현
const editTodo = (id) => {
    // 아직 구현되지 않음
};

// FIXME: 삭제 버튼 이벤트 리스너 중복 문제
todoList.innerHTML = filteredTodos.map(...).join('');

// HACK: 임시 해결책, 추후 개선 필요
const quickFix = () => {
    // ...
};
```

### 5.4 에러 처리

```javascript
// ✅ 좋은 예 - try-catch 사용
const saveTodos = () => {
    try {
        localStorage.setItem('todos', JSON.stringify(todos));
    } catch (e) {
        console.error('저장 실패:', e);
        alert('저장에 실패했습니다.');
    }
};

// ✅ 좋은 예 - 입력 검증
const handleAddTodo = () => {
    const text = todoInput.value.trim();

    if (text === '') {
        alert('할일을 입력해주세요!');
        todoInput.focus();
        return;  // Early return
    }

    if (!validateTodoInput(text)) {
        alert('할일을 입력해주세요 (1-100자)');
        return;
    }

    // 메인 로직
};
```

### 5.5 보안 모범 사례

```javascript
// ✅ 좋은 예 - HTML 이스케이프
const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};

const renderTodo = (todo) => {
    return `<span>${escapeHtml(todo.text)}</span>`;
};

// ❌ 나쁜 예 - XSS 취약점
const renderTodo = (todo) => {
    return `<span>${todo.text}</span>`;  // 위험!
};
```

### 5.6 CSS 스타일 가이드

```css
/* 클래스 네이밍: kebab-case */
.todo-item { }
.filter-btn { }
.input-section { }

/* BEM 스타일 (선택사항) */
.todo-item__text { }
.todo-item__checkbox { }
.todo-item--completed { }

/* 들여쓰기: 4 스페이스 */
.container {
    max-width: 600px;
    margin: 50px auto;
}

/* 색상: 변수 사용 권장 */
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
}
```

---

## 6. 자주 하는 작업 예시

### 6.1 새로운 기능 추가하기

**예시: "할일 수정" 기능 구현**

#### Step 1: HTML 수정

```html
<!-- index.html -->
<li class="todo-item">
    <input type="checkbox" class="todo-checkbox">
    <span class="todo-text">할일 내용</span>
    <button class="edit-btn" onclick="editTodo('${todo.id}')">수정</button>
    <button class="delete-btn" onclick="deleteTodo('${todo.id}')">삭제</button>
</li>
```

#### Step 2: CSS 추가

```css
/* styles.css */
.edit-btn {
    padding: 5px 10px;
    background-color: #3498db;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    margin-right: 5px;
}

.edit-btn:hover {
    background-color: #2980b9;
}
```

#### Step 3: JavaScript 함수 구현

```javascript
// app.js

/**
 * 할일을 수정합니다.
 * @param {string} id - 수정할 할일의 고유 ID
 */
const editTodo = (id) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;

    const newText = prompt('새로운 내용을 입력하세요:', todo.text);
    if (!newText || newText.trim() === '') return;

    if (!validateTodoInput(newText)) {
        alert('할일을 입력해주세요 (1-100자)');
        return;
    }

    todo.text = newText.trim();
    saveTodos();
    renderTodos();
};
```

#### Step 4: 렌더링 함수 업데이트

```javascript
// app.js - renderTodos() 수정
const renderTodos = () => {
    const filteredTodos = getFilteredTodos();

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<li class="empty-message">할일이 없습니다</li>';
        return;
    }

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
                    <button class="edit-btn" onclick="editTodo('${todo.id}')">수정</button>
                    <button class="delete-btn" onclick="deleteTodo('${todo.id}')">삭제</button>
                </li>
            `;
        })
        .join('');
};
```

#### Step 5: 테스트 작성

```javascript
// app.test.js
describe('editTodo()', () => {
    test('[정상] 할일 내용을 수정해야 함', () => {
        todos = [
            { id: '1', text: '기존 내용', completed: false, createdAt: new Date().toISOString() }
        ];

        global.prompt = jest.fn(() => '새로운 내용');

        editTodo('1');

        expect(todos[0].text).toBe('새로운 내용');
        expect(localStorage.setItem).toHaveBeenCalled();
    });

    test('[에러] 빈 문자열 입력 시 수정 취소', () => {
        todos = [
            { id: '1', text: '기존 내용', completed: false, createdAt: new Date().toISOString() }
        ];

        global.prompt = jest.fn(() => '');

        editTodo('1');

        expect(todos[0].text).toBe('기존 내용');  // 변경되지 않음
    });
});
```

### 6.2 버그 수정하기

**예시: 중복 할일 추가 방지**

#### 문제 발견

```javascript
// 현재 코드: 같은 내용의 할일을 여러 번 추가 가능
handleAddTodo();  // "운동하기" 추가
handleAddTodo();  // "운동하기" 또 추가 (중복!)
```

#### 해결 방법

```javascript
// app.js - handleAddTodo() 수정
const handleAddTodo = () => {
    const text = todoInput.value.trim();

    if (text === '') {
        alert('할일을 입력해주세요!');
        todoInput.focus();
        return;
    }

    if (!validateTodoInput(text)) {
        alert('할일을 입력해주세요 (1-100자)');
        return;
    }

    // 🆕 중복 체크 추가
    const isDuplicate = todos.some(todo => todo.text === text);
    if (isDuplicate) {
        alert('이미 같은 내용의 할일이 있습니다!');
        todoInput.focus();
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
```

### 6.3 스타일 변경하기

**예시: 다크 모드 추가**

#### CSS 변수 정의

```css
/* styles.css */
:root {
    --bg-primary: white;
    --bg-secondary: #f8f9fa;
    --text-primary: #333;
    --text-secondary: #666;
    --border-color: #e0e0e0;
}

[data-theme="dark"] {
    --bg-primary: #1e1e1e;
    --bg-secondary: #2d2d2d;
    --text-primary: #e0e0e0;
    --text-secondary: #a0a0a0;
    --border-color: #444;
}

.container {
    background: var(--bg-primary);
    color: var(--text-primary);
}

.todo-item {
    border-bottom: 1px solid var(--border-color);
}
```

#### 토글 버튼 추가

```html
<!-- index.html -->
<div class="header">
    <h1>할일 관리</h1>
    <button id="themeToggle">🌙 다크 모드</button>
    <p id="currentDate">2025년 01월 08일 (수)</p>
</div>
```

#### JavaScript 로직

```javascript
// app.js
const themeToggle = document.getElementById('themeToggle');

const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    themeToggle.textContent = newTheme === 'dark' ? '☀️ 라이트 모드' : '🌙 다크 모드';

    // LocalStorage에 저장
    localStorage.setItem('theme', newTheme);
};

// 초기화 시 저장된 테마 로드
const loadTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️ 라이트 모드' : '🌙 다크 모드';
};

// 이벤트 리스너 등록
themeToggle.addEventListener('click', toggleTheme);

// init() 함수에 추가
const init = () => {
    loadTodos();
    loadTheme();  // 🆕 추가
    displayCurrentDate();
    renderTodos();
    updateStats();
    attachEventListeners();
};
```

### 6.4 성능 최적화하기

**예시: 대량 할일 렌더링 최적화**

#### 문제: 1000개 이상의 할일에서 느려짐

```javascript
// 현재 코드: 매번 전체 목록 렌더링
const renderTodos = () => {
    todoList.innerHTML = filteredTodos.map(...).join('');  // 느림
};
```

#### 해결 방법: Virtual Scrolling 또는 Pagination

```javascript
// app.js - 페이지네이션 추가
let currentPage = 1;
const itemsPerPage = 50;

const renderTodos = () => {
    const filteredTodos = getFilteredTodos();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedTodos = filteredTodos.slice(startIndex, endIndex);

    if (paginatedTodos.length === 0 && currentPage > 1) {
        currentPage = 1;
        renderTodos();
        return;
    }

    todoList.innerHTML = paginatedTodos
        .map((todo) => {
            // ... 렌더링 로직
        })
        .join('');

    renderPagination(filteredTodos.length);
};

const renderPagination = (totalItems) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const paginationEl = document.getElementById('pagination');

    paginationEl.innerHTML = `
        <button ${currentPage === 1 ? 'disabled' : ''} onclick="goToPage(${currentPage - 1})">이전</button>
        <span>페이지 ${currentPage} / ${totalPages}</span>
        <button ${currentPage === totalPages ? 'disabled' : ''} onclick="goToPage(${currentPage + 1})">다음</button>
    `;
};

const goToPage = (page) => {
    currentPage = page;
    renderTodos();
};
```

### 6.5 Git 워크플로우

#### 일반적인 개발 흐름

```bash
# 1. 최신 코드 pull
git pull origin main

# 2. 새 기능 브랜치 생성
git checkout -b feature/edit-todo

# 3. 코드 작성 및 테스트
# ... 개발 ...

# 4. 변경사항 확인
git status
git diff

# 5. 스테이징
git add app.js styles.css

# 6. 커밋
git commit -m "feat: 할일 수정 기능 추가

- editTodo() 함수 구현
- 수정 버튼 UI 추가
- 입력 검증 로직 추가
- 단위 테스트 작성"

# 7. 푸시
git push origin feature/edit-todo

# 8. Pull Request 생성 (GitHub)
```

#### 커밋 메시지 컨벤션

```bash
# 형식: <타입>: <제목>
#
# <본문>
#
# <푸터>

# 타입:
# - feat: 새로운 기능
# - fix: 버그 수정
# - docs: 문서 수정
# - style: 코드 포맷팅 (로직 변경 없음)
# - refactor: 코드 리팩토링
# - test: 테스트 추가/수정
# - chore: 빌드 설정 등

# 예시:
git commit -m "feat: 다크 모드 토글 기능 추가"
git commit -m "fix: 중복 할일 추가 버그 수정"
git commit -m "docs: API 문서 업데이트"
git commit -m "refactor: renderTodos 함수 성능 개선"
```

---

## 7. 트러블슈팅 가이드

### 7.1 일반적인 문제

#### 문제 1: 할일이 저장되지 않음

**증상**:
```
할일을 추가했는데 새로고침하면 사라짐
```

**원인**:
- LocalStorage가 비활성화됨
- Private/Incognito 모드 사용
- LocalStorage 용량 초과

**해결 방법**:

```javascript
// 1. LocalStorage 지원 확인
if (typeof Storage === 'undefined') {
    alert('이 브라우저는 LocalStorage를 지원하지 않습니다.');
}

// 2. Private 모드 감지
try {
    localStorage.setItem('test', 'test');
    localStorage.removeItem('test');
} catch (e) {
    alert('Private 모드에서는 데이터 저장이 제한됩니다.');
}

// 3. 저장 공간 확인
const checkStorageSpace = () => {
    try {
        const test = 'x'.repeat(1024 * 1024);  // 1MB
        localStorage.setItem('test', test);
        localStorage.removeItem('test');
        return true;
    } catch (e) {
        return false;
    }
};
```

#### 문제 2: XSS 공격 취약점

**증상**:
```javascript
// 악의적인 입력
할일 내용: <img src=x onerror="alert('XSS')">
```

**원인**:
- HTML 이스케이프 미적용
- innerHTML 직접 사용

**해결 방법**:

```javascript
// ❌ 나쁜 예
const renderTodo = (todo) => {
    return `<span>${todo.text}</span>`;  // 위험!
};

// ✅ 좋은 예
const renderTodo = (todo) => {
    return `<span>${escapeHtml(todo.text)}</span>`;  // 안전
};

// escapeHtml 함수 (utils.js에 이미 구현됨)
const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};
```

#### 문제 3: 테스트 실패

**증상**:
```bash
npm test
# FAIL ./app.test.js
# ● Test suite failed to run
```

**원인 1**: Node.js 버전 호환성

```bash
# 확인
node --version

# 해결: Node.js 14 이상 설치
```

**원인 2**: 의존성 설치 누락

```bash
# 해결
npm install
```

**원인 3**: Jest 캐시 문제

```bash
# 해결
npm test -- --clearCache
npm test
```

### 7.2 성능 문제

#### 문제: 할일 목록이 느림

**진단**:

```javascript
// Chrome DevTools Performance 프로파일링
console.time('renderTodos');
renderTodos();
console.timeEnd('renderTodos');
// renderTodos: 450ms (느림!)
```

**최적화**:

```javascript
// 1. DocumentFragment 사용
const renderTodosOptimized = () => {
    const fragment = document.createDocumentFragment();
    const filteredTodos = getFilteredTodos();

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `...`;
        fragment.appendChild(li);
    });

    todoList.innerHTML = '';
    todoList.appendChild(fragment);
};

// 2. Debounce 적용
const debouncedRender = debounce(renderTodos, 300);

// 3. Virtual Scrolling (대량 데이터)
// 위의 "페이지네이션 추가" 예시 참고
```

### 7.3 브라우저 호환성

#### 문제: 구형 브라우저에서 작동 안 함

**지원 브라우저**:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

**확인해야 할 기능**:

```javascript
// 1. Arrow Function
const test = () => {};  // IE11 미지원

// 2. Template Literal
const html = `<div>${value}</div>`;  // IE11 미지원

// 3. Spread Operator
const arr = [...array];  // IE11 미지원

// 4. LocalStorage
localStorage.setItem('key', 'value');  // 대부분 지원

// 5. const/let
const x = 1;  // IE11 미지원
```

**해결 방법**:

```bash
# Babel을 사용한 트랜스파일 (이미 설정됨)
npm run build  # (설정 필요)
```

### 7.4 디버깅 팁

#### Chrome DevTools 활용

```javascript
// 1. 중단점 설정
const handleAddTodo = () => {
    debugger;  // 여기서 실행 멈춤
    const text = todoInput.value.trim();
    // ...
};

// 2. 콘솔 로깅
console.log('todos:', todos);
console.table(todos);  // 테이블 형식으로 출력
console.time('render');
renderTodos();
console.timeEnd('render');

// 3. 조건부 중단점
if (todos.length > 100) {
    debugger;
}
```

#### LocalStorage 내용 확인

```javascript
// Chrome DevTools → Application → Local Storage
// 또는 콘솔에서:
console.log(localStorage.getItem('todos'));

// 예쁘게 출력
JSON.parse(localStorage.getItem('todos')).forEach((todo, i) => {
    console.log(`${i + 1}. ${todo.text} (${todo.completed ? '완료' : '진행중'})`);
});
```

#### 네트워크 문제 (외부 리소스)

```html
<!-- CDN 로드 실패 대비 -->
<script src="https://cdn.example.com/library.js"></script>
<script>
    // 폴백 로직
    if (typeof Library === 'undefined') {
        document.write('<script src="/local/library.js"><\/script>');
    }
</script>
```

### 7.5 자주 묻는 질문 (FAQ)

#### Q1: 왜 프레임워크를 안 쓰나요?

**A**: 이 프로젝트는 교육 목적으로 바닐라 JS의 기본기를 학습하기 위해 작성되었습니다. 실제 프로덕션에서는 React/Vue/Svelte 등의 사용을 고려할 수 있습니다.

#### Q2: 백엔드 서버가 없나요?

**A**: 현재는 프론트엔드 전용 앱입니다. LocalStorage를 사용하므로 서버가 필요 없습니다. 향후 확장 시 Firebase, Supabase, 또는 커스텀 백엔드를 추가할 수 있습니다.

#### Q3: 모바일 앱으로 만들 수 있나요?

**A**: 네! 다음 도구를 사용할 수 있습니다:
- **PWA**: Service Worker + Manifest 추가
- **Cordova/Capacitor**: 하이브리드 앱
- **Electron**: 데스크톱 앱

#### Q4: 테스트 커버리지를 100%로 만들 수 있나요?

**A**: 현재 81%입니다. 100%를 달성하려면:
1. `app.js`를 ES6 모듈로 리팩토링
2. 함수들을 `export`
3. 테스트에서 `import` 사용

```javascript
// app.js
export const saveTodos = () => { ... };
export const loadTodos = () => { ... };

// app.test.js
import { saveTodos, loadTodos } from './app.js';
```

#### Q5: 다국어 지원은 어떻게 하나요?

**A**: 간단한 방법:

```javascript
const i18n = {
    ko: {
        title: '할일 관리',
        addPlaceholder: '할일을 입력하세요...',
        addButton: '추가',
    },
    en: {
        title: 'Todo Manager',
        addPlaceholder: 'Enter a todo...',
        addButton: 'Add',
    },
};

let currentLang = 'ko';

const t = (key) => i18n[currentLang][key];

// 사용
document.querySelector('h1').textContent = t('title');
```

---

## 추가 리소스

### 공식 문서

- [MDN Web Docs](https://developer.mozilla.org/ko/) - JavaScript, DOM, Web API 참고서
- [Jest 공식 문서](https://jestjs.io/docs/getting-started) - 테스팅 프레임워크
- [Git 공식 문서](https://git-scm.com/doc) - 버전 관리

### 학습 자료

- [JavaScript.info](https://ko.javascript.info/) - 현대적인 JavaScript 튜토리얼
- [freeCodeCamp](https://www.freecodecamp.org/) - 무료 코딩 강좌
- [You Don't Know JS](https://github.com/getify/You-Dont-Know-JS) - 깊이 있는 JS 학습

### 도구

- [Can I Use](https://caniuse.com/) - 브라우저 호환성 확인
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - 성능/접근성 분석
- [RegExr](https://regexr.com/) - 정규표현식 테스트

---

## 연락처 및 기여

### 프로젝트 관리자

- **GitHub**: [프로젝트 저장소 URL]
- **이메일**: [담당자 이메일]

### 기여 방법

1. 이 저장소를 Fork
2. 새 브랜치 생성 (`git checkout -b feature/amazing-feature`)
3. 변경사항 커밋 (`git commit -m 'feat: Add amazing feature'`)
4. 브랜치에 Push (`git push origin feature/amazing-feature`)
5. Pull Request 생성

### 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능

---

**축하합니다! 이제 프로젝트를 시작할 준비가 되었습니다!** 🎉

질문이나 문제가 있으면 주저하지 말고 이슈를 등록하거나 팀원에게 문의하세요.
