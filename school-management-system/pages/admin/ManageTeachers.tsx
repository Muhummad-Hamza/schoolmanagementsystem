// Fix: Created ManageTeachers component from scratch to resolve module not found errors.
import React, { useState, useMemo } from 'react';
import Modal from '../../components/Modal.tsx';
import * as dataService from '../../services/dataService.ts';
import { Teacher, Subject } from '../../types.ts';
import { useData } from '../../context/DataContext.tsx';
import { Plus, Trash2, Edit } from 'lucide-react';
import { ALL_SUBJECTS } from '../../constants.ts';

const ManageTeachers: React.FC = () => {
    const { teachers, refreshData } = useData();
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [teacherToDelete, setTeacherToDelete] = useState<Teacher | null>(null);
    const [newTeacher, setNewTeacher] = useState({ fullName: '', username: '', subject: Subject.Science, classes: '' });
    const [searchTerm, setSearchTerm] = useState('');

    const handleAddTeacher = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTeacher.fullName || !newTeacher.username || !newTeacher.subject || !newTeacher.classes) {
            alert('Please fill all fields');
            return;
        }
        const classesArray = newTeacher.classes.split(',').map(c => Number(c.trim())).filter(c => !isNaN(c) && c > 0);
        if (classesArray.length === 0) {
            alert('Please enter valid, comma-separated class numbers.');
            return;
        }
        if (classesArray.some(c => c < 1 || c > 12)) {
            alert('Classes must be between 1 and 12.');
            return;
        }

        dataService.addTeacher({
            fullName: newTeacher.fullName,
            username: newTeacher.username,
            subject: newTeacher.subject,
            classes: classesArray
        });
        refreshData();
        setAddModalOpen(false);
        setNewTeacher({ fullName: '', username: '', subject: Subject.Science, classes: '' });
    };

    const openDeleteModal = (teacher: Teacher) => {
        setTeacherToDelete(teacher);
        setDeleteModalOpen(true);
    };
    
    const handleDeleteTeacher = () => {
        if (teacherToDelete) {
            dataService.deleteTeacher(teacherToDelete.id);
            refreshData();
            setDeleteModalOpen(false);
            setTeacherToDelete(null);
        }
    };
    
    const filteredTeachers = useMemo(() => {
        return teachers.filter(teacher =>
            teacher.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            teacher.username.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [teachers, searchTerm]);

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                <h1 className="text-2xl font-bold text-gray-800">Manage Teachers</h1>
                <button
                    onClick={() => setAddModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700"
                >
                    <Plus size={18} /> Add Teacher
                </button>
            </div>

            <div className="mb-4">
                 <input
                    type="text"
                    placeholder="Search by name or username..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full sm:w-1/2 px-3 py-2 border border-gray-300 rounded-md"
                />
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-600">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th className="p-3">Full Name</th>
                            <th className="p-3">Username</th>
                            <th className="p-3">Subject</th>
                            <th className="p-3">Classes</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTeachers.map(teacher => (
                            <tr key={teacher.id} className="border-b hover:bg-gray-50">
                                <td className="p-3 font-medium text-gray-900">{teacher.fullName}</td>
                                <td className="p-3">{teacher.username}</td>
                                <td className="p-3">{teacher.subject}</td>
                                <td className="p-3">{teacher.classes.join(', ')}</td>
                                <td className="p-3 flex gap-2">
                                    <button className="text-blue-600 hover:text-blue-800" title="Edit teacher"><Edit size={16} /></button>
                                    <button onClick={() => openDeleteModal(teacher)} className="text-red-600 hover:text-red-800" title="Delete teacher"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {filteredTeachers.length === 0 && <p className="text-center p-4 text-gray-500">No teachers found.</p>}
            </div>

            <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="Add New Teacher">
                <form onSubmit={handleAddTeacher} className="space-y-4">
                    <input type="text" placeholder="Full Name" value={newTeacher.fullName} onChange={e => setNewTeacher({...newTeacher, fullName: e.target.value})} className="w-full p-2 border rounded" required />
                    <input type="text" placeholder="Username" value={newTeacher.username} onChange={e => setNewTeacher({...newTeacher, username: e.target.value})} className="w-full p-2 border rounded" required />
                    <select value={newTeacher.subject} onChange={e => setNewTeacher({...newTeacher, subject: e.target.value as Subject})} className="w-full p-2 border rounded" required>
                        {ALL_SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <input type="text" placeholder="Classes (e.g., 6, 7, 8)" value={newTeacher.classes} onChange={e => setNewTeacher({...newTeacher, classes: e.target.value})} className="w-full p-2 border rounded" required />
                    <div className="flex justify-end gap-2">
                         <button type="button" onClick={() => setAddModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded">Add</button>
                    </div>
                </form>
            </Modal>
            
            <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Confirm Deletion">
                <p>Are you sure you want to delete {teacherToDelete?.fullName}? This action cannot be undone.</p>
                <div className="flex justify-end gap-2 mt-4">
                    <button onClick={() => setDeleteModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
                    <button onClick={handleDeleteTeacher} className="px-4 py-2 bg-red-600 text-white rounded">Delete</button>
                </div>
            </Modal>
        </div>
    );
};

export default ManageTeachers;
