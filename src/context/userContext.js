"use client";

import React, { createContext, useState, useContext } from "react";


const ActiveUserContext = createContext();
const ActiveProfileContext = createContext();


export const UserProfileProvider = ({ children }) => {
  const [activeUser, setActiveUser] = useState(null);
  const [activeProfile, setActiveProfile] = useState(null);

  return (
    <ActiveUserContext.Provider value={{ activeUser, setActiveUser }}>
      <ActiveProfileContext.Provider value={{ activeProfile, setActiveProfile }}>
        {children}
      </ActiveProfileContext.Provider>
    </ActiveUserContext.Provider>
  );
};

export const useActiveUser = () => {
  const context = useContext(ActiveUserContext);
  if (!context) {
    throw new Error("useActiveUser must be used within a UserProfileProvider");
  }
  return context;
};

export const useActiveProfile = () => {
  const context = useContext(ActiveProfileContext);
  if (!context) {
    throw new Error("useActiveProfile must be used within a UserProfileProvider");
  }
  return context;
};
