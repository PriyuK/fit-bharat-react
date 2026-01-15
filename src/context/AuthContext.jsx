import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // Initialize user from localStorage if available
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('fit_bharat_user');
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (email, password) => {
        // Hardcoded credentials for Admin and User
        if (email === 'admin@admin.com' && password === 'admin123') {
            const userData = { id: 0, name: 'Admin User', email: email, role: 'admin' };
            setUser(userData);
            localStorage.setItem('fit_bharat_user', JSON.stringify(userData));
            return true;
        } else if (email === 'user@fitbharat.com' && password === 'user123') {
            const userData = { id: 4, name: 'Sneha Patel', email: email, role: 'user' };
            setUser(userData);
            localStorage.setItem('fit_bharat_user', JSON.stringify(userData));
            return true;
        } else {
            alert('Invalid Credentials');
            return false;
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('fit_bharat_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
