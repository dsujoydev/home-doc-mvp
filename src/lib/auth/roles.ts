import { z } from 'zod';

export type Role = 'general' | 'admin' | 'superadmin' | 'doctor' | 'caregiver';

export const roleSchema = z.enum(['general', 'admin', 'superadmin', 'doctor', 'caregiver']);

type Permission = 'read' | 'write' | 'delete' | 'manage';

type RoleConfig = {
  permissions: Permission[];
  level: number;
  description: string;
};

export const roleConfigs: Record<Role, RoleConfig> = {
  general: {
    permissions: ['read'],
    level: 1,
    description: 'Basic user with read-only access',
  },
  doctor: {
    permissions: ['read', 'write'],
    level: 2,
    description: 'Medical professional with patient management capabilities',
  },
  caregiver: {
    permissions: ['read', 'write'],
    level: 2,
    description: 'Caregiver with patient care access',
  },
  admin: {
    permissions: ['read', 'write', 'delete'],
    level: 3,
    description: 'Administrator with enhanced system access',
  },
  superadmin: {
    permissions: ['read', 'write', 'delete', 'manage'],
    level: 4,
    description: 'Super administrator with full system access',
  },
};

export const hasPermission = (role: Role, permission: Permission): boolean => {
  return roleConfigs[role].permissions.includes(permission);
};

export const isAuthorized = (userRole: Role, requiredRole: Role): boolean => {
  return roleConfigs[userRole].level >= roleConfigs[requiredRole].level;
};

export const getPermissions = (role: Role): Permission[] => {
  return roleConfigs[role].permissions;
};

export const getRoleLevel = (role: Role): number => {
  return roleConfigs[role].level;
};