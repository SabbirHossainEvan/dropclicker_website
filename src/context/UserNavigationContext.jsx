'use client';
import { createContext, useContext, useState } from 'react';

const UserNavigationContext = createContext();

export function UserNavigationProvider({ children }) {
  const [activePage, setActivePage] = useState('Dashboard');
  
  return (
    <UserNavigationContext.Provider value={{ activePage, setActivePage }}>
      {children}
    </UserNavigationContext.Provider>
  );
}

export function useUserNavigation() {
  return useContext(UserNavigationContext);
}