import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.tsx';
import { useData } from '../../context/DataContext.tsx';
import { Student, AttendanceStatus } from '../../types.ts';

const ViewAttendance: React.FC = () => {
    const { user } = useAuth();
    const student = user as Student;
    const { attendances } = useData();
    const [date, setDate] = useState(new Date());

    const myAttendance = attendances.filter(a => a.studentId === student.id);

    const month = date.getMonth();
    const year = date.getFullYear();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    const monthAttendance: Record<string, AttendanceStatus> = {};
    myAttendance.forEach(a => {
        const d = new Date(a.date);
        if (d.getMonth() === month && d.getFullYear() === year) {
            monthAttendance[d.getDate()] = a.status;
        }
    });

    const renderCalendar = () => {
        const calendarDays: (number|null)[] = Array(firstDayOfMonth).fill(null);
        for (let day = 1; day <= daysInMonth; day++) {
            calendarDays.push(day);
        }

        return (
            <div className="grid grid-cols-7 gap-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center font-semibold text-gray-600 text-sm">{day}</div>
                ))}
                {calendarDays.map((day, index) => {
                    if (!day) return <div key={`empty-${index}`}></div>;
                    const status = monthAttendance[day];
                    let bgColor = 'bg-gray-100';
                    if (status === AttendanceStatus.Present) bgColor = 'bg-green-400 text-white';
                    if (status === AttendanceStatus.Absent) bgColor = 'bg-red-400 text-white';
                    if (status === AttendanceStatus.Leave) bgColor = 'bg-yellow-400 text-white';
                    
                    return (
                        <div key={day} className={`h-12 flex items-center justify-center rounded-lg ${bgColor}`}>
                            {day}
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">View Attendance</h1>

            <div className="flex justify-between items-center mb-4">
                <button onClick={() => setDate(new Date(year, month - 1))} className="px-3 py-1 bg-gray-200 rounded">&lt;</button>
                <h2 className="text-xl font-semibold">{date.toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
                <button onClick={() => setDate(new Date(year, month + 1))} className="px-3 py-1 bg-gray-200 rounded">&gt;</button>
            </div>
            
            {renderCalendar()}

            <div className="flex justify-center gap-4 mt-6">
                <div className="flex items-center gap-2 text-sm"><div className="w-4 h-4 rounded bg-green-400"></div> Present</div>
                <div className="flex items-center gap-2 text-sm"><div className="w-4 h-4 rounded bg-red-400"></div> Absent</div>
                <div className="flex items-center gap-2 text-sm"><div className="w-4 h-4 rounded bg-yellow-400"></div> Leave</div>
            </div>
        </div>
    );
};

export default ViewAttendance;