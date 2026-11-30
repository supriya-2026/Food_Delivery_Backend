/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const STORAGE_USER = "fd_user";
const STORAGE_TOKEN = "fd_token";
const STORAGE_ROLE = "fd_role";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem(STORAGE_USER);
        return saved ? JSON.parse(saved) : null;
    });
    const [token, setToken] = useState(() => localStorage.getItem(STORAGE_TOKEN));
    const [role, setRole] = useState(() => localStorage.getItem(STORAGE_ROLE));

    const saveSession = (userData, authToken, userRole) => {
        setUser(userData);
        setToken(authToken);
        setRole(userRole);
        localStorage.setItem(STORAGE_USER, JSON.stringify(userData));
        localStorage.setItem(STORAGE_TOKEN, authToken);
        localStorage.setItem(STORAGE_ROLE, userRole);
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        setRole(null);
        localStorage.removeItem(STORAGE_USER);
        localStorage.removeItem(STORAGE_TOKEN);
        localStorage.removeItem(STORAGE_ROLE);
    };

    return (
        <AuthContext.Provider value={{ user, token, role, saveSession, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
};
