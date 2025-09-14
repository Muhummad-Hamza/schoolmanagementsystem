import React from 'react';
import { Users, UserCheck, Mailbox, UserPlus } from 'lucide-react';
import Card from '../../components/Card.tsx';
import { useData } from '../../context/DataContext.tsx';
import { LeaveRequest, LeaveStatus, Role } from '../../types.ts';

interface AdminDashboardProps {
    setView: (view: 'dashboard' | 'students' | 'teachers' | 'leaves') => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ setView }) => {
    const { students, teachers, leaveRequests } = useData();
    const pendingLeaves = leaveRequests.filter(lr => lr.status === LeaveStatus.Pending);

    const LeaveRequestRow = ({ request }: { request: LeaveRequest }) => (
        <tr className="border-b hover:bg-gray-50">
            <td className="p-3">{request.user.fullName}</td>
            <td className="p-3 capitalize">{request.role}</td>
            <td className="p-3">{request.fromDate} to {request.toDate}</td>
            <td className="p-3 truncate max-w-xs">{request.reason}</td>
            <td className="p-3">
                <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                    {request.status}
                </span>
            </td>
        </tr>
    );

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card title="Total Students" value={students.length} icon={<Users size={24} />} />
                <Card title="Total Teachers" value={teachers.length} icon={<UserCheck size={24} />} color="bg-green-500" />
                <Card title="Pending Leaves" value={pendingLeaves.length} icon={<Mailbox size={24} />} color="bg-yellow-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                     <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-gray-700">Quick Actions</h2>
                    </div>
                    <div className="space-y-3">
                        <button onClick={() => setView('students')} className="w-full text-left flex items-center p-3 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors">
                            <UserPlus className="text-primary-600 mr-3" size={22} />
                            <span className="font-medium text-primary-800">Add New Student</span>
                        </button>
                         <button onClick={() => setView('teachers')} className="w-full text-left flex items-center p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                            <UserCheck className="text-green-600 mr-3" size={22} />
                            <span className="font-medium text-green-800">Manage Teachers</span>
                        </button>
                        <button onClick={() => setView('leaves')} className="w-full text-left flex items-center p-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors">
                            <Mailbox className="text-yellow-600 mr-3" size={22} />
                            <span className="font-medium text-yellow-800">Review Leave Requests</span>
                        </button>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-gray-700">Recent Pending Leaves</h2>
                        <button onClick={() => setView('leaves')} className="text-sm font-medium text-primary-600 hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-gray-600">
                             <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                <tr>
                                    <th className="p-3">Applicant</th>
                                    <th className="p-3">Role</th>
                                    <th className="p-3">Dates</th>
                                    <th className="p-3">Reason</th>
                                    <th className="p-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingLeaves.slice(0, 3).map(req => <LeaveRequestRow key={req.id} request={req} />)}
                                {pendingLeaves.length === 0 && (
                                    <tr><td colSpan={5} className="text-center p-4 text-gray-500">No pending requests.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;