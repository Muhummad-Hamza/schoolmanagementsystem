import React from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { LogOut, User as UserIcon } from 'lucide-react';

const Navbar: React.FC = () => {
    const { user, logout } = useAuth();

    return (
        <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
                <div className="p-2 bg-primary-100 rounded-full text-primary-600">
                    <UserIcon size={20} />
                </div>
                <div>
                    <p className="font-semibold text-gray-800 text-sm">{user?.fullName}</p>
                    <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                </div>
            </div>
            <button
                onClick={logout}
                className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-red-600 bg-red-100 rounded-md hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
                <LogOut size={16} />
                <span>Logout</span>
            </button>
        </div>
    );
};

export default Navbar;