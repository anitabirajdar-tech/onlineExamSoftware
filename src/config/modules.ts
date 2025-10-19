import { UserRole, RolePermissions } from "../types/roles";

export const roleModules: Record<UserRole, RolePermissions> = {
    [UserRole.Admin]: {
        canLogin: true,
        canManageUsers: true,
        canManageStudents: true,
        canManageExams: true,
        canManageResults: true,
        canAccessDashboard: true,
        canAccessFAQ: true
    },
    [UserRole.Staff]: {
        canLogin: true,
        canManageStudents: true,
        canManageExams: true,
        canManageResults: true,
        canAccessDashboard: true,
        canAccessFAQ: true
    },
    [UserRole.Coordinator]: {
        canLogin: true,
        canManageStudents: true,
        canManageExams: true,
        canManageResults: true,
        canAccessDashboard: true,
        canAccessFAQ: true
    },
    [UserRole.Student]: {
        canLogin: true,
        canAccessProfile: true,
        canRegister: true,
        canAccessDashboard: true,
        canManageResults: true,
        canManageExams: true,
        canAccessPracticePapers: true,
        canAccessSyllabusFAQ: true
    },
    [UserRole.Teacher]: {
        canLogin: true,
        canAccessProfile: true,
        canManageExams: true,
        canManageResults: true,
        canAccessDashboard: true
    }
};
