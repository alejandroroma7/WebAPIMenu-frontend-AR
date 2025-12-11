import { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  useEffect(() => {
  if (token) {
    setUser({});
  } else {
    setUser(null);
  }
  }, [token]);

  const login = (tokenValue, role) => {
  localStorage.setItem('token', tokenValue);
  localStorage.setItem("role", role);
  setToken(tokenValue);
  };

  const logout = () => {
  localStorage.removeItem('token');
  setToken(null);
  };

  return (
  <AuthContext.Provider value={{ token, user, login, logout }}>
    {children}
  </AuthContext.Provider>
  );
}