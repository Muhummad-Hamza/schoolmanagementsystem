import React from 'react';
import { useAuth } from '../../context/AuthContext.tsx';
import { useData } from '../../context/DataContext.tsx';
import { Student, AttendanceStatus, Homework, LeaveStatus } from '../../types.ts';
import Card from '../../components/Card.tsx';
import { CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const StudentDashboard: React.FC = () => {
    const { user } = useAuth();
    const student = user as Student;
    const { attendances, homeworks, leaveRequests } = useData();

    const myAttendance = attendances.filter(a => a.studentId === student.id);
    const presentDays = myAttendance.filter(a => a.status === AttendanceStatus.Present).length;
    const totalDays = myAttendance.length;
    const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : '100';

    const attendanceData = [
        { name: 'Present', value: presentDays },
        { name: 'Absent', value: totalDays - presentDays },
    ];
    const COLORS = ['#10B981', '#EF4444'];


    const myHomeworks = homeworks.filter(h => h.class === student.class);
    const upcomingHomeworks = myHomeworks.filter(h => new Date(h.dueDate) >= new Date()).sort((a,b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

    const myLeaves = leaveRequests.filter(lr => lr.userId === student.id);
    const latestLeave = myLeaves.length > 0 ? myLeaves[0] : null;

    const getLeaveStatusIcon = (status: LeaveStatus) => {
        switch (status) {
            case LeaveStatus.Approved: return <CheckCircle className="text-green-500" />;
            case LeaveStatus.Rejected: return <AlertCircle className="text-red-500" />;
            case LeaveStatus.Pending: return <Clock className="text-yellow-500" />;
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Welcome, {student.fullName}!</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Attendance */}
                <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">Attendance Summary</h2>
                    <div style={{width: '100%', height: 200}}>
                         <ResponsiveContainer>
                            <PieChart>
                                <Pie data={attendanceData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} dataKey="value">
                                    {attendanceData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-3xl font-bold text-gray-800 mt-4">{attendancePercentage}%</p>
                    <p className="text-sm text-gray-500">Present</p>
                </div>

                {/* Homework */}
                 <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                     <h2 className="text-xl font-semibold text-gray-700 mb-4">Upcoming Homework</h2>
                     <div className="space-y-3">
                        {upcomingHomeworks.slice(0, 4).map(hw => (
                            <div key={hw.id} className="p-3 bg-gray-50 rounded-lg">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold text-gray-800">{hw.title} <span className="text-sm font-normal text-gray-500">({hw.subject})</span></p>
                                        <p className="text-xs text-gray-500">Due: {hw.dueDate}</p>
                                    </div>
                                    <button className="text-sm font-medium text-primary-600 hover:underline">View</button>
                                </div>
                            </div>
                        ))}
                        {upcomingHomeworks.length === 0 && <p className="text-gray-500">No upcoming homework. Great job!</p>}
                     </div>
                 </div>

                {/* Leave Status */}
                {latestLeave && (
                     <div className="lg:col-span-3 bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-xl font-semibold text-gray-700 mb-4">Latest Leave Request Status</h2>
                        <div className="flex items-center space-x-4">
                            {getLeaveStatusIcon(latestLeave.status)}
                            <div>
                                <p className="font-semibold text-gray-800 capitalize">Status: {latestLeave.status}</p>
                                <p className="text-sm text-gray-500">Dates: {latestLeave.fromDate} to {latestLeave.toDate}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentDashboard;