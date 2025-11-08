# 할일 관리 앱 API 문서

> 프로젝트의 모든 함수에 대한 상세 문서입니다.

## 목차
- [app.js - 메인 애플리케이션](#appjs---메인-애플리케이션)
- [utils.js - 유틸리티 함수](#utilsjs---유틸리티-함수)

---

# app.js - 메인 애플리케이션

## 초기화 및 이벤트

### `init()`

앱을 초기화하고 모든 필요한 설정을 수행합니다.

**설명**: LocalStorage에서 데이터를 불러오고 초기 렌더링을 수행합니다.

**파라미터**: 없음

**반환값**: `void`

**사용 예시**:
```javascript
// 앱 시작 시 자동 호출됨
init();
```

**호출 순서**:
1. `loadTodos()` - 데이터 불러오기
2. `displayCurrentDate()` - 날짜 표시
3. `renderTodos()` - 할일 목록 렌더링
4. `updateStats()` - 통계 업데이트
5. `attachEventListeners()` - 이벤트 리스너 등록

---

### `attachEventListeners()`

모든 이벤트 리스너를 DOM 요소에 등록합니다.

**설명**: 버튼 클릭 및 키보드 이벤트를 처리합니다.

**파라미터**: 없음

**반환값**: `void`

**사용 예시**:
```javascript
attachEventListeners();
```

**등록되는 이벤트**:
- 추가 버튼 클릭
- Enter 키 입력
- 필터 버튼 클릭

---

### `displayCurrentDate()`

현재 날짜를 화면에 표시합니다.

**설명**: 오늘 날짜를 한국어 형식으로 포맷하여 헤더에 표시합니다.

**파라미터**: 없음

**반환값**: `void`

**사용 예시**:
```javascript
displayCurrentDate();
// 결과: "2025년 11월 08일 (토)" 형식으로 표시
```

**의존성**: `formatDate()` 함수 사용

---

## 할일 관리

### `handleAddTodo()`

새로운 할일을 추가하는 핸들러 함수입니다.

**설명**: 입력값을 검증하고 유효한 경우 할일 목록에 추가합니다.

**파라미터**: 없음

**반환값**: `void`

**사용 예시**:
```javascript
// 사용자가 입력 후 추가 버튼 클릭 또는 Enter 키 입력
handleAddTodo();
```

**처리 과정**:
1. 입력값 trim
2. 빈 문자열 검증
3. `validateTodoInput()` 검증
4. 새 할일 객체 생성
5. `todos` 배열에 추가
6. LocalStorage 저장
7. UI 업데이트
8. 입력창 초기화 및 포커스

**할일 객체 구조**:
```javascript
{
    id: "l3x9k2p4",           // 고유 ID
    text: "장보기",            // 할일 내용
    completed: false,         // 완료 상태
    createdAt: "2025-11-08T12:30:00.000Z"  // 생성 시간
}
```

---

### `deleteTodo(id)`

지정된 ID의 할일을 삭제합니다.

**설명**: 사용자 확인 후 할일을 영구적으로 삭제합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `id` | `string` | 삭제할 할일의 고유 ID |

**반환값**: `void`

**사용 예시**:
```javascript
deleteTodo('l3x9k2p4');
// 확인 대화상자 표시 → 확인 시 삭제
```

**처리 과정**:
1. 확인 대화상자 표시
2. 확인 시 배열에서 필터링
3. LocalStorage 저장
4. UI 업데이트

---

### `toggleTodo(id)`

할일의 완료 상태를 토글합니다.

**설명**: 완료 ↔ 미완료 상태를 전환합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `id` | `string` | 토글할 할일의 고유 ID |

**반환값**: `void`

**사용 예시**:
```javascript
toggleTodo('l3x9k2p4');
// completed: false → true (또는 반대)
```

**처리 과정**:
1. ID로 할일 찾기
2. `completed` 속성 반전
3. LocalStorage 저장
4. UI 업데이트

---

## 렌더링

### `renderTodos()`

할일 목록을 화면에 렌더링합니다.

**설명**: 현재 선택된 필터에 따라 할일을 표시합니다.

**파라미터**: 없음

**반환값**: `void`

**사용 예시**:
```javascript
renderTodos();
// 현재 필터에 맞는 할일들이 화면에 표시됨
```

**렌더링 로직**:
1. `getFilteredTodos()`로 필터링된 목록 가져오기
2. 빈 목록이면 안내 메시지 표시
3. 각 할일을 HTML로 변환
4. DOM에 삽입

**생성되는 HTML 구조**:
```html
<li class="todo-item completed" data-id="l3x9k2p4">
    <input type="checkbox" class="todo-checkbox" checked>
    <span class="todo-text">장보기</span>
    <span class="todo-time">14:30</span>
    <button class="delete-btn">삭제</button>
</li>
```

---

### `getFilteredTodos()`

현재 필터 상태에 따라 필터된 할일 목록을 반환합니다.

**설명**: 전체/진행중/완료 필터를 적용합니다.

**파라미터**: 없음

**반환값**: `Array<Object>` - 필터링된 할일 배열

**사용 예시**:
```javascript
const filtered = getFilteredTodos();
// currentFilter가 'active'면 미완료 항목만 반환
// currentFilter가 'completed'면 완료 항목만 반환
// currentFilter가 'all'이면 모든 항목 반환
```

**필터 종류**:
- `'all'`: 모든 할일
- `'active'`: 진행중 할일 (`completed: false`)
- `'completed'`: 완료된 할일 (`completed: true`)

---

### `updateStats()`

할일 통계 정보를 업데이트합니다.

**설명**: 전체, 진행중, 완료된 할일의 개수를 표시합니다.

**파라미터**: 없음

**반환값**: `void`

**사용 예시**:
```javascript
updateStats();
// 결과: "전체: 10", "진행중: 7", "완료: 3"
```

**계산 로직**:
```javascript
전체 = todos.length
진행중 = todos.filter(t => !t.completed).length
완료 = todos.filter(t => t.completed).length
```

---

## 데이터 저장/불러오기

### `saveTodos()`

할일 목록을 LocalStorage에 저장합니다.

**설명**: `todos` 배열을 JSON으로 직렬화하여 저장합니다.

**파라미터**: 없음

**반환값**: `void`

**사용 예시**:
```javascript
saveTodos();
// localStorage.setItem('todos', '[{...}, {...}]')
```

**에러 처리**: 저장 실패 시 콘솔에 에러 출력

---

### `loadTodos()`

LocalStorage에서 할일 목록을 불러옵니다.

**설명**: 저장된 데이터를 파싱하여 `todos` 배열에 로드합니다.

**파라미터**: 없음

**반환값**: `void`

**사용 예시**:
```javascript
loadTodos();
// LocalStorage에서 데이터 로드 → todos 배열 초기화
```

**에러 처리**:
- 데이터 없음: 빈 배열 `[]`
- 파싱 실패: 빈 배열 `[]` + 콘솔 에러

---

## 유틸리티

### `generateId()`

고유한 ID를 생성합니다.

**설명**: 타임스탬프와 랜덤 값을 조합하여 고유 ID를 생성합니다.

**파라미터**: 없음

**반환값**: `string` - 타임스탬프 기반의 고유 ID

**사용 예시**:
```javascript
const id = generateId();
// 예: "l3x9k2p4rtv"
```

**생성 방식**:
```javascript
Date.now().toString(36) + Math.random().toString(36).substr(2)
// 1699435200000 (10진수) → "l3x9k2p" (36진수)
// + 랜덤 문자열
```

---

### `escapeHtml(text)`

XSS 공격 방지를 위해 HTML 특수 문자를 이스케이프합니다.

**설명**: 사용자 입력을 안전하게 HTML에 표시하기 위해 특수 문자를 변환합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `text` | `string` | 이스케이프할 텍스트 |

**반환값**: `string` - 이스케이프된 텍스트

**사용 예시**:
```javascript
const safe = escapeHtml('<script>alert("XSS")</script>');
// 결과: "&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;"

const safe2 = escapeHtml('할일 & 메모');
// 결과: "할일 &amp; 메모"
```

**변환 규칙**:
- `<` → `&lt;`
- `>` → `&gt;`
- `&` → `&amp;`
- `"` → `&quot;`
- `'` → `&#39;`

---

# utils.js - 유틸리티 함수

## 날짜/시간 포맷

### `formatDate(date)`

날짜를 한국어 형식으로 포맷합니다.

**설명**: Date 객체를 "YYYY년 MM월 DD일 (요일)" 형식으로 변환합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `date` | `Date` | 포맷할 날짜 객체 |

**반환값**: `string` - '2025년 01월 08일 (토)' 형식의 문자열

**사용 예시**:
```javascript
const today = new Date('2025-11-08');
const formatted = formatDate(today);
// 결과: "2025년 11월 08일 (토)"
```

**출력 형식**:
- 연도: 4자리 숫자
- 월/일: 2자리 숫자 (0 패딩)
- 요일: 한글 (일, 월, 화, 수, 목, 금, 토)

---

### `formatTime(date)`

시간을 HH:MM 형식으로 포맷합니다.

**설명**: Date 객체에서 시간 부분만 추출하여 24시간 형식으로 변환합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `date` | `Date` | 포맷할 날짜 객체 |

**반환값**: `string` - '14:30' 형식의 시간 문자열

**사용 예시**:
```javascript
const now = new Date('2025-11-08T14:30:00');
const time = formatTime(now);
// 결과: "14:30"
```

**출력 형식**:
- 시: 00-23 (2자리)
- 분: 00-59 (2자리)

---

### `formatDateTime(date)`

날짜와 시간을 함께 포맷합니다.

**설명**: `formatDate()`와 `formatTime()`을 결합합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `date` | `Date` | 포맷할 날짜 객체 |

**반환값**: `string` - 날짜와 시간이 결합된 문자열

**사용 예시**:
```javascript
const now = new Date('2025-11-08T14:30:00');
const formatted = formatDateTime(now);
// 결과: "2025년 11월 08일 (토) 14:30"
```

**사용 상태**: ⚠️ 현재 app.js에서 미사용

---

### `formatRelativeTime(date)`

상대 시간을 표시합니다.

**설명**: 현재 시간과의 차이를 "방금 전", "3분 전" 형식으로 표시합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `date` | `Date` | 비교할 날짜 객체 |

**반환값**: `string` - 상대 시간 문자열

**사용 예시**:
```javascript
const past = new Date(Date.now() - 5 * 60 * 1000); // 5분 전
const relative = formatRelativeTime(past);
// 결과: "5분 전"

const yesterday = new Date(Date.now() - 25 * 60 * 60 * 1000); // 25시간 전
const relative2 = formatRelativeTime(yesterday);
// 결과: "1일 전"
```

**표시 규칙**:
- 1분 미만: "방금 전"
- 1-59분: "N분 전"
- 1-23시간: "N시간 전"
- 1-6일: "N일 전"
- 7일 이상: 전체 날짜 표시

**사용 상태**: ⚠️ 현재 app.js에서 미사용

---

## 유효성 검증

### `validateTodoInput(text)`

Todo 입력값의 유효성을 검증합니다.

**설명**: 할일 텍스트가 유효한지 확인합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `text` | `string` | 검증할 텍스트 |

**반환값**: `boolean` - 유효하면 `true`, 아니면 `false`

**사용 예시**:
```javascript
validateTodoInput('장보기');        // true
validateTodoInput('');              // false
validateTodoInput('   ');           // false
validateTodoInput('a'.repeat(100)); // true
validateTodoInput('a'.repeat(101)); // false
validateTodoInput(123);             // false
```

**검증 규칙**:
1. `null`, `undefined` 불가
2. 문자열 타입이어야 함
3. trim 후 길이 > 0
4. 최대 길이 100자 이하

---

### `validateEmail(email)`

이메일 주소의 유효성을 검증합니다.

**설명**: 기본적인 이메일 형식을 확인합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `email` | `string` | 검증할 이메일 주소 |

**반환값**: `boolean` - 유효한 이메일이면 `true`, 아니면 `false`

**사용 예시**:
```javascript
validateEmail('user@example.com');     // true
validateEmail('user@domain.co.kr');    // true
validateEmail('invalid-email');        // false
validateEmail('@example.com');         // false
validateEmail('user@');                // false
```

**검증 패턴**: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

**사용 상태**: ⚠️ 현재 app.js에서 미사용 (할일 앱에 이메일 기능 없음)

---

### `isValidDate(date)`

날짜 객체의 유효성을 검증합니다.

**설명**: Date 객체가 유효한 날짜인지 확인합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `date` | `Date` | 검증할 날짜 객체 |

**반환값**: `boolean` - 유효한 날짜면 `true`, 아니면 `false`

**사용 예시**:
```javascript
isValidDate(new Date('2025-11-08'));  // true
isValidDate(new Date('invalid'));     // false
isValidDate(new Date(NaN));           // false
isValidDate('2025-11-08');            // false (Date 객체가 아님)
```

**검증 조건**:
1. Date 객체 인스턴스여야 함
2. `NaN`이 아니어야 함

---

## 파싱 및 변환

### `parseDate(dateString)`

문자열을 날짜 객체로 안전하게 변환합니다.

**설명**: 문자열을 Date 객체로 변환하며, 실패 시 `null` 반환합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `dateString` | `string` | 변환할 날짜 문자열 |

**반환값**: `Date | null` - 변환된 날짜 객체 또는 `null`

**사용 예시**:
```javascript
const date1 = parseDate('2025-11-08');
// 결과: Date 객체

const date2 = parseDate('invalid date');
// 결과: null

const date3 = parseDate('2025-11-08T14:30:00');
// 결과: Date 객체
```

**에러 처리**: 파싱 실패 시 예외를 catch하고 `null` 반환

**사용 상태**: ⚠️ 현재 app.js에서 미사용

---

### `parseNumber(value, defaultValue = 0)`

값을 숫자로 안전하게 파싱합니다.

**설명**: 다양한 타입의 값을 숫자로 변환하며, 실패 시 기본값을 반환합니다.

**파라미터**:
| 이름 | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `value` | `any` | - | 변환할 값 |
| `defaultValue` | `number` | `0` | 변환 실패 시 반환할 기본값 |

**반환값**: `number` - 파싱된 숫자 또는 기본값

**사용 예시**:
```javascript
parseNumber('123');           // 123
parseNumber('45.67');         // 45.67
parseNumber('abc');           // 0
parseNumber('abc', -1);       // -1
parseNumber(null);            // 0
parseNumber(undefined, 100);  // 100
parseNumber('');              // 0
```

**변환 규칙**:
- 숫자 문자열 → 숫자
- `NaN` → `defaultValue`
- `null`, `undefined` → `defaultValue`

**사용 상태**: ⚠️ 현재 app.js에서 미사용

---

## 문자열 처리

### `truncateText(text, maxLength = 50)`

문자열을 지정된 길이로 자르고 말줄임표를 추가합니다.

**설명**: 긴 텍스트를 제한된 길이로 줄입니다.

**파라미터**:
| 이름 | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `text` | `string` | - | 자를 텍스트 |
| `maxLength` | `number` | `50` | 최대 길이 |

**반환값**: `string` - 잘린 텍스트

**사용 예시**:
```javascript
truncateText('짧은 텍스트');
// 결과: "짧은 텍스트"

truncateText('이것은 매우 긴 텍스트입니다. 계속 이어집니다...', 10);
// 결과: "이것은 매우 긴 텍..."

truncateText('Hello World', 5);
// 결과: "Hello..."
```

**동작**:
- 텍스트가 `maxLength` 이하: 원본 반환
- 텍스트가 `maxLength` 초과: 잘라내고 `...` 추가

**사용 상태**: ⚠️ 현재 app.js에서 미사용

---

## 배열/객체 유틸리티

### `removeDuplicates(array)`

배열에서 중복된 값을 제거합니다.

**설명**: Set을 사용하여 고유한 값만 남깁니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `array` | `Array` | 중복을 제거할 배열 |

**반환값**: `Array` - 중복이 제거된 새 배열

**사용 예시**:
```javascript
removeDuplicates([1, 2, 2, 3, 3, 3]);
// 결과: [1, 2, 3]

removeDuplicates(['a', 'b', 'a', 'c']);
// 결과: ['a', 'b', 'c']

removeDuplicates([1, '1', true, 'true']);
// 결과: [1, '1', true, 'true'] (타입 구분)
```

**특징**:
- 원본 배열 변경하지 않음
- 순서는 첫 등장 순서 유지
- 객체 참조 비교 (내용 비교 X)

**사용 상태**: ⚠️ 현재 app.js에서 미사용

---

### `isArray(value)`

값이 배열인지 확인합니다.

**설명**: `Array.isArray()`의 래퍼 함수입니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `value` | `any` | 확인할 값 |

**반환값**: `boolean` - 배열이면 `true`, 아니면 `false`

**사용 예시**:
```javascript
isArray([1, 2, 3]);         // true
isArray([]);                // true
isArray('array');           // false
isArray({ 0: 'a', 1: 'b' }); // false
isArray(null);              // false
```

**사용 상태**: ⚠️ 현재 app.js에서 미사용

---

### `isEmptyObject(obj)`

객체가 비어있는지 확인합니다.

**설명**: 객체에 열거 가능한 속성이 없는지 확인합니다.

**파라미터**:
| 이름 | 타입 | 설명 |
|------|------|------|
| `obj` | `Object` | 확인할 객체 |

**반환값**: `boolean` - 빈 객체면 `true`, 아니면 `false`

**사용 예시**:
```javascript
isEmptyObject({});                    // true
isEmptyObject({ name: 'John' });      // false
isEmptyObject([]);                    // false (배열은 객체지만 constructor가 다름)
isEmptyObject(null);                  // false
isEmptyObject(new Object());          // true
```

**검증 조건**:
1. `null`이 아니어야 함
2. `Object.keys(obj).length === 0`
3. `constructor === Object`

**사용 상태**: ⚠️ 현재 app.js에서 미사용

---

## 성능 최적화

### `debounce(func, wait = 300)`

디바운스 함수를 생성합니다.

**설명**: 연속된 호출을 지연시켜 마지막 호출만 실행합니다.

**파라미터**:
| 이름 | 타입 | 기본값 | 설명 |
|------|------|--------|------|
| `func` | `Function` | - | 디바운스할 함수 |
| `wait` | `number` | `300` | 대기 시간 (밀리초) |

**반환값**: `Function` - 디바운스된 함수

**사용 예시**:
```javascript
// 검색 입력 최적화
const searchInput = document.getElementById('search');
const debouncedSearch = debounce((value) => {
    console.log('검색:', value);
    // API 호출 등
}, 500);

searchInput.addEventListener('input', (e) => {
    debouncedSearch(e.target.value);
});

// 사용자가 'hello' 입력 시:
// h → 대기
// he → 대기 (이전 타이머 취소)
// hel → 대기 (이전 타이머 취소)
// hell → 대기 (이전 타이머 취소)
// hello → 500ms 후 실행: "검색: hello"
```

**사용 사례**:
- 검색 입력
- 윈도우 리사이즈
- 스크롤 이벤트
- 자동 저장

**사용 상태**: ⚠️ 현재 app.js에서 미사용

---

## LocalStorage 래퍼

### `safeLocalStorage()`

LocalStorage를 안전하게 사용하기 위한 래퍼 함수를 반환합니다.

**설명**: LocalStorage 사용 가능 여부를 확인하고 에러를 처리합니다.

**파라미터**: 없음

**반환값**: `Object` - `setItem`, `getItem`, `removeItem` 메서드를 가진 객체

**사용 예시**:
```javascript
const storage = safeLocalStorage();

// 데이터 저장
storage.setItem('user', { name: 'John', age: 30 });
// 결과: true (성공) / false (실패)

// 데이터 불러오기
const user = storage.getItem('user');
// 결과: { name: 'John', age: 30 }

const settings = storage.getItem('settings', { theme: 'light' });
// 결과: { theme: 'light' } (데이터 없을 시 기본값)

// 데이터 삭제
storage.removeItem('user');
// 결과: true (성공) / false (실패)
```

**메서드**:

#### `setItem(key, value)`
- **파라미터**:
  - `key` (string): 저장할 키
  - `value` (any): 저장할 값 (자동 JSON 직렬화)
- **반환**: `boolean`
- **예시**:
  ```javascript
  storage.setItem('todos', [{ id: 1, text: '할일' }]);
  ```

#### `getItem(key, defaultValue = null)`
- **파라미터**:
  - `key` (string): 가져올 키
  - `defaultValue` (any): 데이터 없을 시 기본값
- **반환**: `any`
- **예시**:
  ```javascript
  const todos = storage.getItem('todos', []);
  ```

#### `removeItem(key)`
- **파라미터**:
  - `key` (string): 삭제할 키
- **반환**: `boolean`
- **예시**:
  ```javascript
  storage.removeItem('todos');
  ```

**에러 처리**:
- LocalStorage 미지원: 모든 메서드가 실패 처리
- 할당량 초과: `false` 반환 + 콘솔 에러
- 파싱 실패: 기본값 반환 + 콘솔 에러

**사용 상태**: ⚠️ 현재 app.js에서 미사용 (직접 localStorage 사용 중)

---

## 전역 변수

### app.js

| 변수명 | 타입 | 설명 |
|--------|------|------|
| `todos` | `Array<Object>` | 모든 할일을 저장하는 배열 |
| `currentFilter` | `string` | 현재 필터 상태 ('all', 'active', 'completed') |

### DOM 참조

| 변수명 | 타입 | 설명 |
|--------|------|------|
| `todoInput` | `HTMLInputElement` | 할일 입력 필드 |
| `addBtn` | `HTMLButtonElement` | 추가 버튼 |
| `todoList` | `HTMLUListElement` | 할일 목록 컨테이너 |
| `currentDateEl` | `HTMLParagraphElement` | 날짜 표시 영역 |
| `filterBtns` | `NodeList` | 필터 버튼들 |
| `totalCountEl` | `HTMLSpanElement` | 전체 개수 표시 |
| `activeCountEl` | `HTMLSpanElement` | 진행중 개수 표시 |
| `completedCountEl` | `HTMLSpanElement` | 완료 개수 표시 |

---

## 타입 정의

### Todo 객체

```typescript
interface Todo {
    id: string;              // 고유 식별자
    text: string;            // 할일 내용
    completed: boolean;      // 완료 상태
    createdAt: string;       // ISO 8601 형식의 생성 시간
}
```

### 필터 타입

```typescript
type Filter = 'all' | 'active' | 'completed';
```

---

## 사용 흐름도

### 할일 추가 흐름

```
사용자 입력
    ↓
handleAddTodo()
    ↓
validateTodoInput() → 검증 실패 시 알림 + 종료
    ↓
generateId() → 새 ID 생성
    ↓
todos.push() → 배열에 추가
    ↓
saveTodos() → LocalStorage 저장
    ↓
renderTodos() → 화면 업데이트
    ↓
updateStats() → 통계 업데이트
```

### 할일 삭제 흐름

```
삭제 버튼 클릭
    ↓
deleteTodo(id)
    ↓
confirm() → 취소 시 종료
    ↓
todos.filter() → 배열에서 제거
    ↓
saveTodos() → LocalStorage 저장
    ↓
renderTodos() → 화면 업데이트
    ↓
updateStats() → 통계 업데이트
```

### 앱 초기화 흐름

```
init()
    ↓
loadTodos() → LocalStorage에서 데이터 로드
    ↓
displayCurrentDate() → 날짜 표시
    ↓
renderTodos() → 할일 목록 렌더링
    ↓
updateStats() → 통계 표시
    ↓
attachEventListeners() → 이벤트 등록
```

---

## 성능 고려사항

### 최적화 포인트

1. **렌더링 최적화**
   - 현재: 전체 목록 재렌더링
   - 개선 가능: Virtual DOM, 증분 업데이트

2. **필터링 중복**
   - `updateStats()`에서 3번 필터링
   - 개선 가능: 한 번만 필터링하고 재사용

3. **이벤트 위임 미사용**
   - 현재: 인라인 이벤트 핸들러
   - 개선 가능: 이벤트 위임 패턴

4. **불필요한 Date 객체 생성**
   - 렌더링마다 `new Date(createdAt)` 생성
   - 개선 가능: 캐싱

---

## 보안 고려사항

### XSS 방지

- ✅ `escapeHtml()` 사용으로 사용자 입력 이스케이프
- ⚠️ 인라인 이벤트 핸들러 사용 (CSP 위반 가능)

### 데이터 검증

- ✅ `validateTodoInput()` 입력 검증
- ✅ try-catch로 파싱 에러 처리
- ⚠️ LocalStorage 데이터 구조 검증 없음

### ID 생성

- ⚠️ `Math.random()` 사용 (예측 가능)
- 개선 가능: `crypto.randomUUID()`

---

## 브라우저 호환성

### 필수 기능

- ES6+ (화살표 함수, 템플릿 리터럴, const/let)
- LocalStorage API
- Array 메서드 (map, filter, find, forEach)
- String.padStart()
- 스프레드 연산자

### 지원 브라우저

- Chrome 51+
- Firefox 54+
- Safari 10+
- Edge 15+

---

## 라이선스

MIT License

## 문서 버전

- **버전**: 1.0.0
- **최종 수정일**: 2025-11-08
- **작성자**: Claude Code

---

## 변경 이력

### v1.0.0 (2025-11-08)
- 초기 API 문서 작성
- 모든 함수 문서화
- 사용 예시 추가
- 타입 정의 추가
