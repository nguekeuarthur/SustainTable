import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Consumer, Merchant } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock data for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    email: 'consumer@test.com',
    name: 'Marie Dupont',
    role: 'consumer',
    location: {
      lat: 48.8566,
      lng: 2.3522,
      address: 'Paris, France'
    },
    allergies: ['gluten', 'lactose'],
    intolerances: ['nuts'],
    createdAt: new Date(),
  } as Consumer,
  {
    id: '2',
    email: 'merchant@test.com',
    name: 'Jean Martin',
    role: 'merchant',
    businessName: 'Boulangerie Martin',
    businessType: 'Boulangerie',
    verified: true,
    rating: 4.8,
    location: {
      lat: 48.8566,
      lng: 2.3522,
      address: '15 Rue de la Paix, Paris'
    },
    createdAt: new Date(),
  } as Merchant,
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved user session
    const savedUser = localStorage.getItem('sustainTable_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    // Mock authentication
    const foundUser = mockUsers.find(u => u.email === email);
    if (foundUser && password === 'password') {
      setUser(foundUser);
      localStorage.setItem('sustainTable_user', JSON.stringify(foundUser));
    } else {
      throw new Error('Invalid credentials');
    }
    setIsLoading(false);
  };

  const register = async (userData: any): Promise<void> => {
    setIsLoading(true);
    // Mock registration
    const newUser: User = {
      id: Date.now().toString(),
      ...userData,
      createdAt: new Date(),
    };
    
    mockUsers.push(newUser);
    setUser(newUser);
    localStorage.setItem('sustainTable_user', JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sustainTable_user');
  };

  const value: AuthContextType = {
    user,
    login,
    register,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};