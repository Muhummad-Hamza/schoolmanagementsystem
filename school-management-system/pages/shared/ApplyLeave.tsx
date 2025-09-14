import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.tsx';
import { useData } from '../../context/DataContext.tsx';
import { LeaveRequest } from '../../types.ts';
import * as dataService from '../../services/dataService.ts';

const ApplyLeave: React.FC = () => {
    const { user } = useAuth();
    const { leaveRequests, refreshData } = useData();
    const [leaveData, setLeaveData] = useState({ fromDate: '', toDate: '', reason: '' });
    const [message, setMessage] = useState('');

    if (!user) return null;

    const myLeaveRequests = leaveRequests.filter(lr => lr.userId === user.id);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const request: Omit<LeaveRequest, 'id' | 'status' | 'createdAt' | 'user'> = {
            userId: user.id,
            role: user.role,
            ...leaveData,
        };
        dataService.addLeaveRequest(request);
        refreshData();
        setMessage('Leave request submitted successfully!');
        setLeaveData({ fromDate: '', toDate: '', reason: '' });
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Apply for Leave</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="date" value={leaveData.fromDate} onChange={e => setLeaveData({...leaveData, fromDate: e.target.value})} className="w-full p-2 border rounded" required />
                    <input type="date" value={leaveData.toDate} onChange={e => setLeaveData({...leaveData, toDate: e.target.value})} className="w-full p-2 border rounded" required />
                    <textarea placeholder="Reason for leave..." value={leaveData.reason} onChange={e => setLeaveData({...leaveData, reason: e.target.value})} className="w-full p-2 border rounded h-28" required />
                    <button type="submit" className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700">Submit</button>
                    {message && <p className="text-green-600 text-center">{message}</p>}
                </form>
            </div>
             <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">Past Leave Requests</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-600">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th className="p-3">Dates</th>
                                <th className="p-3">Reason</th>
                                <th className="p-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myLeaveRequests.map(req => (
                                <tr key={req.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3">{req.fromDate} to {req.toDate}</td>
                                    <td className="p-3 truncate max-w-xs">{req.reason}</td>
                                    <td className="p-3 capitalize">{req.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {myLeaveRequests.length === 0 && <p className="text-center p-4 text-gray-500">No past requests found.</p>}
                </div>
            </div>
        </div>
    );
};

export default ApplyLeave;