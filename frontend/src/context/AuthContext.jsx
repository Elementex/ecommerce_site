import React, { createContext, useState, useEffect } from "react";
import API from "../services/api";
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && !user) {
      // optionally fetch profile
      API.get("/auth/profile")
        .then((r) => {
          setUser(r.data);
          localStorage.setItem("user", JSON.stringify(r.data));
        })
        .catch(() => {});
    }
  }, []);
  const login = (data) => {
    // data is expected to be the response from /auth/login or /auth/register
    // store token separately for backward compatibility and include token inside user object
    localStorage.setItem("token", data.token);
    const userObj = {
      _id: data._id,
      name: data.name,
      email: data.email,
      isAdmin: data.isAdmin,
      token: data.token,
    };
    localStorage.setItem("user", JSON.stringify(userObj));
    setUser(userObj);
  };
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
