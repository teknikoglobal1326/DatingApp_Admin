import { useSeedStore } from '@/shared/stores/seedData.store';

export function usePermission() {
  const { adminMembers, adminRoles, activeMemberId } = useSeedStore();
  const activeMember =
    adminMembers.find((m) => m.id === activeMemberId) ?? adminMembers[0];
  const activeRole = adminRoles.find((r) => r.id === activeMember?.roleId);

  const hasPermission = (permission: string): boolean => {
    if (!activeRole) return false;
    if (activeRole.permissions.includes('*')) return true;
    return activeRole.permissions.includes(permission);
  };

  return { hasPermission, activeMember, activeRole };
}
