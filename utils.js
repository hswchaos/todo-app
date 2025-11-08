/**
 * 날짜를 한국어 형식으로 포맷합니다.
 * @param {Date} date - 포맷할 날짜 객체
 * @returns {string} '2025년 01월 08일 (토)' 형식의 문자열
 */
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const weekdays = ['일', '월', '화', '수', '목', '금', '토'];
    const weekday = weekdays[date.getDay()];

    return `${year}년 ${month}월 ${day}일 (${weekday})`;
}

/**
 * 시간을 HH:MM 형식으로 포맷합니다.
 * @param {Date} date - 포맷할 날짜 객체
 * @returns {string} '14:30' 형식의 시간 문자열
 */
function formatTime(date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${hours}:${minutes}`;
}

/**
 * 날짜와 시간을 함께 포맷합니다.
 * @param {Date} date - 포맷할 날짜 객체
 * @returns {string} 날짜와 시간이 결합된 문자열
 */
function formatDateTime(date) {
    return `${formatDate(date)} ${formatTime(date)}`;
}

/**
 * 상대 시간을 표시합니다 (예: 2분 전, 1시간 전).
 * @param {Date} date - 비교할 날짜 객체
 * @returns {string} 상대 시간 문자열
 */
function formatRelativeTime(date) {
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return '방금 전';
    if (diffMins < 60) return `${diffMins}분 전`;
    if (diffHours < 24) return `${diffHours}시간 전`;
    if (diffDays < 7) return `${diffDays}일 전`;

    return formatDate(date);
}

/**
 * Todo 입력값의 유효성을 검증합니다.
 * @param {string} text - 검증할 텍스트
 * @returns {boolean} 유효하면 true, 아니면 false
 */
function validateTodoInput(text) {
    if (!text || typeof text !== 'string') {
        return false;
    }

    const trimmed = text.trim();

    // 빈 문자열 체크
    if (trimmed.length === 0) {
        return false;
    }

    // 길이 체크 (1-100자)
    if (trimmed.length > 100) {
        return false;
    }

    return true;
}

/**
 * 이메일 주소의 유효성을 검증합니다.
 * @param {string} email - 검증할 이메일 주소
 * @returns {boolean} 유효한 이메일이면 true, 아니면 false
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * 날짜 객체의 유효성을 검증합니다.
 * @param {Date} date - 검증할 날짜 객체
 * @returns {boolean} 유효한 날짜면 true, 아니면 false
 */
function isValidDate(date) {
    return date instanceof Date && !isNaN(date);
}

/**
 * 문자열을 날짜 객체로 안전하게 변환합니다.
 * @param {string} dateString - 변환할 날짜 문자열
 * @returns {Date|null} 변환된 날짜 객체 또는 null
 */
function parseDate(dateString) {
    try {
        const date = new Date(dateString);
        return isValidDate(date) ? date : null;
    } catch (e) {
        return null;
    }
}

/**
 * 값을 숫자로 안전하게 파싱합니다.
 * @param {*} value - 변환할 값
 * @param {number} [defaultValue=0] - 변환 실패 시 반환할 기본값
 * @returns {number} 파싱된 숫자 또는 기본값
 */
function parseNumber(value, defaultValue = 0) {
    const num = Number(value);
    return isNaN(num) ? defaultValue : num;
}

/**
 * 문자열을 지정된 길이로 자르고 말줄임표를 추가합니다.
 * @param {string} text - 자를 텍스트
 * @param {number} [maxLength=50] - 최대 길이
 * @returns {string} 잘린 텍스트
 */
function truncateText(text, maxLength = 50) {
    if (!text || text.length <= maxLength) {
        return text;
    }
    return text.substring(0, maxLength) + '...';
}

/**
 * 배열에서 중복된 값을 제거합니다.
 * @param {Array} array - 중복을 제거할 배열
 * @returns {Array} 중복이 제거된 새 배열
 */
function removeDuplicates(array) {
    return [...new Set(array)];
}

/**
 * 값이 배열인지 확인합니다.
 * @param {*} value - 확인할 값
 * @returns {boolean} 배열이면 true, 아니면 false
 */
function isArray(value) {
    return Array.isArray(value);
}

/**
 * 객체가 비어있는지 확인합니다.
 * @param {Object} obj - 확인할 객체
 * @returns {boolean} 빈 객체면 true, 아니면 false
 */
function isEmptyObject(obj) {
    return obj && Object.keys(obj).length === 0 && obj.constructor === Object;
}

/**
 * 디바운스 함수를 생성합니다. 연속된 호출을 지연시켜 마지막 호출만 실행합니다.
 * @param {Function} func - 디바운스할 함수
 * @param {number} [wait=300] - 대기 시간 (밀리초)
 * @returns {Function} 디바운스된 함수
 */
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * LocalStorage를 안전하게 사용하기 위한 래퍼 함수를 반환합니다.
 * @returns {Object} setItem, getItem, removeItem 메서드를 가진 객체
 */
function safeLocalStorage() {
    const isAvailable = typeof Storage !== 'undefined';

    return {
        setItem: (key, value) => {
            if (!isAvailable) return false;
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (e) {
                console.error('LocalStorage 저장 실패:', e);
                return false;
            }
        },
        getItem: (key, defaultValue = null) => {
            if (!isAvailable) return defaultValue;
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch (e) {
                console.error('LocalStorage 불러오기 실패:', e);
                return defaultValue;
            }
        },
        removeItem: (key) => {
            if (!isAvailable) return false;
            try {
                localStorage.removeItem(key);
                return true;
            } catch (e) {
                console.error('LocalStorage 삭제 실패:', e);
                return false;
            }
        }
    };
}
