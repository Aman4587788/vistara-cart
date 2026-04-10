"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type User = {
    id: string;
    name: string;
    email: string;
    loyalty_points?: number;
    role?: string;
};

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<boolean>;
    register: (name: string, email: string, password: string) => Promise<boolean>;
    logout: () => void;
    clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
console.log('Current API URL:', API_URL);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Initial check for token
    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('vistara_token');
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const res = await fetch(`${API_URL}/auth/me`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });

                const data = await res.json();

                if (data.success) {
                    setUser(data.user);
                    setIsAuthenticated(true);
                } else {
                    // Token might be expired or invalid
                    localStorage.removeItem('vistara_token');
                }
            } catch (err) {
                console.error("Failed to fetch user:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (data.success) {
                localStorage.setItem('vistara_token', data.token);
                setUser(data.user);
                setIsAuthenticated(true);
                setLoading(false);
                return true;
            } else {
                setError(data.message || 'Login failed');
                setLoading(false);
                return false;
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unexpected error occurred');
            setLoading(false);
            return false;
        }
    };

    const register = async (name: string, email: string, password: string): Promise<boolean> => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });

            const data = await res.json();

            if (data.success) {
                localStorage.setItem('vistara_token', data.token);
                setUser(data.user);
                setIsAuthenticated(true);
                setLoading(false);
                return true;
            } else {
                setError(data.message || 'Registration failed');
                setLoading(false);
                return false;
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unexpected error occurred');
            setLoading(false);
            return false;
        }
    };

    const logout = () => {
        localStorage.removeItem('vistara_token');
        setUser(null);
        setIsAuthenticated(false);
    };

    const clearError = () => setError(null);

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated,
            loading,
            error,
            login,
            register,
            logout,
            clearError
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
