// Jest setup file for additional configuration

// Mock console methods to reduce test output noise
global.console = {
  ...console,
  // Uncomment to suppress console methods during tests
  // error: jest.fn(),
  // warn: jest.fn(),
  // log: jest.fn(),
};

// Setup localStorage mock (already done in test file, but can be centralized here)
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};

global.localStorage = localStorageMock;

// Setup window.alert and window.confirm mocks
global.alert = jest.fn();
global.confirm = jest.fn();

// Reset all mocks before each test
beforeEach(() => {
  jest.clearAllMocks();
  localStorage.getItem.mockClear();
  localStorage.setItem.mockClear();
  localStorage.removeItem.mockClear();
  localStorage.clear.mockClear();
});
