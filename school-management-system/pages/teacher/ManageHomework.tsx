import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.tsx';
import { useData } from '../../context/DataContext.tsx';
import { Teacher, Homework } from '../../types.ts';
import * as dataService from '../../services/dataService.ts';
import Modal from '../../components/Modal.tsx';
import { Plus } from 'lucide-react';

const ManageHomework: React.FC = () => {
    const { user } = useAuth();
    const teacher = user as Teacher;
    const { homeworks, refreshData } = useData();
    const [isModalOpen, setModalOpen] = useState(false);
    const [newHomework, setNewHomework] = useState({
        title: '',
        description: '',
        class: teacher.classes[0],
        dueDate: '',
    });

    const homeworkByTeacher = homeworks.filter(h => h.createdBy === teacher.id).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const homeworkData: Omit<Homework, 'id' | 'createdAt'> = {
            ...newHomework,
            subject: teacher.subject,
            createdBy: teacher.id,
        };
        dataService.addHomework(homeworkData);
        refreshData();
        setModalOpen(false);
        setNewHomework({ title: '', description: '', class: teacher.classes[0], dueDate: '' });
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
                 <h1 className="text-2xl font-bold text-gray-800">Set Homework</h1>
                <button onClick={() => setModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700">
                    <Plus size={18} /> Create Homework
                </button>
            </div>
            
            <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left text-gray-600">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th className="p-3">Title</th>
                            <th className="p-3">Class</th>
                            <th className="p-3">Due Date</th>
                            <th className="p-3">Created At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {homeworkByTeacher.map(hw => (
                            <tr key={hw.id} className="border-b hover:bg-gray-50">
                                <td className="p-3 font-medium text-gray-900">{hw.title}</td>
                                <td className="p-3">{hw.class}</td>
                                <td className="p-3">{hw.dueDate}</td>
                                <td className="p-3">{new Date(hw.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {homeworkByTeacher.length === 0 && <p className="text-center p-4 text-gray-500">No homework created yet.</p>}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Create New Homework">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" placeholder="Title" value={newHomework.title} onChange={e => setNewHomework({...newHomework, title: e.target.value})} className="w-full p-2 border rounded"/>
                    <textarea placeholder="Description" value={newHomework.description} onChange={e => setNewHomework({...newHomework, description: e.target.value})} className="w-full p-2 border rounded h-24"/>
                    <select value={newHomework.class} onChange={e => setNewHomework({...newHomework, class: Number(e.target.value)})} className="w-full p-2 border rounded">
                        {teacher.classes.map(c => <option key={c} value={c}>Class {c}</option>)}
                    </select>
                    <input type="date" value={newHomework.dueDate} onChange={e => setNewHomework({...newHomework, dueDate: e.target.value})} className="w-full p-2 border rounded"/>
                    {/* File upload can be added here */}
                     <div className="flex justify-end gap-2">
                         <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded">Create</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default ManageHomework;