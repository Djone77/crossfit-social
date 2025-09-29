import { createContext, useContext, useState } from "react";
import { api, setAuthToken } from "../api/client";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  async function login(email, password) {
    const { data } = await api.post("/auth/login", { email, password });
    setUser(data.user);
    setToken(data.token);
    setAuthToken(data.token);
  }

  async function register(name, email, password) {
    await api.post("/auth/register", { name, email, password });
  }

  function logout() {
    setUser(null);
    setToken(null);
    setAuthToken(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
