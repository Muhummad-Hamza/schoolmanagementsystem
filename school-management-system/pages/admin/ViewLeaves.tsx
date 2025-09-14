import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext.tsx';
import { LeaveRequest, LeaveStatus, Role } from '../../types.ts';
import * as dataService from '../../services/dataService.ts';
import Modal from '../../components/Modal.tsx';

const ViewLeaves: React.FC = () => {
    const { leaveRequests, refreshData } = useData();
    const [statusFilter, setStatusFilter] = useState<LeaveStatus | 'all'>('all');
    const [roleFilter, setRoleFilter] = useState<Role | 'all'>('all');
    const [selectedRequest, setSelectedRequest] = useState<LeaveRequest | null>(null);
    const [adminComment, setAdminComment] = useState('');

    const filteredRequests = useMemo(() => {
        return leaveRequests.filter(req => {
            const statusMatch = statusFilter === 'all' || req.status === statusFilter;
            const roleMatch = roleFilter === 'all' || req.role === roleFilter;
            return statusMatch && roleMatch;
        });
    }, [leaveRequests, statusFilter, roleFilter]);

    const handleUpdateStatus = (status: LeaveStatus.Approved | LeaveStatus.Rejected) => {
        if (selectedRequest) {
            dataService.updateLeaveRequestStatus(selectedRequest.id, status, adminComment);
            refreshData();
            setSelectedRequest(null);
            setAdminComment('');
        }
    };
    
    const statusColor = (status: LeaveStatus) => {
        switch(status){
            case LeaveStatus.Pending: return 'bg-yellow-100 text-yellow-800';
            case LeaveStatus.Approved: return 'bg-green-100 text-green-800';
            case LeaveStatus.Rejected: return 'bg-red-100 text-red-800';
        }
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Leave Requests</h1>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as any)} className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md">
                    <option value="all">All Statuses</option>
                    {Object.values(LeaveStatus).map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                </select>
                 <select value={roleFilter} onChange={e => setRoleFilter(e.target.value as any)} className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md">
                    <option value="all">All Roles</option>
                    <option value={Role.Student}>Student</option>
                    <option value={Role.Teacher}>Teacher</option>
                </select>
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
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredRequests.map(req => (
                            <tr key={req.id} className="border-b hover:bg-gray-50">
                                <td className="p-3 font-medium text-gray-900">{req.user.fullName}</td>
                                <td className="p-3 capitalize">{req.role}</td>
                                <td className="p-3">{req.fromDate} to {req.toDate}</td>
                                <td className="p-3 truncate max-w-xs">{req.reason}</td>
                                <td className="p-3">
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColor(req.status)} capitalize`}>{req.status}</span>
                                </td>
                                <td className="p-3">
                                    {req.status === LeaveStatus.Pending && (
                                        <button onClick={() => setSelectedRequest(req)} className="font-medium text-primary-600 hover:underline">
                                            Review
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredRequests.length === 0 && <p className="text-center p-4 text-gray-500">No leave requests found.</p>}
            </div>

            <Modal isOpen={!!selectedRequest} onClose={() => setSelectedRequest(null)} title="Review Leave Request">
                {selectedRequest && (
                    <div className="space-y-4">
                        <p><strong>Applicant:</strong> {selectedRequest.user.fullName} ({selectedRequest.role})</p>
                        <p><strong>Dates:</strong> {selectedRequest.fromDate} to {selectedRequest.toDate}</p>
                        <p><strong>Reason:</strong> {selectedRequest.reason}</p>
                        <textarea 
                            value={adminComment} 
                            onChange={e => setAdminComment(e.target.value)}
                            placeholder="Add an optional comment..."
                            className="w-full p-2 border rounded mt-2"
                        />
                        <div className="flex justify-end gap-2 mt-4">
                            <button onClick={() => handleUpdateStatus(LeaveStatus.Rejected)} className="px-4 py-2 bg-red-600 text-white rounded">Reject</button>
                            <button onClick={() => handleUpdateStatus(LeaveStatus.Approved)} className="px-4 py-2 bg-green-600 text-white rounded">Approve</button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default ViewLeaves;