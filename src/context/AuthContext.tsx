import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  email: string;
  name: string;
  isPro: boolean;
  memberSince: string;
}

interface AuthContextType {
  user: User | null;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (email: string, password: string, name: string) => Promise<boolean>;
  signOut: () => void;
  upgradeToPro: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = localStorage.getItem('nexus_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const signIn = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - check if user exists in localStorage
    const users = JSON.parse(localStorage.getItem('nexus_users') || '{}');
    
    if (users[email] && users[email].password === password) {
      const userData = {
        email,
        name: users[email].name,
        isPro: users[email].isPro || false,
        memberSince: users[email].memberSince,
      };
      setUser(userData);
      localStorage.setItem('nexus_user', JSON.stringify(userData));
      return true;
    }
    
    return false;
  };

  const signUp = async (email: string, password: string, name: string): Promise<boolean> => {
    // Mock sign up - store user in localStorage
    const users = JSON.parse(localStorage.getItem('nexus_users') || '{}');
    
    if (users[email]) {
      return false; // User already exists
    }
    
    const newUser = {
      password,
      name,
      isPro: false,
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    };
    
    users[email] = newUser;
    localStorage.setItem('nexus_users', JSON.stringify(users));
    
    // Auto sign in after sign up
    const userData = {
      email,
      name,
      isPro: false,
      memberSince: newUser.memberSince,
    };
    setUser(userData);
    localStorage.setItem('nexus_user', JSON.stringify(userData));
    
    return true;
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('nexus_user');
  };

  const upgradeToPro = () => {
    if (!user) return;
    
    const updatedUser = { ...user, isPro: true };
    setUser(updatedUser);
    localStorage.setItem('nexus_user', JSON.stringify(updatedUser));
    
    // Update in users database
    const users = JSON.parse(localStorage.getItem('nexus_users') || '{}');
    if (users[user.email]) {
      users[user.email].isPro = true;
      localStorage.setItem('nexus_users', JSON.stringify(users));
    }
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut, upgradeToPro }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
