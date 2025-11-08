# 할일 관리 앱

간단하고 직관적인 웹 기반 할일 관리 애플리케이션입니다.

## 주요 기능

- 할일 추가 및 삭제
- 할일 완료 체크
- 필터링 (전체/진행중/완료)
- 실시간 통계 표시
- LocalStorage를 통한 데이터 영구 저장
- 반응형 디자인 (모바일 지원)

## 파일 구조

```
claude-practice/
├── index.html      # 메인 HTML 구조
├── styles.css      # 스타일시트
├── app.js          # Todo 추가/삭제 메인 로직
├── utils.js        # 날짜 포맷 및 유틸리티 함수
└── README.md       # 프로젝트 문서
```

## 사용 방법

1. 브라우저에서 `index.html` 파일을 엽니다
2. 입력창에 할일을 입력하고 "추가" 버튼을 클릭하거나 Enter 키를 누릅니다
3. 체크박스를 클릭하여 할일을 완료 처리합니다
4. "삭제" 버튼을 클릭하여 할일을 제거합니다
5. 필터 버튼을 사용하여 원하는 항목만 표시합니다

## 기술 스택

- HTML5
- CSS3 (Flexbox, Grid, Gradient)
- Vanilla JavaScript (ES6+)
- LocalStorage API

## 주요 함수 설명

### app.js
- `init()`: 앱 초기화
- `handleAddTodo()`: 할일 추가 처리
- `deleteTodo(id)`: 할일 삭제
- `toggleTodo(id)`: 할일 완료 상태 토글
- `renderTodos()`: 할일 목록 렌더링
- `updateStats()`: 통계 정보 업데이트

### utils.js
- `formatDate(date)`: 날짜를 한국어 형식으로 포맷
- `formatTime(date)`: 시간을 HH:MM 형식으로 포맷
- `validateTodoInput(text)`: 할일 입력 유효성 검증
- `formatRelativeTime(date)`: 상대 시간 표시
- `debounce(func, wait)`: 디바운스 함수
- `safeLocalStorage()`: 안전한 LocalStorage 사용

## 특징

- XSS 방지를 위한 HTML 이스케이프 처리
- 입력 길이 제한 (최대 100자)
- 사용자 확인 후 삭제 처리
- 부드러운 애니메이션 효과
- 키보드 지원 (Enter 키로 추가)

## 브라우저 호환성

- Chrome (최신 버전)
- Firefox (최신 버전)
- Safari (최신 버전)
- Edge (최신 버전)

## 라이선스

MIT License

## 개선 가능한 사항

- 할일 수정 기능
- 카테고리/태그 추가
- 마감일 설정
- 우선순위 지정
- 검색 기능
- 다크 모드
- 데이터 내보내기/가져오기
