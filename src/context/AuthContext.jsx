import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password, role) => {
    // Mock authentication - in real app, this would call an API
    const mockUsers = {
      'admin@platform.com': { email: 'admin@platform.com', role: 'admin', name: 'Admin User' },
      'pro@platform.com': { email: 'pro@platform.com', role: 'professional', name: 'John Professional' },
      'user@platform.com': { email: 'user@platform.com', role: 'user', name: 'Jane User' },
      'support@platform.com': { email: 'support@platform.com', role: 'support', name: 'Support Agent' }
    };

    const authenticatedUser = mockUsers[email];
    if (authenticatedUser && password === 'password123' && authenticatedUser.role === role) {
      setUser(authenticatedUser);
      localStorage.setItem('user', JSON.stringify(authenticatedUser));
      return { success: true, user: authenticatedUser };
    }
    return { success: false, error: 'Invalid credentials or role mismatch' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
