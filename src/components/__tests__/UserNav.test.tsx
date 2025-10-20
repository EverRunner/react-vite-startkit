import * as reactRouterDom from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { UserNav } from '@/components/UserNav';
import { useAuthStore } from '@/store/authStore';
import { fireEvent, render, screen } from '@/test/utils';
import { User } from '@/types';

// Mock the Radix UI dropdown menu
vi.mock('@/components/ui/dropdown-menu', () => {
  return {
    DropdownMenu: ({ children }: { children: React.ReactNode }) => (
      <div>{children}</div>
    ),
    DropdownMenuTrigger: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="dropdown-trigger">{children}</div>
    ),
    DropdownMenuContent: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="dropdown-content">{children}</div>
    ),
    DropdownMenuLabel: ({ children }: { children: React.ReactNode }) => (
      <div>{children}</div>
    ),
    DropdownMenuSeparator: () => <hr />,
    DropdownMenuGroup: ({ children }: { children: React.ReactNode }) => (
      <div>{children}</div>
    ),
    DropdownMenuItem: ({
      children,
      onClick,
    }: {
      children: React.ReactNode;
      onClick?: () => void;
    }) => (
      <button data-testid="dropdown-item" onClick={onClick}>
        {children}
      </button>
    ),
  };
});

// Mock the auth store
vi.mock('@/store/authStore', () => ({
  useAuthStore: vi.fn(),
}));

// Mock the react-router-dom useNavigate hook
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('UserNav', () => {
  const mockUser: User = {
    id: 1,
    email: 'test@example.com',
    firstName: 'John',
    lastName: 'Doe',
  };

  const mockLogout = vi.fn();
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    // Mock the auth store with proper type casting
    vi.mocked(useAuthStore).mockReturnValue({
      user: mockUser,
      logout: mockLogout,
      accessToken: 'mock-token',
      refreshToken: 'mock-refresh-token',
      login: vi.fn(),
      signup: vi.fn(),
      setTokens: vi.fn(),
    });

    // Mock the useNavigate hook
    vi.spyOn(reactRouterDom, 'useNavigate').mockReturnValue(mockNavigate);
  });

  it('should render the user avatar with initials', () => {
    render(<UserNav />);

    // Check if the avatar is rendered with the correct initials
    const avatarFallback = screen.getByText('J');
    expect(avatarFallback).toBeInTheDocument();
  });

  it('should display user email in the dropdown', () => {
    render(<UserNav />);

    // With our mocked components, the dropdown content is always visible
    const emailText = screen.getByText(/test@example.com/i);
    expect(emailText).toBeInTheDocument();
  });

  it('should call logout and navigate when logout button is clicked', () => {
    render(<UserNav />);

    // Find all dropdown items
    const dropdownItems = screen.getAllByTestId('dropdown-item');

    // Find the logout button (it contains the text "Log out")
    const logoutButton = dropdownItems.find((item) =>
      item.textContent?.includes('Log out')
    );
    expect(logoutButton).toBeDefined();

    // Click the logout button
    if (logoutButton) {
      fireEvent.click(logoutButton);
    }

    // Check if logout was called
    expect(mockLogout).toHaveBeenCalledTimes(1);

    // Check if navigate was called with the correct path
    expect(mockNavigate).toHaveBeenCalledWith('/login');
  });

  it('should render settings option in the dropdown', () => {
    render(<UserNav />);

    // Find all dropdown items
    const dropdownItems = screen.getAllByTestId('dropdown-item');

    // Find the settings option (it contains the text "Settings")
    const settingsOption = dropdownItems.find((item) =>
      item.textContent?.includes('Settings')
    );
    expect(settingsOption).toBeDefined();
    expect(settingsOption).toBeInTheDocument();
  });
});
