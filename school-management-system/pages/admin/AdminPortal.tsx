import React, { useState } from 'react';
import Layout from '../../components/Layout.tsx';
import { NavItem } from '../../components/Sidebar.tsx';
import AdminDashboard from './AdminDashboard.tsx';
import ManageStudents from './ManageStudents.tsx';
import ManageTeachers from './ManageTeachers.tsx';
import ViewLeaves from './ViewLeaves.tsx';
import { LayoutDashboard, Users, UserCheck, Mailbox } from 'lucide-react';

type AdminView = 'dashboard' | 'students' | 'teachers' | 'leaves';

const AdminPortal: React.FC = () => {
    const [view, setView] = useState<AdminView>('dashboard');

    const navItems: NavItem[] = [
        {
            label: 'Dashboard',
            icon: <LayoutDashboard size={20} />,
            action: () => setView('dashboard'),
            isActive: view === 'dashboard',
        },
        {
            label: 'Manage Students',
            icon: <Users size={20} />,
            action: () => setView('students'),
            isActive: view === 'students',
        },
        {
            label: 'Manage Teachers',
            icon: <UserCheck size={20} />,
            action: () => setView('teachers'),
            isActive: view === 'teachers',
        },
        {
            label: 'Leave Requests',
            icon: <Mailbox size={20} />,
            action: () => setView('leaves'),
            isActive: view === 'leaves',
        },
    ];

    const renderView = () => {
        switch (view) {
            case 'dashboard':
                return <AdminDashboard setView={setView} />;
            case 'students':
                return <ManageStudents />;
            case 'teachers':
                return <ManageTeachers />;
            case 'leaves':
                return <ViewLeaves />;
            default:
                return <AdminDashboard setView={setView} />;
        }
    };

    return (
        <Layout navItems={navItems}>
            {renderView()}
        </Layout>
    );
};

export default AdminPortal;