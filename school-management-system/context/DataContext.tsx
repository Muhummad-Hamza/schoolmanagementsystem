import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import * as dataService from '../services/dataService.ts';
import { Student, Teacher, LeaveRequest, Homework, Attendance } from '../types.ts';

interface DataContextType {
    isDataReady: boolean;
    students: Student[];
    teachers: Teacher[];
    leaveRequests: LeaveRequest[];
    homeworks: Homework[];
    attendances: Attendance[];
    refreshData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isDataReady, setIsDataReady] = useState(false);
    const [students, setStudents] = useState<Student[]>([]);
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
    const [homeworks, setHomeworks] = useState<Homework[]>([]);
    const [attendances, setAttendances] = useState<Attendance[]>([]);

    const loadData = useCallback(() => {
        setStudents(dataService.getAllStudents());
        setTeachers(dataService.getAllTeachers());
        setLeaveRequests(dataService.getLeaveRequests());
        setHomeworks(dataService.getHomeworks());
        setAttendances(dataService.getAttendances());
    }, []);

    useEffect(() => {
        dataService.initializeData();
        loadData();
        setIsDataReady(true);
    }, [loadData]);
    
    const refreshData = useCallback(() => {
        loadData();
    }, [loadData]);

    return (
        <DataContext.Provider value={{ isDataReady, students, teachers, leaveRequests, homeworks, attendances, refreshData }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};