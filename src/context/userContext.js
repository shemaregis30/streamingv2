"use client"

import React, { createContext, useState, useContext } from "react";

const ActiveUser = createContext();

export const ActiveUserProvider = ({ children }) => {
  const [activeUser, setActiveUser] = useState(null);

  return (
    <ActiveUser.Provider value={{ activeUser, setActiveUser }}>
      {children}
    </ActiveUser.Provider>
  );
};

// Create a custom hook for easier usage
export const useActiveUser = () => {
  const context = useContext(ActiveUser);
  if (!context) {
    throw new Error("useActiveNumber must be used within an ActiveUserProvider");
  }
  return context;
};
