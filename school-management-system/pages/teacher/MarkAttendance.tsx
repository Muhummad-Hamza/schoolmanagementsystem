import React, { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.tsx';
import { useData } from '../../context/DataContext.tsx';
import { Teacher, Student, AttendanceStatus } from '../../types.ts';
import * as dataService from '../../services/dataService.ts';

type AttendanceRecord = Record<string, AttendanceStatus>;

const MarkAttendance: React.FC = () => {
    const { user } = useAuth();
    const teacher = user as Teacher;
    const { students, attendances, refreshData } = useData();
    const [selectedClass, setSelectedClass] = useState<number>(teacher.classes[0]);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [attendance, setAttendance] = useState<AttendanceRecord>({});
    const [message, setMessage] = useState('');

    const studentsInClass = useMemo(() => {
        return students.filter(s => s.class === selectedClass);
    }, [students, selectedClass]);

    useEffect(() => {
        const todaysAttendance = attendances.filter(a => a.date === selectedDate && a.class === selectedClass);
        const initialAttendance: AttendanceRecord = {};
        studentsInClass.forEach(student => {
            const record = todaysAttendance.find(a => a.studentId === student.id);
            initialAttendance[student.id] = record ? record.status : AttendanceStatus.Present;
        });
        setAttendance(initialAttendance);
    }, [selectedClass, selectedDate, studentsInClass, attendances]);

    const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
        setAttendance(prev => ({ ...prev, [studentId]: status }));
    };

    const handleMarkAll = (status: AttendanceStatus) => {
        const newAttendance: AttendanceRecord = {};
        studentsInClass.forEach(student => {
            newAttendance[student.id] = status;
        });
        setAttendance(newAttendance);
    };

    const handleSubmit = () => {
        const attendanceData = Object.entries(attendance).map(([studentId, status]) => ({
            studentId,
            date: selectedDate,
            status,
            markedBy: teacher.id,
            class: selectedClass
        }));
        dataService.markAttendance(attendanceData);
        refreshData();
        setMessage('Attendance submitted successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Mark Attendance</h1>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <select value={selectedClass} onChange={e => setSelectedClass(Number(e.target.value))} className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md">
                    {teacher.classes.map(c => <option key={c} value={c}>Class {c}</option>)}
                </select>
                <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md"/>
            </div>
            
            <div className="flex gap-2 mb-4">
                 <button onClick={() => handleMarkAll(AttendanceStatus.Present)} className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded">Mark All Present</button>
                 <button onClick={() => handleMarkAll(AttendanceStatus.Absent)} className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded">Mark All Absent</button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-600">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th className="p-3">Roll No</th>
                            <th className="p-3">Student Name</th>
                            <th className="p-3">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {studentsInClass.sort((a,b) => a.rollNo - b.rollNo).map(student => (
                            <tr key={student.id} className="border-b hover:bg-gray-50">
                                <td className="p-3">{student.rollNo}</td>
                                <td className="p-3 font-medium text-gray-900">{student.fullName}</td>
                                <td className="p-3">
                                    <div className="flex gap-2">
                                        <button onClick={() => handleStatusChange(student.id, AttendanceStatus.Present)} className={`px-3 py-1 rounded ${attendance[student.id] === AttendanceStatus.Present ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>P</button>
                                        <button onClick={() => handleStatusChange(student.id, AttendanceStatus.Absent)} className={`px-3 py-1 rounded ${attendance[student.id] === AttendanceStatus.Absent ? 'bg-red-500 text-white' : 'bg-gray-200'}`}>A</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <div className="mt-6 flex justify-end items-center gap-4">
                {message && <p className="text-green-600">{message}</p>}
                <button onClick={handleSubmit} className="px-6 py-2 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700">Submit Attendance</button>
            </div>
        </div>
    );
};

export default MarkAttendance;