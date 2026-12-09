import { useAuth as useAuthProvider } from '../../app/providers/AuthProvider';

export function useAuth() {
  return useAuthProvider();
}