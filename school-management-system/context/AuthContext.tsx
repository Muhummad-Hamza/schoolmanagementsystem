import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import * as authService from '../services/authService.ts';
import { AppUser, Role } from '../types.ts';
import { useData } from './DataContext.tsx';

interface AuthContextType {
    user: AppUser | null;
    login: (role: Role, username: string, password: string) => Promise<AppUser | null>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<AppUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { isDataReady } = useData();

    useEffect(() => {
        if (isDataReady) {
            const checkLoggedIn = async () => {
                const loggedInUser = authService.getCurrentUser();
                if (loggedInUser) {
                    setUser(loggedInUser);
                }
                setIsLoading(false);
            };
            checkLoggedIn();
        }
    }, [isDataReady]);

    const login = async (role: Role, username: string, password: string) => {
        const loggedInUser = await authService.login(role, username, password);
        setUser(loggedInUser);
        return loggedInUser;
    };

    const logout = () => {
        authService.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {isLoading ? <div className="flex justify-center items-center h-screen">Loading...</div> : children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};