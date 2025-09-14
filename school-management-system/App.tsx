import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext.tsx';
import LoginPage from './pages/LoginPage.tsx';
import AdminPortal from './pages/admin/AdminPortal.tsx';
import TeacherPortal from './pages/teacher/TeacherPortal.tsx';
import StudentPortal from './pages/student/StudentPortal.tsx';
import { Role } from './types.ts';
import { DataProvider } from './context/DataContext.tsx';

const AppContent: React.FC = () => {
    const { user } = useAuth();

    if (!user) {
        return <LoginPage />;
    }

    switch (user.role) {
        case Role.Admin:
            return <AdminPortal />;
        case Role.Teacher:
            return <TeacherPortal />;
        case Role.Student:
            return <StudentPortal />;
        default:
            return <LoginPage />;
    }
};

const App: React.FC = () => {
    return (
        <DataProvider>
            <AuthProvider>
                <div className="bg-gray-100 min-h-screen">
                    <AppContent />
                </div>
            </AuthProvider>
        </DataProvider>
    );
};

export default App;