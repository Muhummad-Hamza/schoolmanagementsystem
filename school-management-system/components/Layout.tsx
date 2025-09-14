import React, { ReactNode, useState } from 'react';
import Navbar from './Navbar.tsx';
import Sidebar, { NavItem } from './Sidebar.tsx';
import { Menu, X } from 'lucide-react';

interface LayoutProps {
    navItems: NavItem[];
    children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ navItems, children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar navItems={navItems} open={sidebarOpen} setOpen={setSidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="flex justify-between items-center p-4 bg-white border-b lg:justify-end">
                     <button onClick={() => setSidebarOpen(true)} className="text-gray-500 focus:outline-none lg:hidden">
                        <Menu size={24} />
                    </button>
                    <Navbar />
                </header>
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 sm:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;