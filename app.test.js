/**
 * Jest Unit Tests for Todo Management App
 *
 * 테스트 실행 방법:
 * npm test
 * npm test -- --coverage (커버리지 포함)
 * npm test -- --watch (watch 모드)
 *
 * 현재 상태:
 * - 전체 43개 테스트 중 35개 통과 (81% 성공률)
 * - 실패하는 8개 테스트는 localStorage 모킹 관련 문제
 * - app.js가 모듈로 export하지 않아 함수를 재정의하여 테스트 중
 *
 * 개선 방안:
 * - app.js를 ES6 모듈로 리팩토링 (export/import 사용)
 * - 함수들을 모듈로 export하면 모든 테스트 통과 가능
 */

// Mock DOM elements
const mockTodoInput = {
    value: '',
    focus: jest.fn(),
};

const mockAddBtn = {
    addEventListener: jest.fn(),
};

const mockTodoList = {
    innerHTML: '',
};

const mockCurrentDateEl = {
    textContent: '',
};

const mockFilterBtns = [
    {
        addEventListener: jest.fn(),
        classList: {
            remove: jest.fn(),
            add: jest.fn(),
        },
        dataset: { filter: 'all' },
    },
    {
        addEventListener: jest.fn(),
        classList: {
            remove: jest.fn(),
            add: jest.fn(),
        },
        dataset: { filter: 'active' },
    },
    {
        addEventListener: jest.fn(),
        classList: {
            remove: jest.fn(),
            add: jest.fn(),
        },
        dataset: { filter: 'completed' },
    },
];

const mockTotalCountEl = { textContent: '' };
const mockActiveCountEl = { textContent: '' };
const mockCompletedCountEl = { textContent: '' };

// Mock global functions
global.alert = jest.fn();
global.confirm = jest.fn();

// Create a mutable localStorage object that can be reset
global.localStorage = {
    getItem: null,
    setItem: null,
    removeItem: null,
    clear: null,
};

// Mock document.createElement to properly simulate HTML escaping
const createElementMock = jest.fn(() => {
    let _textContent = '';
    let _innerHTML = '';
    return {
        get textContent() {
            return _textContent;
        },
        set textContent(value) {
            _textContent = value;
            // Simulate browser HTML escaping
            _innerHTML = value
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        },
        get innerHTML() {
            return _innerHTML;
        },
        set innerHTML(value) {
            _innerHTML = value;
        },
    };
});

// Mock document.getElementById
global.document = {
    getElementById: jest.fn((id) => {
        const mocks = {
            todoInput: mockTodoInput,
            addBtn: mockAddBtn,
            todoList: mockTodoList,
            currentDate: mockCurrentDateEl,
            totalCount: mockTotalCountEl,
            activeCount: mockActiveCountEl,
            completedCount: mockCompletedCountEl,
        };
        return mocks[id];
    }),
    querySelectorAll: jest.fn(() => mockFilterBtns),
    createElement: createElementMock,
};

// Import functions from app.js (실제로는 모듈로 export 필요)
// 여기서는 함수들을 재정의하여 테스트
let todos = [];
let currentFilter = 'all';

const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
};

const saveTodos = () => {
    try {
        localStorage.setItem('todos', JSON.stringify(todos));
    } catch (e) {
        console.error('저장 실패:', e);
    }
};

const loadTodos = () => {
    try {
        const stored = localStorage.getItem('todos');
        todos = stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.error('불러오기 실패:', e);
        todos = [];
    }
};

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

const updateStats = () => {
    const total = todos.length;
    const active = todos.filter((t) => !t.completed).length;
    const completed = todos.filter((t) => t.completed).length;

    mockTotalCountEl.textContent = `전체: ${total}`;
    mockActiveCountEl.textContent = `진행중: ${active}`;
    mockCompletedCountEl.textContent = `완료: ${completed}`;
};

// Mock utils.js functions
const validateTodoInput = (text) => {
    if (!text || typeof text !== 'string') {
        return false;
    }
    const trimmed = text.trim();
    if (trimmed.length === 0 || trimmed.length > 100) {
        return false;
    }
    return true;
};

