import React, { useState, useMemo } from 'react';
import Modal from '../../components/Modal.tsx';
import * as dataService from '../../services/dataService.ts';
import { Student } from '../../types.ts';
import { useData } from '../../context/DataContext.tsx';
import { Plus, Trash2, Edit } from 'lucide-react';

const ManageStudents: React.FC = () => {
    const { students, refreshData } = useData();
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
    const [studentToDelete, setStudentToDelete] = useState<Student | null>(null);
    const [newStudent, setNewStudent] = useState({ fullName: '', username: '', class: 1, rollNo: 1 });
    const [searchTerm, setSearchTerm] = useState('');
    const [filterClass, setFilterClass] = useState<number | 'all'>('all');

    const handleAddStudent = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple validation
        if (!newStudent.fullName || !newStudent.username || !newStudent.class || !newStudent.rollNo) {
            alert('Please fill all fields');
            return;
        }
        dataService.addStudent(newStudent);
        refreshData();
        setAddModalOpen(false);
        setNewStudent({ fullName: '', username: '', class: 1, rollNo: 1 });
    };

    const openDeleteModal = (student: Student) => {
        setStudentToDelete(student);
        setDeleteModalOpen(true);
    };
    
    const handleDeleteStudent = () => {
        if (studentToDelete) {
            dataService.deleteStudent(studentToDelete.id);
            refreshData();
            setDeleteModalOpen(false);
            setStudentToDelete(null);
        }
    };
    
    const filteredStudents = useMemo(() => {
        return students.filter(student => {
            const matchesSearch = student.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || student.username.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesClass = filterClass === 'all' || student.class === filterClass;
            return matchesSearch && matchesClass;
        });
    }, [students, searchTerm, filterClass]);

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
                <h1 className="text-2xl font-bold text-gray-800">Manage Students</h1>
                <button
                    onClick={() => setAddModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700"
                >
                    <Plus size={18} /> Add Student
                </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-4">
                 <input
                    type="text"
                    placeholder="Search by name or username..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full sm:w-1/2 px-3 py-2 border border-gray-300 rounded-md"
                />
                <select 
                    value={filterClass} 
                    onChange={e => setFilterClass(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                    className="w-full sm:w-auto px-3 py-2 border border-gray-300 rounded-md"
                >
                    <option value="all">All Classes</option>
                    {[...Array(10)].map((_, i) => <option key={i+1} value={i+1}>Class {i+1}</option>)}
                </select>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-600">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th className="p-3">Full Name</th>
                            <th className="p-3">Username</th>
                            <th className="p-3">Class</th>
                            <th className="p-3">Roll No</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.map(student => (
                            <tr key={student.id} className="border-b hover:bg-gray-50">
                                <td className="p-3 font-medium text-gray-900">{student.fullName}</td>
                                <td className="p-3">{student.username}</td>
                                <td className="p-3">{student.class}</td>
                                <td className="p-3">{student.rollNo}</td>
                                <td className="p-3 flex gap-2">
                                    <button className="text-blue-600 hover:text-blue-800"><Edit size={16} /></button>
                                    <button onClick={() => openDeleteModal(student)} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {filteredStudents.length === 0 && <p className="text-center p-4 text-gray-500">No students found.</p>}
            </div>

            {/* Add Student Modal */}
            <Modal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} title="Add New Student">
                <form onSubmit={handleAddStudent} className="space-y-4">
                    {/* Form fields */}
                    <input type="text" placeholder="Full Name" value={newStudent.fullName} onChange={e => setNewStudent({...newStudent, fullName: e.target.value})} className="w-full p-2 border rounded"/>
                    <input type="text" placeholder="Username" value={newStudent.username} onChange={e => setNewStudent({...newStudent, username: e.target.value})} className="w-full p-2 border rounded"/>
                    <input type="number" placeholder="Class" value={newStudent.class} onChange={e => setNewStudent({...newStudent, class: Number(e.target.value)})} className="w-full p-2 border rounded" min="1" max="10"/>
                    <input type="number" placeholder="Roll No" value={newStudent.rollNo} onChange={e => setNewStudent({...newStudent, rollNo: Number(e.target.value)})} className="w-full p-2 border rounded" min="1"/>
                    <div className="flex justify-end gap-2">
                         <button type="button" onClick={() => setAddModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded">Add</button>
                    </div>
                </form>
            </Modal>
            
            {/* Delete Confirmation Modal */}
            <Modal isOpen={isDeleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Confirm Deletion">
                <p>Are you sure you want to delete {studentToDelete?.fullName}? This action cannot be undone.</p>
                <div className="flex justify-end gap-2 mt-4">
                    <button onClick={() => setDeleteModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
                    <button onClick={handleDeleteStudent} className="px-4 py-2 bg-red-600 text-white rounded">Delete</button>
                </div>
            </Modal>
        </div>
    );
};

export default ManageStudents;