/**
 * Smart Recruiter Agent - Authentication Context & Hook
 * 
 * Final Year Project (FYP-I) Prototype Auth Layer
 * Provides simulated client-side authentication, role-based access control,
 * and user state management using LocalStorage.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, JobRole } from '../types';
import {
  getCurrentUser,
  setCurrentUser,
  findUserByEmail,
  saveUser,
  getUsers,
  initializeStorage
} from '../utils/storage';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  login: (email: string, password?: string) => { success: boolean; message?: string };
  register: (name: string, email: string, password?: string, targetRole?: JobRole) => { success: boolean; message?: string };
  logout: () => void;
  updateTargetRole: (role: JobRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUserState] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize storage and retrieve active user session on initial mount
  useEffect(() => {
    initializeStorage();
    const storedUser = getCurrentUser();
    if (storedUser) {
      setUserState(storedUser);
    } else {
      // By default, if no user is signed in, pre-seed Alex Chen as default demo candidate for smooth reviewer experience
      const defaultUser = findUserByEmail('candidate@test.com');
      if (defaultUser) {
        setUserState(defaultUser);
        setCurrentUser(defaultUser);
      }
    }
    setIsLoading(false);
  }, []);

  const login = (email: string, password?: string): { success: boolean; message?: string } => {
    const trimmedEmail = email.trim().toLowerCase();
    const existingUser = findUserByEmail(trimmedEmail);

    if (!existingUser) {
      return { success: false, message: 'User with this email was not found. Please register first.' };
    }

    if (password && existingUser.password && existingUser.password !== password) {
      return { success: false, message: 'Incorrect password. (Admin default: admin123, Candidate: demo123)' };
    }

    setUserState(existingUser);
    setCurrentUser(existingUser);
    return { success: true };
  };

  const register = (
    name: string,
    email: string,
    password?: string,
    targetRole?: JobRole
  ): { success: boolean; message?: string } => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();

    if (!trimmedName || !trimmedEmail) {
      return { success: false, message: 'Name and email are required.' };
    }

    const existingUser = findUserByEmail(trimmedEmail);
    if (existingUser) {
      return { success: false, message: 'An account with this email already exists. Please log in.' };
    }

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      password: password || 'password123',
      role: 'candidate',
      targetRole: targetRole || 'Frontend Developer',
      createdAt: new Date().toISOString(),
      avatarColor: 'bg-purple-600'
    };

    saveUser(newUser);
    setUserState(newUser);
    setCurrentUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setUserState(null);
    setCurrentUser(null);
  };

  const updateTargetRole = (role: JobRole) => {
    if (user) {
      const updatedUser: User = { ...user, targetRole: role };
      saveUser(updatedUser);
      setUserState(updatedUser);
      setCurrentUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        isLoading,
        login,
        register,
        logout,
        updateTargetRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
