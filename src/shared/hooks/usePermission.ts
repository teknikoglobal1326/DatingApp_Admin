import { useAuthStore } from '@/shared/stores/auth.store';

export function usePermission() {
  const user = useAuthStore((s) => s.user);

  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    if (user.role === 'super_admin') return true;
    return user.permissions.includes(permission);
  };

  return { hasPermission };
}
