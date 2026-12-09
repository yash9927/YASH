// Mock Supabase client for development
// This allows the UI to work without a real Supabase connection

// Mock user and session for development
const mockUser = {
  id: 'mock-user-123',
  email: 'demo@example.com',
};

const mockSession = {
  access_token: 'mock-token',
  refresh_token: 'mock-refresh-token',
  expires_at: Date.now() + 3600000,
  expires_in: 3600,
  token_type: 'bearer',
  user: mockUser,
};

// Mock auth functions
const mockAuth = {
  getSession: async () => ({
    data: { session: mockSession },
    error: null,
  }),
  onAuthStateChange: (callback: any) => {
    // Immediately call with mock session
    setTimeout(() => callback('SIGNED_IN', mockSession), 0);
    return {
      data: {
        subscription: {
          unsubscribe: () => {},
        },
      },
    };
  },
  signUp: async ({ email }: { email: string; password?: string }) => ({
    data: { user: { ...mockUser, email }, session: mockSession },
    error: null,
  }),
  signInWithPassword: async ({ email }: { email: string; password?: string }) => ({
    data: { user: { ...mockUser, email }, session: mockSession },
    error: null,
  }),
  signOut: async () => ({
    error: null,
  }),
};

export const supabase = {
  auth: mockAuth,
};

// Export types for TypeScript
export interface User {
  id: string;
  email?: string;
  [key: string]: any;
}

export interface Session {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  expires_in: number;
  token_type: string;
  user: User;
}