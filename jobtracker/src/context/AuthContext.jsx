// src/context/AuthContext.jsx
//This ensures the user stays logged in across page reloads (auto-login via Firebase persistence). 

import React, { createContext, useState, useEffect, useContext } from "react";
import { onAuthStateChange } from "../firebase/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // ✅ Correct: onAuthStateChange returns unsubscribe function
    const unsubscribe = onAuthStateChange((user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    // ✅ Correct: return the unsubscribe function for cleanup
    return () => unsubscribe();
  }, []);

  const value = {
    currentUser,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);