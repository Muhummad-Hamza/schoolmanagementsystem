import React from 'react';
import { useAuth } from '../../context/AuthContext.tsx';
import { Teacher } from '../../types.ts';
import { UserCheck, BookOpen } from 'lucide-react';
import { useData } from '../../context/DataContext.tsx';

interface TeacherDashboardProps {
    setView: (view: 'attendance' | 'homework') => void;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ setView }) => {
    const { user } = useAuth();
    const { homeworks } = useData();
    const teacher = user as Teacher;

    const homeworkSetByTeacher = homeworks.filter(h => h.createdBy === teacher.id);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Welcome, {teacher.fullName}!</h1>
            <p className="text-lg text-gray-600">You are assigned to teach <span className="font-semibold text-primary-600">{teacher.subject}</span> to classes: {teacher.classes.join(', ')}.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div 
                    onClick={() => setView('attendance')} 
                    className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer border-l-4 border-blue-500"
                >
                    <UserCheck className="w-10 h-10 text-blue-500 mb-2" />
                    <h2 className="text-xl font-semibold text-gray-800">Mark Attendance</h2>
                    <p className="text-gray-500 mt-1">Mark daily attendance for your classes.</p>
                </div>
                <div 
                    onClick={() => setView('homework')}
                    className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer border-l-4 border-green-500"
                >
                    <BookOpen className="w-10 h-10 text-green-500 mb-2" />
                    <h2 className="text-xl font-semibold text-gray-800">Set Homework</h2>
                    <p className="text-gray-500 mt-1">Create and assign homework to your classes.</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                 <h2 className="text-xl font-semibold text-gray-700 mb-4">Recently Set Homework</h2>
                <div className="overflow-x-auto">
                     <table className="w-full text-sm text-left text-gray-600">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th className="p-3">Title</th>
                                <th className="p-3">Class</th>
                                <th className="p-3">Due Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {homeworkSetByTeacher.slice(0, 5).map(hw => (
                                <tr key={hw.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3 font-medium text-gray-900">{hw.title}</td>
                                    <td className="p-3">{hw.class}</td>
                                    <td className="p-3">{hw.dueDate}</td>
                                </tr>
                            ))}
                            {homeworkSetByTeacher.length === 0 && (
                                <tr><td colSpan={3} className="text-center p-4 text-gray-500">No homework set yet.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;