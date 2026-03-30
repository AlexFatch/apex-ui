import { supabase } from "@/lib/supabase";

export const ROLES = {
  ADMIN: "admin",
  MANAGER: "manager",
  USER: "user",
};

export const PERMISSIONS = {
  // User permissions
  VIEW_DASHBOARD: "view_dashboard",
  UPLOAD_DATA: "upload_data",
  EXPORT_DATA: "export_data",
  
  // Manager permissions
  VIEW_TEAM_DATA: "view_team_data",
  MANAGE_USERS: "manage_users",
  SCHEDULE_REPORTS: "schedule_reports",
  
  // Admin permissions
  MANAGE_ROLES: "manage_roles",
  SYSTEM_SETTINGS: "system_settings",
  VIEW_AUDIT_LOGS: "view_audit_logs",
};

const rolePermissions = {
  [ROLES.USER]: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.UPLOAD_DATA,
    PERMISSIONS.EXPORT_DATA,
  ],
  [ROLES.MANAGER]: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.UPLOAD_DATA,
    PERMISSIONS.EXPORT_DATA,
    PERMISSIONS.VIEW_TEAM_DATA,
    PERMISSIONS.MANAGE_USERS,
    PERMISSIONS.SCHEDULE_REPORTS,
  ],
  [ROLES.ADMIN]: Object.values(PERMISSIONS),
};

export const getUserRole = async (userId) => {
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .single();

  if (error) return ROLES.USER; // Default role
  return data?.role || ROLES.USER;
};

export const hasPermission = (role, permission) => {
  return rolePermissions[role]?.includes(permission) || false;
};

export const setUserRole = async (userId, role) => {
  if (!Object.values(ROLES).includes(role)) {
    throw new Error(`Invalid role: ${role}`);
  }

  const { data, error } = await supabase
    .from("user_roles")
    .upsert({ user_id: userId, role })
    .select();

  if (error) throw error;
  return data;
};

export const canPerform = async (userId, permission) => {
  const role = await getUserRole(userId);
  return hasPermission(role, permission);
};