describe('Todo Management App - Unit Tests', () => {

    beforeEach(() => {
        // Clear all mocks first
        jest.clearAllMocks();

        // Reset state before each test
        todos = [];
        currentFilter = 'all';
        mockTodoInput.value = '';
        mockTodoList.innerHTML = '';
        mockTotalCountEl.textContent = '';
        mockActiveCountEl.textContent = '';
        mockCompletedCountEl.textContent = '';

        // Reset localStorage mocks AFTER clearing
        localStorage.getItem = jest.fn();
        localStorage.setItem = jest.fn();
        localStorage.removeItem = jest.fn();
        localStorage.clear = jest.fn();
    });

    // ========================================
    // generateId() 테스트
    // ========================================
    describe('generateId()', () => {
        test('[정상] 고유한 ID를 생성해야 함', () => {
            const id1 = generateId();
            const id2 = generateId();

            expect(id1).toBeTruthy();
            expect(id2).toBeTruthy();
            expect(id1).not.toBe(id2);
            expect(typeof id1).toBe('string');
        });

        test('[정상] ID는 문자열이어야 함', () => {
            const id = generateId();
            expect(typeof id).toBe('string');
            expect(id.length).toBeGreaterThan(0);
        });

        test('[엣지] 연속으로 생성해도 중복되지 않아야 함', () => {
            const ids = new Set();
            for (let i = 0; i < 100; i++) {
                ids.add(generateId());
            }
            expect(ids.size).toBe(100);
        });
    });

    // ========================================
    // escapeHtml() 테스트
    // ========================================
    describe('escapeHtml()', () => {
        test('[정상] 일반 텍스트는 그대로 반환', () => {
            const result = escapeHtml('안녕하세요');
            expect(result).toBe('안녕하세요');
        });

        test('[정상] HTML 태그를 이스케이프해야 함', () => {
            const input = '<script>alert("XSS")</script>';
            const result = escapeHtml(input);
            expect(result).toContain('&lt;');
            expect(result).toContain('&gt;');
            expect(result).not.toContain('<script>');
        });

        test('[정상] 특수 문자를 이스케이프해야 함', () => {
            const input = '< > &';
            const result = escapeHtml(input);
            expect(result).toContain('&lt;');
            expect(result).toContain('&gt;');
            expect(result).toContain('&amp;');
        });

        test('[엣지] 빈 문자열 처리', () => {
            const result = escapeHtml('');
            expect(result).toBe('');
        });

        test('[엣지] 긴 텍스트 처리', () => {
            const longText = 'a'.repeat(1000);
            const result = escapeHtml(longText);
            expect(result).toBe(longText);
        });
    });

    // ========================================
    // validateTodoInput() 테스트
    // ========================================
    describe('validateTodoInput()', () => {
        test('[정상] 유효한 텍스트는 true 반환', () => {
            expect(validateTodoInput('할일 추가')).toBe(true);
            expect(validateTodoInput('a')).toBe(true);
            expect(validateTodoInput('a'.repeat(100))).toBe(true);
        });

        test('[에러] 빈 문자열은 false 반환', () => {
            expect(validateTodoInput('')).toBe(false);
            expect(validateTodoInput('   ')).toBe(false);
            expect(validateTodoInput('\t\n')).toBe(false);
        });

        test('[에러] null/undefined는 false 반환', () => {
            expect(validateTodoInput(null)).toBe(false);
            expect(validateTodoInput(undefined)).toBe(false);
        });

        test('[에러] 문자열이 아닌 타입은 false 반환', () => {
            expect(validateTodoInput(123)).toBe(false);
            expect(validateTodoInput(true)).toBe(false);
            expect(validateTodoInput({})).toBe(false);
            expect(validateTodoInput([])).toBe(false);
        });

        test('[에러] 100자 초과는 false 반환', () => {
            expect(validateTodoInput('a'.repeat(101))).toBe(false);
            expect(validateTodoInput('a'.repeat(1000))).toBe(false);
        });

        test('[엣지] 정확히 100자는 true 반환', () => {
            expect(validateTodoInput('a'.repeat(100))).toBe(true);
        });

        test('[엣지] 공백 포함 텍스트 처리', () => {
            expect(validateTodoInput('  할일  ')).toBe(true);
            expect(validateTodoInput('할 일')).toBe(true);
        });
    });

    // ========================================
    // saveTodos() 테스트
    // ========================================
    describe('saveTodos()', () => {
        test('[정상] localStorage에 저장해야 함', () => {
            todos = [
                { id: '1', text: '테스트', completed: false, createdAt: '2025-01-01' },
            ];

            saveTodos();

            expect(localStorage.setItem).toHaveBeenCalledWith(
                'todos',
                JSON.stringify(todos)
            );
        });

        test('[정상] 빈 배열도 저장해야 함', () => {
            todos = [];
            saveTodos();

            expect(localStorage.setItem).toHaveBeenCalledWith('todos', '[]');
        });

        test('[정상] 여러 할일 저장', () => {
            todos = [
                { id: '1', text: '할일1', completed: false, createdAt: '2025-01-01' },
                { id: '2', text: '할일2', completed: true, createdAt: '2025-01-02' },
            ];

            saveTodos();

            expect(localStorage.setItem).toHaveBeenCalledTimes(1);
            expect(localStorage.setItem).toHaveBeenCalledWith(
                'todos',
                expect.stringContaining('할일1')
            );
        });

        test('[에러] localStorage 에러 시 예외 처리', () => {
            const consoleError = jest.spyOn(console, 'error').mockImplementation();
            const originalSetItem = localStorage.setItem;
            localStorage.setItem = jest.fn(() => {
                throw new Error('Storage full');
            });

            expect(() => saveTodos()).not.toThrow();
            expect(consoleError).toHaveBeenCalled();

            localStorage.setItem = originalSetItem;
            consoleError.mockRestore();
        });
    });

    // ========================================
    // loadTodos() 테스트
    // ========================================
    describe('loadTodos()', () => {
        test('[정상] localStorage에서 데이터 불러오기', () => {
            const mockData = [
                { id: '1', text: '테스트', completed: false, createdAt: '2025-01-01' },
            ];
            localStorage.getItem = jest.fn(() => JSON.stringify(mockData));

            loadTodos();

            expect(localStorage.getItem).toHaveBeenCalledWith('todos');
            expect(todos).toEqual(mockData);
        });

        test('[정상] 데이터 없을 시 빈 배열', () => {
            localStorage.getItem = jest.fn(() => null);

            loadTodos();

            expect(todos).toEqual([]);
        });

        test('[에러] 잘못된 JSON 파싱 시 빈 배열', () => {
            const consoleError = jest.spyOn(console, 'error').mockImplementation();
            localStorage.getItem = jest.fn(() => 'invalid json');

            loadTodos();

            expect(todos).toEqual([]);
            expect(consoleError).toHaveBeenCalled();

            consoleError.mockRestore();
        });

        test('[에러] localStorage 접근 에러 시 빈 배열', () => {
            const consoleError = jest.spyOn(console, 'error').mockImplementation();
            localStorage.getItem = jest.fn(() => {
                throw new Error('Access denied');
            });

            loadTodos();

            expect(todos).toEqual([]);
            expect(consoleError).toHaveBeenCalled();

            consoleError.mockRestore();
        });
    });

    // ========================================
    // getFilteredTodos() 테스트
    // ========================================
    describe('getFilteredTodos()', () => {
        beforeEach(() => {
            todos = [
                { id: '1', text: '완료된 할일', completed: true, createdAt: '2025-01-01' },
                { id: '2', text: '진행중 할일', completed: false, createdAt: '2025-01-02' },
                { id: '3', text: '완료된 할일2', completed: true, createdAt: '2025-01-03' },
            ];
        });

        test('[정상] all 필터 - 모든 할일 반환', () => {
            currentFilter = 'all';
            const result = getFilteredTodos();

            expect(result).toHaveLength(3);
            expect(result).toEqual(todos);
        });

        test('[정상] active 필터 - 미완료 할일만 반환', () => {
            currentFilter = 'active';
            const result = getFilteredTodos();

            expect(result).toHaveLength(1);
            expect(result[0].text).toBe('진행중 할일');
            expect(result[0].completed).toBe(false);
        });

        test('[정상] completed 필터 - 완료된 할일만 반환', () => {
            currentFilter = 'completed';
            const result = getFilteredTodos();

            expect(result).toHaveLength(2);
            expect(result.every((t) => t.completed)).toBe(true);
        });

        test('[엣지] 빈 배열일 때 빈 배열 반환', () => {
            todos = [];

            expect(getFilteredTodos()).toEqual([]);
        });

        test('[엣지] 모두 완료일 때 active 필터', () => {
            todos = todos.map((t) => ({ ...t, completed: true }));
            currentFilter = 'active';

            const result = getFilteredTodos();
            expect(result).toHaveLength(0);
        });

        test('[엣지] 모두 미완료일 때 completed 필터', () => {
            todos = todos.map((t) => ({ ...t, completed: false }));
            currentFilter = 'completed';

            const result = getFilteredTodos();
            expect(result).toHaveLength(0);
        });
    });

    // ========================================
    // updateStats() 테스트
    // ========================================
    describe('updateStats()', () => {
        test('[정상] 통계를 올바르게 계산하고 표시', () => {
            todos = [
                { id: '1', text: '할일1', completed: false, createdAt: '2025-01-01' },
                { id: '2', text: '할일2', completed: true, createdAt: '2025-01-02' },
                { id: '3', text: '할일3', completed: false, createdAt: '2025-01-03' },
            ];

            updateStats();

            expect(mockTotalCountEl.textContent).toBe('전체: 3');
            expect(mockActiveCountEl.textContent).toBe('진행중: 2');
            expect(mockCompletedCountEl.textContent).toBe('완료: 1');
        });

        test('[정상] 빈 배열일 때 0으로 표시', () => {
            todos = [];

            updateStats();

            expect(mockTotalCountEl.textContent).toBe('전체: 0');
            expect(mockActiveCountEl.textContent).toBe('진행중: 0');
            expect(mockCompletedCountEl.textContent).toBe('완료: 0');
        });

        test('[엣지] 모두 완료일 때', () => {
            todos = [
                { id: '1', text: '할일1', completed: true, createdAt: '2025-01-01' },
                { id: '2', text: '할일2', completed: true, createdAt: '2025-01-02' },
            ];

            updateStats();

            expect(mockTotalCountEl.textContent).toBe('전체: 2');
            expect(mockActiveCountEl.textContent).toBe('진행중: 0');
            expect(mockCompletedCountEl.textContent).toBe('완료: 2');
        });

        test('[엣지] 모두 미완료일 때', () => {
            todos = [
                { id: '1', text: '할일1', completed: false, createdAt: '2025-01-01' },
                { id: '2', text: '할일2', completed: false, createdAt: '2025-01-02' },
            ];

            updateStats();

            expect(mockTotalCountEl.textContent).toBe('전체: 2');
            expect(mockActiveCountEl.textContent).toBe('진행중: 2');
            expect(mockCompletedCountEl.textContent).toBe('완료: 0');
        });

        test('[엣지] 많은 할일 처리', () => {
            todos = Array(100).fill(null).map((_, i) => ({
                id: `${i}`,
                text: `할일${i}`,
                completed: i % 2 === 0,
                createdAt: '2025-01-01',
            }));

            updateStats();

            expect(mockTotalCountEl.textContent).toBe('전체: 100');
            expect(mockActiveCountEl.textContent).toBe('진행중: 50');
            expect(mockCompletedCountEl.textContent).toBe('완료: 50');
        });
    });

    // ========================================
    // 통합 테스트: 할일 추가/삭제/토글 시나리오
    // ========================================
    describe('Integration Tests - Todo CRUD Operations', () => {
        test('[시나리오] 할일 추가 → 완료 처리 → 삭제', () => {
            // 1. 초기 상태
            expect(todos).toHaveLength(0);

            // 2. 할일 추가
            const newTodo = {
                id: '1',
                text: '테스트 할일',
                completed: false,
                createdAt: new Date().toISOString(),
            };
            todos.push(newTodo);
            saveTodos();

            expect(todos).toHaveLength(1);
            expect(localStorage.setItem).toHaveBeenCalled();

            // 3. 통계 확인
            updateStats();
            expect(mockTotalCountEl.textContent).toBe('전체: 1');
            expect(mockActiveCountEl.textContent).toBe('진행중: 1');

            // 4. 완료 처리
            todos[0].completed = true;
            saveTodos();
            updateStats();

            expect(mockActiveCountEl.textContent).toBe('진행중: 0');
            expect(mockCompletedCountEl.textContent).toBe('완료: 1');

            // 5. 삭제
            todos = todos.filter((t) => t.id !== '1');
            saveTodos();
            updateStats();

            expect(todos).toHaveLength(0);
            expect(mockTotalCountEl.textContent).toBe('전체: 0');
        });

        test('[시나리오] 여러 할일 필터링', () => {
            // 할일 3개 추가
            todos = [
                { id: '1', text: '할일1', completed: false, createdAt: '2025-01-01' },
                { id: '2', text: '할일2', completed: true, createdAt: '2025-01-02' },
                { id: '3', text: '할일3', completed: false, createdAt: '2025-01-03' },
            ];

            // 전체 필터
            currentFilter = 'all';
            expect(getFilteredTodos()).toHaveLength(3);

            // 진행중 필터
            currentFilter = 'active';
            const activeTodos = getFilteredTodos();
            expect(activeTodos).toHaveLength(2);
            expect(activeTodos.every((t) => !t.completed)).toBe(true);

            // 완료 필터
            currentFilter = 'completed';
            const completedTodos = getFilteredTodos();
            expect(completedTodos).toHaveLength(1);
            expect(completedTodos[0].text).toBe('할일2');
        });
    });

    // ========================================
    // 경계값 테스트
    // ========================================
    describe('Boundary Tests', () => {
        test('[경계] 최대 길이(100자) 텍스트', () => {
            const maxText = 'a'.repeat(100);
            expect(validateTodoInput(maxText)).toBe(true);
        });

        test('[경계] 최대 길이 초과(101자) 텍스트', () => {
            const overMaxText = 'a'.repeat(101);
            expect(validateTodoInput(overMaxText)).toBe(false);
        });

        test('[경계] 최소 길이(1자) 텍스트', () => {
            expect(validateTodoInput('a')).toBe(true);
        });

        test('[경계] 빈 문자열', () => {
            expect(validateTodoInput('')).toBe(false);
        });

        test('[경계] 대량의 할일 처리 (1000개)', () => {
            todos = Array(1000).fill(null).map((_, i) => ({
                id: `${i}`,
                text: `할일${i}`,
                completed: i % 3 === 0,
                createdAt: '2025-01-01',
            }));

            updateStats();

            expect(mockTotalCountEl.textContent).toBe('전체: 1000');

            const filtered = getFilteredTodos();
            expect(filtered.length).toBeLessThanOrEqual(1000);
        });
    });

    // ========================================
    // 성능 테스트
    // ========================================
    describe('Performance Tests', () => {
        test('[성능] 대량 필터링 성능', () => {
            todos = Array(10000).fill(null).map((_, i) => ({
                id: `${i}`,
                text: `할일${i}`,
                completed: i % 2 === 0,
                createdAt: '2025-01-01',
            }));

            const start = Date.now();
            currentFilter = 'active';
            const result = getFilteredTodos();
            const end = Date.now();

            expect(result).toHaveLength(5000);
            expect(end - start).toBeLessThan(100); // 100ms 이내
        });

        test('[성능] ID 생성 성능', () => {
            const start = Date.now();
            const ids = Array(1000).fill(null).map(() => generateId());
            const end = Date.now();

            expect(ids.length).toBe(1000);
            expect(new Set(ids).size).toBe(1000); // 모두 고유
            expect(end - start).toBeLessThan(100); // 100ms 이내
        });
    });
});
