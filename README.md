# 할일 관리 앱 (Todo Management App)

> 간단하고 직관적인 웹 기반 할일 관리 애플리케이션

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://www.ecma-international.org/ecma-262/)
[![HTML5](https://img.shields.io/badge/HTML-5-orange.svg)](https://www.w3.org/TR/html52/)
[![CSS3](https://img.shields.io/badge/CSS-3-blue.svg)](https://www.w3.org/Style/CSS/)

---

## 📋 목차

- [프로젝트 소개](#-프로젝트-소개)
- [주요 기능](#-주요-기능)
- [파일 구조](#-파일-구조)
- [시작하기](#-시작하기)
- [개발 가이드](#-개발-가이드)
- [API 문서](#-api-문서)
- [기술 스택](#-기술-스택)
- [브라우저 호환성](#-브라우저-호환성)
- [트러블슈팅](#-트러블슈팅)
- [기여 방법](#-기여-방법)
- [로드맵](#-로드맵)

---

## 🎯 프로젝트 소개

**할일 관리 앱**은 Vanilla JavaScript로 구현된 경량의 할일 관리 애플리케이션입니다. 별도의 프레임워크나 라이브러리 없이 순수 JavaScript만으로 구현되어, JavaScript의 핵심 개념을 학습하기에 적합한 프로젝트입니다.

### 왜 이 프로젝트인가?

- **학습 목적**: JavaScript, DOM 조작, LocalStorage API 학습
- **경량화**: 외부 의존성 없이 순수 JavaScript 사용
- **실용성**: 실제 사용 가능한 완전한 CRUD 애플리케이션
- **확장성**: 추가 기능 구현이 용이한 구조

### 프로젝트 특징

✅ **순수 JavaScript** - 프레임워크 없이 구현
✅ **반응형 디자인** - 모바일/데스크톱 모두 지원
✅ **데이터 영구 저장** - LocalStorage 사용
✅ **JSDoc 문서화** - 모든 함수에 상세한 주석
✅ **보안 고려** - XSS 방지, 입력 검증
✅ **접근성** - 키보드 네비게이션 지원

---

## ✨ 주요 기능

### 핵심 기능

| 기능 | 설명 | 단축키 |
|------|------|--------|
| **할일 추가** | 새로운 할일을 목록에 추가 | `Enter` |
| **할일 삭제** | 확인 후 할일 영구 삭제 | - |
| **완료 토글** | 할일의 완료/미완료 상태 전환 | - |
| **필터링** | 전체/진행중/완료 필터 | - |
| **통계 표시** | 실시간 할일 개수 표시 | - |
| **데이터 저장** | LocalStorage 자동 저장 | - |

### 부가 기능

- 📅 **날짜 표시**: 오늘 날짜를 한국어 형식으로 표시
- 🔒 **입력 검증**: 빈 문자열 및 최대 길이(100자) 제한
- 🎨 **애니메이션**: 부드러운 hover 및 transition 효과
- 📱 **반응형**: 모바일 환경에 최적화된 UI
- ⚡ **실시간 업데이트**: 상태 변경 시 즉시 UI 반영

---

## 📁 파일 구조

```
claude-practice/
├── 📄 index.html              # 메인 HTML 파일 (UI 구조)
├── 🎨 styles.css              # 스타일시트 (반응형 디자인)
├── ⚙️  app.js                 # 메인 애플리케이션 로직
├── 🛠️  utils.js               # 유틸리티 함수 모음
├── 📚 API_DOCUMENTATION.md    # 상세 API 문서
├── 📖 README.md               # 프로젝트 문서 (현재 파일)
└── 🚫 .gitignore              # Git 제외 파일 설정
```

### 파일별 역할

#### `index.html` (44줄)
- **역할**: 애플리케이션의 HTML 구조 정의
- **주요 요소**:
  - 할일 입력 폼
  - 필터 버튼 (전체/진행중/완료)
  - 할일 목록 컨테이너
  - 통계 정보 표시 영역
- **의존성**: `styles.css`, `utils.js`, `app.js`

#### `styles.css` (216줄)
- **역할**: 애플리케이션 스타일링
- **주요 기능**:
  - Flexbox 레이아웃
  - 그라디언트 배경
  - 반응형 미디어 쿼리
  - 애니메이션 효과
- **브레이크포인트**: 480px (모바일)

#### `app.js` (217줄)
- **역할**: 메인 애플리케이션 로직
- **주요 함수** (13개):
  - 초기화: `init()`, `attachEventListeners()`
  - CRUD: `handleAddTodo()`, `deleteTodo()`, `toggleTodo()`
  - 렌더링: `renderTodos()`, `updateStats()`
  - 저장: `saveTodos()`, `loadTodos()`
- **전역 상태**: `todos`, `currentFilter`

#### `utils.js` (223줄)
- **역할**: 재사용 가능한 유틸리티 함수
- **주요 함수** (16개):
  - 날짜/시간: `formatDate()`, `formatTime()`
  - 검증: `validateTodoInput()`, `validateEmail()`
  - 파싱: `parseDate()`, `parseNumber()`
  - 기타: `debounce()`, `safeLocalStorage()`
- **특징**: 프레임워크 독립적, 다른 프로젝트에서도 재사용 가능

#### `API_DOCUMENTATION.md`
- **역할**: 모든 함수의 상세 API 문서
- **내용**: 파라미터, 반환값, 사용 예시, 타입 정의

---

## 🚀 시작하기

### 요구사항

- **웹 브라우저**: Chrome 51+, Firefox 54+, Safari 10+, Edge 15+
- **텍스트 에디터**: VS Code, Sublime Text 등 (선택사항)
- **로컬 서버**: 필요 없음 (파일 직접 실행 가능)

### 설치 및 실행

#### 방법 1: 파일 직접 열기 (가장 간단)

```bash
# 1. 저장소 클론
git clone <repository-url>
cd claude-practice

# 2. 브라우저에서 index.html 열기
# - Windows: explorer index.html
# - macOS: open index.html
# - Linux: xdg-open index.html
```

#### 방법 2: 로컬 서버 사용 (권장)

```bash
# Python 3 사용
python -m http.server 8000

# 또는 Python 2
python -m SimpleHTTPServer 8000

# 또는 Node.js (http-server 설치 필요)
npx http-server -p 8000

# 브라우저에서 접속
# http://localhost:8000
```

#### 방법 3: VS Code Live Server

1. VS Code에서 프로젝트 열기
2. Live Server 확장 프로그램 설치
3. `index.html` 우클릭 → "Open with Live Server"

### 첫 실행 확인

실행 후 다음 사항을 확인하세요:

✅ 화면 상단에 오늘 날짜가 표시됨
✅ 입력창과 추가 버튼이 보임
✅ 필터 버튼 (전체/진행중/완료)이 보임
✅ 통계가 "전체: 0", "진행중: 0", "완료: 0"으로 표시됨

### 기본 사용법

```
1. 입력창에 "장보기" 입력
   ↓
2. Enter 키 또는 "추가" 버튼 클릭
   ↓
3. 할일이 목록에 추가됨
   ↓
4. 체크박스 클릭 → 완료 처리 (취소선 표시)
   ↓
5. "삭제" 버튼 클릭 → 확인 후 삭제
```

---

## 👨‍💻 개발 가이드

### 개발 환경 설정

#### 1. Git 설정

```bash
# 저장소 초기화 (이미 되어있음)
git init

# 브랜치 확인
git branch
# * feature/add-validation
#   master

# 새 기능 브랜치 생성
git checkout -b feature/my-feature
```

#### 2. 에디터 설정 (VS Code 권장)

**추천 확장 프로그램**:
- ESLint
- Prettier
- Live Server
- JavaScript (ES6) code snippets

**설정 파일** (`.vscode/settings.json`):
```json
{
  "editor.formatOnSave": true,
  "editor.tabSize": 4,
  "files.eol": "\n"
}
```

### 코드 스타일 가이드

#### JavaScript

```javascript
// ✅ Good
function handleAddTodo() {
    const text = todoInput.value.trim();

    if (!validateTodoInput(text)) {
        alert('할일을 입력해주세요!');
        return;
    }

    // ...
}

// ❌ Bad
function handleAddTodo(){
  let text=todoInput.value.trim()
  if(!validateTodoInput(text)){alert('할일을 입력해주세요!')
  return}
}
```

**규칙**:
- 들여쓰기: 4 스페이스
- 세미콜론: 필수
- 문자열: 작은따옴표 `'` 사용
- 함수명: camelCase
- 상수: UPPER_SNAKE_CASE
- JSDoc 주석 필수

#### CSS

```css
/* ✅ Good */
.todo-item {
    display: flex;
    align-items: center;
    gap: 12px;
}

/* ❌ Bad */
.todo-item{display:flex;align-items:center;gap:12px}
```

**규칙**:
- 클래스명: kebab-case
- 속성 정렬: 알파벳 순
- 색상: hex (#667eea) 또는 rgb
- 단위: rem 우선, px는 필요시만

### 새 기능 추가하기

#### Step 1: 계획 수립

```markdown
**기능**: 할일 수정 기능
**목적**: 사용자가 작성한 할일의 텍스트를 수정할 수 있게 함
**구현 방법**:
1. 수정 버튼 추가
2. editTodo(id) 함수 구현
3. 인라인 편집 UI 추가
```

#### Step 2: 브랜치 생성

```bash
git checkout -b feature/edit-todo
```

#### Step 3: 코드 작성

```javascript
/**
 * 할일을 수정합니다.
 * @param {string} id - 수정할 할일의 고유 ID
 * @param {string} newText - 새로운 텍스트
 */
function editTodo(id, newText) {
    if (!validateTodoInput(newText)) {
        alert('유효하지 않은 입력입니다.');
        return;
    }

    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.text = newText;
        saveTodos();
        renderTodos();
    }
}
```

#### Step 4: 테스트

**수동 테스트 체크리스트**:
- [ ] 정상 입력 시 수정됨
- [ ] 빈 문자열 입력 시 알림 표시
- [ ] 100자 초과 시 알림 표시
- [ ] LocalStorage에 저장됨
- [ ] 화면이 즉시 업데이트됨

#### Step 5: 커밋 및 푸시

```bash
git add app.js
git commit -m "feat: 할일 수정 기능 구현

- editTodo() 함수 추가
- 수정 버튼 UI 추가
- 입력 검증 적용

🤖 Generated with Claude Code
Co-Authored-By: Claude <noreply@anthropic.com>"

git push origin feature/edit-todo
```

### 디버깅 팁

#### Chrome DevTools 활용

```javascript
// 1. 브레이크포인트 설정
function handleAddTodo() {
    debugger; // 여기서 실행 멈춤
    const text = todoInput.value.trim();
    // ...
}

// 2. 콘솔 로깅
console.log('todos:', todos);
console.table(todos); // 테이블 형태로 출력

// 3. LocalStorage 확인
// DevTools → Application → Local Storage → file://
```

#### 일반적인 문제 해결

**문제 1**: 할일이 저장되지 않음
```javascript
// 확인 사항
1. saveTodos()가 호출되는지 확인
2. try-catch 블록의 에러 확인
3. LocalStorage 용량 확인 (5-10MB 제한)
```

**문제 2**: 화면이 업데이트되지 않음
```javascript
// 확인 사항
1. renderTodos()가 호출되는지 확인
2. DOM 요소가 올바르게 선택되었는지 확인
3. 필터 상태가 올바른지 확인
```

**문제 3**: 이벤트가 작동하지 않음
```javascript
// 확인 사항
1. attachEventListeners()가 호출되었는지 확인
2. DOM이 로드된 후 실행되는지 확인
3. 이벤트 리스너 중복 등록 여부 확인
```

### 코드 리뷰 체크리스트

코드를 커밋하기 전에 다음을 확인하세요:

- [ ] JSDoc 주석이 모든 함수에 있는가?
- [ ] 입력 검증이 적용되었는가?
- [ ] XSS 공격 방지 처리가 되었는가?
- [ ] 에러 처리(try-catch)가 있는가?
- [ ] 변수명이 명확한가?
- [ ] 중복 코드가 없는가?
- [ ] 콘솔 로그를 제거했는가?
- [ ] 테스트를 수행했는가?

---

## 📚 API 문서

상세한 API 문서는 [API_DOCUMENTATION.md](API_DOCUMENTATION.md)를 참조하세요.

### 주요 함수 빠른 참조

#### app.js

| 함수 | 설명 | 파라미터 | 반환값 |
|------|------|----------|--------|
| `init()` | 앱 초기화 | 없음 | `void` |
| `handleAddTodo()` | 할일 추가 | 없음 | `void` |
| `deleteTodo(id)` | 할일 삭제 | `id: string` | `void` |
| `toggleTodo(id)` | 완료 토글 | `id: string` | `void` |
| `renderTodos()` | 화면 렌더링 | 없음 | `void` |

#### utils.js

| 함수 | 설명 | 파라미터 | 반환값 |
|------|------|----------|--------|
| `formatDate(date)` | 날짜 포맷 | `date: Date` | `string` |
| `formatTime(date)` | 시간 포맷 | `date: Date` | `string` |
| `validateTodoInput(text)` | 입력 검증 | `text: string` | `boolean` |
| `escapeHtml(text)` | HTML 이스케이프 | `text: string` | `string` |

---

## 🛠️ 기술 스택

### 프론트엔드

| 기술 | 버전 | 용도 |
|------|------|------|
| HTML5 | - | 구조 |
| CSS3 | - | 스타일링 |
| JavaScript | ES6+ | 로직 |

### 주요 API 및 기능

- **LocalStorage API**: 데이터 영구 저장
- **DOM API**: 화면 조작
- **ES6+ 기능**:
  - Arrow Functions
  - Template Literals
  - Destructuring
  - Spread Operator
  - Array Methods (map, filter, find)

### 사용하지 않는 것

❌ jQuery
❌ React/Vue/Angular
❌ Bootstrap
❌ npm/webpack
❌ TypeScript

---

## 🌐 브라우저 호환성

### 지원 브라우저

| 브라우저 | 최소 버전 | 테스트 완료 |
|----------|-----------|-------------|
| Chrome | 51+ | ✅ |
| Firefox | 54+ | ✅ |
| Safari | 10+ | ✅ |
| Edge | 15+ | ✅ |

### 필수 기능

- ES6+ 지원
- LocalStorage API
- Flexbox
- CSS Grid
- `String.padStart()`
- Spread Operator

### IE 지원

⚠️ **Internet Explorer는 지원하지 않습니다.**

IE 지원이 필요한 경우:
1. Babel로 ES5로 트랜스파일
2. Polyfill 추가 (core-js)
3. Flexbox 대체 레이아웃 사용

---

## 🔧 트러블슈팅

### 자주 발생하는 문제

#### Q1. 할일이 새로고침 후 사라짐

**원인**: LocalStorage 접근 권한 또는 용량 초과

**해결 방법**:
```javascript
// 1. 브라우저 콘솔에서 확인
localStorage.getItem('todos'); // null이면 저장 안됨

// 2. 용량 확인
JSON.stringify(todos).length; // 바이트 수

// 3. 수동으로 저장 테스트
localStorage.setItem('test', 'value');
localStorage.getItem('test'); // 'value' 반환되어야 함
```

#### Q2. CSS 스타일이 적용되지 않음

**원인**: 파일 경로 오류 또는 캐시

**해결 방법**:
```bash
# 1. 파일 경로 확인
# index.html에서:
<link rel="stylesheet" href="styles.css">
# href가 정확한지 확인

# 2. 캐시 삭제
Ctrl + Shift + R (Windows)
Cmd + Shift + R (Mac)

# 3. 개발자 도구에서 확인
# Network 탭 → styles.css 상태 확인
```

#### Q3. JavaScript 에러 발생

**원인**: 스크립트 로딩 순서 또는 DOM 미준비

**해결 방법**:
```html
<!-- index.html에서 스크립트 순서 확인 -->
<!-- utils.js가 app.js보다 먼저 로드되어야 함 -->
<script src="utils.js"></script>
<script src="app.js"></script>
```

### 성능 이슈

**문제**: 할일이 많을 때 느려짐

**해결 방법**:
1. 가상 스크롤 구현
2. 렌더링 최적화 (증분 업데이트)
3. 디바운스 적용

---

## 🤝 기여 방법

### 버그 리포트

GitHub Issues에 다음 정보와 함께 버그를 리포트해주세요:

```markdown
## 버그 설명
[버그에 대한 명확한 설명]

## 재현 단계
1. '...' 클릭
2. '...' 입력
3. 에러 발생

## 예상 동작
[예상했던 정상 동작]

## 실제 동작
[실제로 발생한 동작]

## 환경
- 브라우저: Chrome 120
- OS: Windows 11
- 버전: v1.0.0

## 스크린샷
[가능하면 첨부]
```

### Pull Request 가이드

1. **Fork & Clone**
   ```bash
   git clone https://github.com/your-username/claude-practice.git
   ```

2. **브랜치 생성**
   ```bash
   git checkout -b feature/your-feature
   ```

3. **개발 & 테스트**
   - 코드 작성
   - 테스트 수행
   - 문서 업데이트

4. **커밋**
   ```bash
   git commit -m "feat: 새 기능 추가"
   ```

5. **푸시 & PR 생성**
   ```bash
   git push origin feature/your-feature
   ```

### 커밋 메시지 규칙

```
<type>: <subject>

<body>

<footer>
```

**타입**:
- `feat`: 새 기능
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 포맷팅
- `refactor`: 리팩토링
- `test`: 테스트 추가
- `chore`: 빌드/설정 변경

**예시**:
```
feat: 할일 수정 기능 추가

- editTodo() 함수 구현
- 수정 버튼 UI 추가
- 입력 검증 적용

Closes #123
```

---

## 🗺️ 로드맵

### v1.1.0 (예정)

- [ ] 할일 수정 기능
- [ ] 드래그 앤 드롭으로 순서 변경
- [ ] 다크 모드
- [ ] 키보드 단축키

### v1.2.0 (예정)

- [ ] 카테고리/태그 기능
- [ ] 마감일 설정
- [ ] 알림 기능
- [ ] 검색 기능

### v2.0.0 (장기)

- [ ] 백엔드 연동 (Firebase/Supabase)
- [ ] 사용자 인증
- [ ] 다중 디바이스 동기화
- [ ] PWA 변환

---

## 📄 라이선스

MIT License

Copyright (c) 2025 Claude Practice Project

---

## 📞 문의 및 지원

- **이슈 트래커**: [GitHub Issues](https://github.com/your-repo/issues)
- **이메일**: your-email@example.com
- **문서**: [API Documentation](API_DOCUMENTATION.md)

---

## 🙏 감사의 말

이 프로젝트는 JavaScript 학습을 위해 만들어졌습니다.

**도움을 준 도구들**:
- [MDN Web Docs](https://developer.mozilla.org/)
- [VS Code](https://code.visualstudio.com/)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

---

**Happy Coding! 즐거운 코딩 되세요!** 🚀
