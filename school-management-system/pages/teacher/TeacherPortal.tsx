import React, { useState } from 'react';
import Layout from '../../components/Layout.tsx';
import { NavItem } from '../../components/Sidebar.tsx';
import TeacherDashboard from './TeacherDashboard.tsx';
import MarkAttendance from './MarkAttendance.tsx';
import ManageHomework from './ManageHomework.tsx';
import ApplyLeave from '../shared/ApplyLeave.tsx';
import { LayoutDashboard, UserCheck, BookOpen, Mail } from 'lucide-react';

type TeacherView = 'dashboard' | 'attendance' | 'homework' | 'leave';

const TeacherPortal: React.FC = () => {
    const [view, setView] = useState<TeacherView>('dashboard');

    const navItems: NavItem[] = [
        {
            label: 'Dashboard',
            icon: <LayoutDashboard size={20} />,
            action: () => setView('dashboard'),
            isActive: view === 'dashboard',
        },
        {
            label: 'Mark Attendance',
            icon: <UserCheck size={20} />,
            action: () => setView('attendance'),
            isActive: view === 'attendance',
        },
        {
            label: 'Set Homework',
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
                return <TeacherDashboard setView={setView} />;
            case 'attendance':
                return <MarkAttendance />;
            case 'homework':
                return <ManageHomework />;
            case 'leave':
                return <ApplyLeave />;
            default:
                return <TeacherDashboard setView={setView} />;
        }
    };

    return (
        <Layout navItems={navItems}>
            {renderView()}
        </Layout>
    );
};

export default TeacherPortal;