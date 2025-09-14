import { AppUser, Role } from '../types.ts';
import * as dataService from './dataService.ts';

const USER_SESSION_KEY = 'school_management_user';

export const login = async (role: Role, username: string, password: string): Promise<AppUser | null> => {
    let user: AppUser | undefined | null;

    if (role === Role.Admin) {
        user = dataService.getAdmin();
        // The admin username must match what's in the database
        if (!user || user.username !== username) {
            return null;
        }
    } else if (role === Role.Teacher) {
        user = dataService.getAllTeachers().find(t => t.username === username);
    } else {
        user = dataService.getAllStudents().find(s => s.username === username);
    }

    if (!user) {
        return null;
    }

    const correctPassword = dataService.verifyPassword(user, password);
    if (!correctPassword) {
        return null;
    }

    sessionStorage.setItem(USER_SESSION_KEY, JSON.stringify(user));
    return user;
};

export const logout = (): void => {
    sessionStorage.removeItem(USER_SESSION_KEY);
};

export const getCurrentUser = (): AppUser | null => {
    const userJson = sessionStorage.getItem(USER_SESSION_KEY);
    if (!userJson) {
        return null;
    }
    return JSON.parse(userJson) as AppUser;
};