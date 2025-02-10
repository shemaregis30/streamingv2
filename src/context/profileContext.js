"use client"

import React, { createContext, useState, useContext } from "react";

const ActiveProfile= createContext();

export const ActiveProfileProvider = ({ children }) => {
  const [activeProfile, setActiveProfile] = useState(null);

  return (
    <ActiveProfile.Provider value={({ ActiveProfile, setActiveProfile}, {})}>
      {children}
    </ActiveProfile.Provider>
  );
};

// Create a custom hook for easier usage
export const useActiveProfile= () => {
  const context = useContext(ActiveProfile);
  if (!context) {
    throw new Error("useActiveNumber must be used within an ActiveProfileProvider");
  }
  return context;
};
