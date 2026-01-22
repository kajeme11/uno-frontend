import React, { useEffect, useState } from "react";
import * as authAPI from "../api/auth";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refreshMe() {
    try {
      const usr = await authAPI.getUserDetails();
      setUser(usr);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshMe();
  }, []);

  async function register(email, username, password) {
    const usr = await authAPI.register(email, username, password);
    setUser(usr);
    return usr;
  }

  async function login(identifier, password) {
    console.log("###############");
    console.log(identifier);
    console.log(password);
    console.log("###############");
    const usr = await authAPI.login(identifier, password);
    setUser(usr);
    return usr;
  }

  async function logout() {
    authAPI.logout();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/** 
 *  React Fast Refresh constraintm not a runtime bug in your logic.
 * Fast Refresh expects a file to export React components only
 * Importing a component and hook breaks Fast Refresh
 * 



export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAth must be used within AuthProvider");
  return context;
}

 */
