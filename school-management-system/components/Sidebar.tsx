
import React, { ReactNode } from 'react';
import { X } from 'lucide-react';

export interface NavItem {
    label: string;
    icon: ReactNode;
    action: () => void;
    isActive: boolean;
}

interface SidebarProps {
    navItems: NavItem[];
    open: boolean;
    setOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ navItems, open, setOpen }) => {
    return (
        <>
            <div className={`fixed inset-0 z-20 bg-black bg-opacity-50 transition-opacity lg:hidden ${open ? 'block' : 'hidden'}`} onClick={() => setOpen(false)}></div>
            <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-gray-900 text-white transform ${open ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:static lg:translate-x-0`}>
                <div className="flex items-center justify-between p-4 border-b border-gray-800">
                    <h1 className="text-xl font-bold">School Portal</h1>
                    <button onClick={() => setOpen(false)} className="lg:hidden">
                        <X size={24} />
                    </button>
                </div>
                <nav className="mt-5">
                    {navItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                item.action();
                                setOpen(false);
                            }}
                            className={`w-full flex items-center px-4 py-3 text-left transition-colors duration-200 ${
                                item.isActive
                                    ? 'bg-primary-600 text-white'
                                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                            }`}
                        >
                            {item.icon}
                            <span className="mx-4 font-medium">{item.label}</span>
                        </button>
                    ))}
                </nav>
            </div>
        </>
    );
};

export default Sidebar;
