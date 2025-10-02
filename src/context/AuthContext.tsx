import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, userData: Partial<User>) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('sharefood_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('sharefood_users') || '[]');
    const foundUser = users.find((u: User) => u.email === email);

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('sharefood_user', JSON.stringify(foundUser));
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const register = async (email: string, password: string, userData: Partial<User>) => {
    const users = JSON.parse(localStorage.getItem('sharefood_users') || '[]');

    if (users.some((u: User) => u.email === email)) {
      throw new Error('User already exists');
    }

    const newUser: User = {
      id: Math.random().toString(36).substring(7),
      email,
      fullName: userData.fullName || '',
      phone: userData.phone || '',
      address: userData.address || '',
      role: userData.role || 'donor',
      verified: userData.role === 'admin' ? true : false,
      points: 0,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem('sharefood_users', JSON.stringify(users));
    setUser(newUser);
    localStorage.setItem('sharefood_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sharefood_user');
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('sharefood_user', JSON.stringify(updatedUser));

      const users = JSON.parse(localStorage.getItem('sharefood_users') || '[]');
      const updatedUsers = users.map((u: User) =>
        u.id === user.id ? updatedUser : u
      );
      localStorage.setItem('sharefood_users', JSON.stringify(updatedUsers));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
