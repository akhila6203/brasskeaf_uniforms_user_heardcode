import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("uniforms_user")) || null; }
    catch { return null; }
  });
  const [registered, setRegistered] = useState(() => localStorage.getItem("uniforms_registered") === "true");

  useEffect(() => {
    if (user) localStorage.setItem("uniforms_user", JSON.stringify(user));
    else localStorage.removeItem("uniforms_user");
  }, [user]);

  const register = ({ name, email, phone, password }) => {
    if (!name || !email || !phone || !password) return { ok: false, message: "Please fill all fields." };
    localStorage.setItem("uniforms_registered", "true");
    localStorage.setItem("uniforms_credentials", JSON.stringify({ email, password, name, phone }));
    setRegistered(true);
    return { ok: true, message: "Registration successful. Please login." };
  };

  const login = ({ email, password }) => {
    const credentials = JSON.parse(localStorage.getItem("uniforms_credentials") || "null");
    if (!credentials) return { ok: false, message: "Please register before logging in." };
    if (credentials.email !== email || credentials.password !== password) return { ok: false, message: "Invalid email or password." };
    setUser({ name: credentials.name, email: credentials.email, phone: credentials.phone });
    return { ok: true };
  };

  const logout = () => setUser(null);

  const forgotPassword = email => {
    if (!email) return { ok: false, message: "Enter your email." };
    return { ok: true, message: `Reset instructions prepared for ${email}.` };
  };

  return (
    <AuthContext.Provider value={{ user, registered, isAuthenticated: !!user, register, login, logout, forgotPassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);