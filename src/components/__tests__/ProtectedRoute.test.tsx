import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useAuthStore } from '@/store/authStore';
import { render, screen } from '@/test/utils';
import { User } from '@/types';

import ProtectedRoute from '../ProtectedRoute';

// Create a mock implementation of AuthState
const createMockAuthState = (user: User | null) => ({
  user,
  accessToken: user ? 'mock-access-token' : null,
  refreshToken: user ? 'mock-refresh-token' : null,
  login: vi.fn().mockResolvedValue(true),
  signup: vi.fn().mockResolvedValue(true),
  logout: vi.fn(),
  setTokens: vi.fn(),
});

// Mock the auth store
vi.mock('@/store/authStore', () => ({
  useAuthStore: vi.fn((selector) => selector(createMockAuthState(null))),
}));

// Mock the react-router-dom Navigate component
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    Navigate: vi.fn(() => <div data-testid="navigate-mock" />),
  };
});

describe('ProtectedRoute', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render children when user is authenticated', () => {
    // Mock authenticated user
    const mockUser: User = {
      id: 1,
      email: 'test@example.com',
      firstName: 'Test',
      lastName: 'User',
    };

    vi.mocked(useAuthStore).mockImplementation((selector) =>
      selector(createMockAuthState(mockUser))
    );

    render(
      <ProtectedRoute>
        <div data-testid="protected-content">Protected Content</div>
      </ProtectedRoute>
    );

    expect(screen.getByTestId('protected-content')).toBeInTheDocument();
    expect(screen.queryByTestId('navigate-mock')).not.toBeInTheDocument();
  });

  it('should redirect to login when user is not authenticated', () => {
    // Mock unauthenticated user
    vi.mocked(useAuthStore).mockImplementation((selector) =>
      selector(createMockAuthState(null))
    );

    render(
      <ProtectedRoute>
        <div data-testid="protected-content">Protected Content</div>
      </ProtectedRoute>
    );

    expect(screen.queryByTestId('protected-content')).not.toBeInTheDocument();
    expect(screen.getByTestId('navigate-mock')).toBeInTheDocument();
  });
});
