import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const isAuthenticated = () => !!user;

  const isAdmin = () => user?.userType === 'Admin';
  const isStaff = () => user?.userType === 'Staff';
  const isCustomer = () => user?.userType === 'Customer';

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, isAdmin, isStaff, isCustomer }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
