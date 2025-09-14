import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.tsx';
import { Role } from '../types.ts';
import { Shield, User, GraduationCap } from 'lucide-react';

const LoginPage: React.FC = () => {
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedRole) {
            setError('Please select a role.');
            return;
        }
        setError('');
        setIsLoading(true);
        try {
            const user = await login(selectedRole, username, password);
            if (!user) {
                setError('Invalid username or password.');
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const roleConfig = {
        [Role.Admin]: { icon: <Shield size={32} />, label: "Admin" },
        [Role.Teacher]: { icon: <User size={32} />, label: "Teacher" },
        [Role.Student]: { icon: <GraduationCap size={32} />, label: "Student" },
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">School Management System</h1>
                    <p className="text-gray-500 mt-2">Welcome! Please select your role to login.</p>
                </div>

                {!selectedRole ? (
                    <div className="space-y-4">
                        {Object.values(Role).map(role => (
                            <button
                                key={role}
                                onClick={() => setSelectedRole(role)}
                                className="w-full flex items-center space-x-4 p-4 border rounded-lg hover:bg-primary-50 hover:border-primary-500 transition-all duration-200"
                            >
                                <div className="p-3 bg-primary-100 text-primary-600 rounded-full">{roleConfig[role].icon}</div>
                                <span className="text-lg font-semibold text-gray-700">{roleConfig[role].label}</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div>
                        <div className="flex items-center space-x-3 mb-6">
                             <div className="p-3 bg-primary-100 text-primary-600 rounded-full">{roleConfig[selectedRole].icon}</div>
                            <h2 className="text-2xl font-bold text-gray-700">{roleConfig[selectedRole].label} Login</h2>
                        </div>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-600">Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="Username"
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                                    required
                                />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-600">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Password"
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                                    required
                                />
                            </div>
                            {error && <p className="text-sm text-red-600">{error}</p>}
                            <div className="flex items-center justify-between pt-2">
                                <button type="button" onClick={() => { setSelectedRole(null); setError(''); }} className="text-sm font-medium text-primary-600 hover:text-primary-800">
                                    Back to roles
                                </button>
                                <button 
                                  type="submit" 
                                  disabled={isLoading}
                                  className="px-4 py-2 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700 disabled:bg-primary-300"
                                >
                                    {isLoading ? 'Logging in...' : 'Login'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LoginPage;