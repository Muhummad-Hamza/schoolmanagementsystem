import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.tsx';
import { useData } from '../../context/DataContext.tsx';
import { Student } from '../../types.ts';

const ViewHomework: React.FC = () => {
    const { user } = useAuth();
    const student = user as Student;
    const { homeworks, teachers } = useData();
    const [selectedHw, setSelectedHw] = useState<any>(null);

    const myHomeworks = homeworks
        .filter(h => h.class === student.class)
        .sort((a,b) => new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime());

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">View Homework</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                    {myHomeworks.map(hw => (
                        <div 
                            key={hw.id}
                            onClick={() => setSelectedHw(hw)}
                            className={`p-4 rounded-lg cursor-pointer transition-all ${selectedHw?.id === hw.id ? 'bg-primary-100 border-primary-500 border-l-4' : 'bg-gray-50 hover:bg-gray-100'}`}
                        >
                            <p className="font-semibold text-gray-800">{hw.title}</p>
                            <p className="text-sm text-gray-500">Due: {hw.dueDate} | Subject: {hw.subject}</p>
                        </div>
                    ))}
                    {myHomeworks.length === 0 && <p className="text-center p-4 text-gray-500">No homework found.</p>}
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                    {selectedHw ? (
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold">{selectedHw.title}</h2>
                            <p className="text-sm text-gray-500">
                                Assigned by: {teachers.find(t => t.id === selectedHw.createdBy)?.fullName || 'Unknown'} | Due: {selectedHw.dueDate}
                            </p>
                            <p className="text-gray-700 whitespace-pre-wrap">{selectedHw.description}</p>
                            {selectedHw.attachment && (
                                <a href="#" className="text-primary-600 hover:underline">Download Attachment</a>
                            )}
                        </div>
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-500">
                            Select a homework to see details.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ViewHomework;