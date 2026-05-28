import { createContext, useContext, useState } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

// Fournisseur du contexte auth : enveloppe toute l'app
export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        // Récupère l'utilisateur depuis localStorage au démarrage
        const stored = localStorage.getItem('user');
        return stored ? JSON.parse(stored) : null;
    });

    const register = async (data) => {
        const res = await api.post('/register', data);
        // Sauvegarde token et user dans localStorage
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        setUser(res.data.user);
    };

    const login = async (data) => {
        const res = await api.post('/login', data);
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        setUser(res.data.user);
    };

    const logout = async () => {
        await api.post('/logout');
        // Nettoyage complet du localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// Hook personnalisé pour utiliser le contexte auth facilement
export function useAuth() {
    return useContext(AuthContext);
}
