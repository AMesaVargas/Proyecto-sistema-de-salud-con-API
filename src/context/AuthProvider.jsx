import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import AuthService from "../../appwrite/AuthService";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        const isLogged = await AuthService.isLoggedIn();
        if (isLogged) {
          const current = await AuthService.getUserProfile();
          setUser(current);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const login = async (email, password) => {
    const current = await AuthService.login(email, password);
    setUser(current);
    return current;
  };

  const logout = async () => {
    await AuthService.logout();
    setUser(null);
  };

  const register = async (data) => {
    const newUser = await AuthService.register(data);
    setUser(newUser);
    return newUser;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};
