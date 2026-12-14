import '@testing-library/jest-dom/vitest';
import { afterAll, afterEach, beforeAll, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { setupServer } from 'msw/node';
import { handlers } from '@/mocks/handlers';
import { resetDb } from '@/mocks/data';

export const server = setupServer(...handlers);

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }));

beforeEach(() => {
  resetDb();

  // Entfernt den CSRF-Token des vorherigen Tests.
  document.cookie = 'XSRF-TOKEN=; Max-Age=0; Path=/';
});

afterEach(() => {
  cleanup();
  server.resetHandlers();
});

afterAll(() => server.close());

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

window.scrollTo = vi.fn();

Element.prototype.scrollIntoView = vi.fn();

// jsdom has no layout observer; Radix uses this browser API for tooltip positioning.
vi.stubGlobal(
    'ResizeObserver',
    class {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    },
);