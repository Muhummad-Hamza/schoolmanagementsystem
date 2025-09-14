import React, { useState } from 'react';
import Layout from '../../components/Layout.tsx';
import { NavItem } from '../../components/Sidebar.tsx';
import StudentDashboard from './StudentDashboard.tsx';
import ViewAttendance from './ViewAttendance.tsx';
import ViewHomework from './ViewHomework.tsx';
import ApplyLeave from '../shared/ApplyLeave.tsx';
import { LayoutDashboard, CalendarCheck, BookOpen, Mail } from 'lucide-react';

type StudentView = 'dashboard' | 'attendance' | 'homework' | 'leave';

const StudentPortal: React.FC = () => {
    const [view, setView] = useState<StudentView>('dashboard');

    const navItems: NavItem[] = [
        {
            label: 'Dashboard',
            icon: <LayoutDashboard size={20} />,
            action: () => setView('dashboard'),
            isActive: view === 'dashboard',
        },
        {
            label: 'View Attendance',
            icon: <CalendarCheck size={20} />,
            action: () => setView('attendance'),
            isActive: view === 'attendance',
        },
        {
            label: 'View Homework',
            icon: <BookOpen size={20} />,
            action: () => setView('homework'),
            isActive: view === 'homework',
        },
        {
            label: 'Apply for Leave',
            icon: <Mail size={20} />,
            action: () => setView('leave'),
            isActive: view === 'leave',
        },
    ];

    const renderView = () => {
        switch (view) {
            case 'dashboard':
                return <StudentDashboard />;
            case 'attendance':
                return <ViewAttendance />;
            case 'homework':
                return <ViewHomework />;
            case 'leave':
                return <ApplyLeave />;
            default:
                return <StudentDashboard />;
        }
    };

    return (
        <Layout navItems={navItems}>
            {renderView()}
        </Layout>
    );
};

export default StudentPortal;