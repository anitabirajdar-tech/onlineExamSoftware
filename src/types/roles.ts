export enum UserRole {
    Admin = "admin",
    Staff = "staff",
    Coordinator = "coordinator",
    Student = "student",
    Teacher = "teacher"
}

export interface RolePermissions {
    canLogin: boolean;
    canManageUsers?: boolean;
    canManageStudents?: boolean;
    canManageExams?: boolean;
    canManageResults?: boolean;
    canAccessFAQ?: boolean;
    canAccessProfile?: boolean;
    canRegister?: boolean;
    canAccessDashboard?: boolean;
    canAccessPracticePapers?: boolean;
    canAccessSyllabusFAQ?: boolean;
}
