import { createContext, useState, useContext } from "react";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("sastahub_user");
    return saved ? JSON.parse(saved) : null;
  });

  async function register(name, email, password, location) {
    const res = await axios.post("http://localhost:5000/api/users/register", {
      name, email, password, location,
    });
    localStorage.setItem("sastahub_user", JSON.stringify(res.data));
    setUser(res.data);
    return res.data;
  }

  async function login(email, password) {
    const res = await axios.post("http://localhost:5000/api/users/login", {
      email, password,
    });
    localStorage.setItem("sastahub_user", JSON.stringify(res.data));
    setUser(res.data);
    return res.data;
  }

  function logout() {
    localStorage.removeItem("sastahub_user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}