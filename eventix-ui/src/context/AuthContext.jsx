import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import authService from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] =
    useState(false);

  useEffect(() => {
    const token =
      localStorage.getItem("accessToken");

    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (data) => {
    await authService.login(data);

    setIsAuthenticated(true);
  };

  const logout = () => {
    authService.logout();

    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthContext);