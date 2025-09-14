// Fix: Created types file from scratch based on usage across the application to resolve module not found errors.

export enum Role {
    Admin = 'admin',
    Teacher = 'teacher',
    Student = 'student',
}

export enum Subject {
    Science = 'Science',
    Maths = 'Maths',
    English = 'English',
    Urdu = 'Urdu',
    Islamiat = 'Islamiat',
    Computer = 'Computer',
    PT = 'Physical Training'
}

interface BaseUser {
    id: string;
    fullName: string;
    username: string;
    role: Role;
}

export interface Admin extends BaseUser {
    role: Role.Admin;
}

export interface Teacher extends BaseUser {
    role: Role.Teacher;
    subject: Subject;
    classes: number[];
}

export interface Student extends BaseUser {
    role: Role.Student;
    class: number;
    rollNo: number;
}

export type AppUser = Admin | Teacher | Student;

export enum LeaveStatus {
    Pending = 'pending',
    Approved = 'approved',
    Rejected = 'rejected',
}

export interface LeaveRequest {
    id: string;
    userId: string;
    user: AppUser;
    role: Role;
    fromDate: string;
    toDate: string;
    reason: string;
    status: LeaveStatus;
    createdAt: string;
    adminComment?: string;
}

export enum AttendanceStatus {
    Present = 'present',
    Absent = 'absent',
    Leave = 'leave',
}

export interface Attendance {
    id: string;
    studentId: string;
    date: string;
    status: AttendanceStatus;
    markedBy: string;
    class: number;
}

export interface Homework {
    id: string;
    title: string;
    description: string;
    class: number;
    subject: Subject;
    dueDate: string;
    createdBy: string; // Teacher ID
    createdAt: string;
    attachment?: string;
}
