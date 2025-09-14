// Fix: Created data service file from scratch to resolve module not found errors and provide mock data implementation.
import {
    Admin,
    Student,
    Teacher,
    AppUser,
    Role,
    Subject,
    LeaveRequest,
    LeaveStatus,
    Homework,
    Attendance
} from '../types.ts';

// Mock data will be stored in localStorage to persist across refreshes
const STUDENTS_KEY = 'students';
const TEACHERS_KEY = 'teachers';
const ADMIN_KEY = 'admin';
const LEAVE_REQUESTS_KEY = 'leave_requests';
const HOMEWORK_KEY = 'homework';
const ATTENDANCE_KEY = 'attendance';

// Helper to get data from localStorage
const getData = <T>(key: string): T[] => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
};

// Helper to set data to localStorage
const setData = <T>(key: string, data: T[]): void => {
    localStorage.setItem(key, JSON.stringify(data));
};

// --- Initial Data Generation ---
export const initializeData = (): void => {
    if (!localStorage.getItem(ADMIN_KEY)) {
        const admin: Admin = {
            id: 'admin1',
            fullName: 'Hamza',
            username: 'Hamza',
            role: Role.Admin,
        };
        localStorage.setItem(ADMIN_KEY, JSON.stringify(admin));
    }

    if (getData(TEACHERS_KEY).length === 0) {
        const teachers: Teacher[] = [
            { id: 't1', fullName: 'Mr. Smith', username: 'smith', role: Role.Teacher, subject: Subject.Science, classes: [6, 7, 8] },
            { id: 't2', fullName: 'Ms. Jones', username: 'jones', role: Role.Teacher, subject: Subject.Maths, classes: [9, 10] },
            { id: 't3', fullName: 'Mr. Khan', username: 'khan', role: Role.Teacher, subject: Subject.English, classes: [6, 7] },
        ];
        setData(TEACHERS_KEY, teachers);
    }
    
    if (getData(STUDENTS_KEY).length === 0) {
        const students: Student[] = [
            { id: 's1', fullName: 'Alice', username: 'alice', role: Role.Student, class: 6, rollNo: 1 },
            { id: 's2', fullName: 'Bob', username: 'bob', role: Role.Student, class: 6, rollNo: 2 },
            { id: 's3', fullName: 'Charlie', username: 'charlie', role: Role.Student, class: 7, rollNo: 1 },
        ];
        setData(STUDENTS_KEY, students);
    }

    if (!localStorage.getItem(LEAVE_REQUESTS_KEY)) {
         setData(LEAVE_REQUESTS_KEY, []);
    }
    if (!localStorage.getItem(HOMEWORK_KEY)) {
         setData(HOMEWORK_KEY, []);
    }
    if (!localStorage.getItem(ATTENDANCE_KEY)) {
         setData(ATTENDANCE_KEY, []);
    }
};

// --- Data Access Functions ---
export const getAllStudents = (): Student[] => getData<Student>(STUDENTS_KEY);
export const getAllTeachers = (): Teacher[] => getData<Teacher>(TEACHERS_KEY);
export const getAdmin = (): Admin | null => {
    const adminJson = localStorage.getItem(ADMIN_KEY);
    return adminJson ? JSON.parse(adminJson) : null;
};
export const getLeaveRequests = (): LeaveRequest[] => {
    const requests = getData<Omit<LeaveRequest, 'user'>>(LEAVE_REQUESTS_KEY);
    const students = getAllStudents();
    const teachers = getAllTeachers();
    const admin = getAdmin();
    const users: AppUser[] = [...students, ...teachers];
    if (admin) {
        users.push(admin);
    }

    return requests.map(req => ({
        ...req,
        user: users.find(u => u.id === req.userId) as AppUser
    })).filter(req => req.user); // Filter out requests where user might not be found
};
export const getHomeworks = (): Homework[] => getData<Homework>(HOMEWORK_KEY);
export const getAttendances = (): Attendance[] => getData<Attendance>(ATTENDANCE_KEY);

// --- Data Mutation Functions ---

// In a real app, passwords would be hashed and checked securely.
export const verifyPassword = (user: AppUser, password: string): boolean => {
    if (user.role === Role.Admin) {
        return password === 'hamza123';
    }
    if (user.role === Role.Teacher || user.role === Role.Student) {
        return password === 'schoolxyz';
    }
    return false;
};

export const addStudent = (studentData: Omit<Student, 'id' | 'role'>): void => {
    const students = getAllStudents();
    const newStudent: Student = {
        id: `s${Date.now()}`,
        role: Role.Student,
        ...studentData,
    };
    students.push(newStudent);
    setData(STUDENTS_KEY, students);
};

export const deleteStudent = (studentId: string): void => {
    let students = getAllStudents();
    students = students.filter(s => s.id !== studentId);
    setData(STUDENTS_KEY, students);
};

export const addTeacher = (teacherData: Omit<Teacher, 'id' | 'role'>): void => {
    const teachers = getAllTeachers();
    const newTeacher: Teacher = {
        id: `t${Date.now()}`,
        role: Role.Teacher,
        ...teacherData,
    };
    teachers.push(newTeacher);
    setData(TEACHERS_KEY, teachers);
};

export const deleteTeacher = (teacherId: string): void => {
    let teachers = getAllTeachers();
    teachers = teachers.filter(t => t.id !== teacherId);
    setData(TEACHERS_KEY, teachers);
};

export const addLeaveRequest = (requestData: Omit<LeaveRequest, 'id' | 'status' | 'createdAt' | 'user'>): void => {
    const requests = getData<Omit<LeaveRequest, 'user'>>(LEAVE_REQUESTS_KEY);
    const newRequest: Omit<LeaveRequest, 'user'> = {
        id: `lr${Date.now()}`,
        status: LeaveStatus.Pending,
        createdAt: new Date().toISOString(),
        ...requestData,
    };
    requests.unshift(newRequest);
    setData(LEAVE_REQUESTS_KEY, requests);
};

export const updateLeaveRequestStatus = (requestId: string, status: LeaveStatus, adminComment: string): void => {
    const requests = getData<Omit<LeaveRequest, 'user'>>(LEAVE_REQUESTS_KEY);
    const requestIndex = requests.findIndex(r => r.id === requestId);
    if (requestIndex > -1) {
        requests[requestIndex].status = status;
        requests[requestIndex].adminComment = adminComment;
        setData(LEAVE_REQUESTS_KEY, requests);
    }
};

export const addHomework = (homeworkData: Omit<Homework, 'id' | 'createdAt'>): void => {
    const homeworks = getHomeworks();
    const newHomework: Homework = {
        id: `hw${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...homeworkData,
    };
    homeworks.push(newHomework);
    setData(HOMEWORK_KEY, homeworks);
};

export const markAttendance = (attendanceData: Omit<Attendance, 'id'>[]): void => {
    let allAttendance = getAttendances();
    
    attendanceData.forEach(newRecord => {
        // Remove existing record for the same student on the same date to avoid duplicates
        allAttendance = allAttendance.filter(
            a => !(a.studentId === newRecord.studentId && a.date === newRecord.date)
        );
        // Add the new record
        const record: Attendance = {
            id: `att${Date.now()}${Math.random()}`,
            ...newRecord
        };
        allAttendance.push(record);
    });
    
    setData(ATTENDANCE_KEY, allAttendance);
};