import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '../types';
import { api } from '../lib/api';

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: Omit<User, 'id' | 'role' | 'createdAt'>) => Promise<void>;
  logout: () => void;
  updateProfile: (userData: Pick<User, 'name' | 'address' | 'phone'>) => Promise<void>;
  refreshUsers: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const storedCurrentUser = localStorage.getItem('kg_currentUser');
    return storedCurrentUser ? JSON.parse(storedCurrentUser) : null;
  });
  const [isLoading, setIsLoading] = useState(true);

  const refreshUsers = async () => {
    const fetchedUsers = await api.get<User[]>('/users');
    setUsers(fetchedUsers);
  };

  useEffect(() => {
    const loadUsers = async () => {
      try {
        await refreshUsers();
      } finally {
        setIsLoading(false);
      }
    };

    loadUsers();
  }, []);

  const login = async (email: string, password: string) => {
    const user = await api.post<User>('/auth/login', { email, password });
    setCurrentUser(user);
    localStorage.setItem('kg_currentUser', JSON.stringify(user));
    await refreshUsers();
  };

  const register = async (
    userData: Omit<User, 'id' | 'role' | 'createdAt'>
  ) => {
    const user = await api.post<User>('/auth/register', userData);
    setCurrentUser(user);
    localStorage.setItem('kg_currentUser', JSON.stringify(user));
    await refreshUsers();
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('kg_currentUser');
  };

  const updateProfile = async (userData: Pick<User, 'name' | 'address' | 'phone'>) => {
    if (!currentUser) {
      return;
    }

    const updatedUser = await api.patch<User>(`/users/${currentUser.id}`, userData);
    setCurrentUser(updatedUser);
    localStorage.setItem('kg_currentUser', JSON.stringify(updatedUser));
    await refreshUsers();
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
        refreshUsers
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
