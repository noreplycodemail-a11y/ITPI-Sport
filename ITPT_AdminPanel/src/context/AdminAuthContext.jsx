import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const TOKEN_KEY = 'itpi_admin_token';
const USER_KEY = 'itpi_admin_user';
const AUTH_KEY = 'itpi_admin_auth';

const AdminAuthContext = createContext();

function isJwtExpired(token) {
  try {
    const parts = String(token).split('.');
    if (parts.length !== 3) return true;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64));
    if (!payload.exp) return false;
    return Date.now() >= payload.exp * 1000;
  } catch {
    return true;
  }
}

function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || null;
  } catch {
    return null;
  }
}

function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function clearAuthStorage() {
  try {
    [localStorage, sessionStorage].forEach((storage) => {
      storage.removeItem(TOKEN_KEY);
      storage.removeItem(USER_KEY);
      storage.removeItem(AUTH_KEY);
    });
  } catch {
    // Ignore storage cleanup errors
  }
}

function saveAuthStorage(token, user, rememberMe = true) {
  clearAuthStorage();
  const targetStorage = rememberMe ? localStorage : sessionStorage;
  targetStorage.setItem(TOKEN_KEY, token);
  targetStorage.setItem(USER_KEY, JSON.stringify(user));
  targetStorage.setItem(AUTH_KEY, 'true');
}

export function AdminAuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    const stored = getStoredToken();
    if (!stored || isJwtExpired(stored)) {
      clearAuthStorage();
      return null;
    }
    return stored;
  });

  const [currentUser, setCurrentUser] = useState(() => getStoredUser());
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(token));
  const [authLoading, setAuthLoading] = useState(() => Boolean(token));

  const logout = useCallback(() => {
    clearAuthStorage();
    setToken(null);
    setCurrentUser(null);
    setIsAuthenticated(false);
    setAuthLoading(false);
  }, []);

  // Verify stored JWT with backend (/api/admin/me) on initial mount
  useEffect(() => {
    let cancelled = false;

    const verifySession = async () => {
      const activeToken = getStoredToken();
      if (!activeToken || isJwtExpired(activeToken)) {
        if (!cancelled) logout();
        return;
      }

      try {
        const response = await fetch(`${API_BASE_URL}/api/admin/me`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${activeToken}`,
          },
        });

        if (cancelled) return;

        if (response.status === 401 || response.status === 403) {
          logout();
          return;
        }

        const data = await response.json();
        if (response.ok && data.success && data.user) {
          setCurrentUser(data.user);
          setToken(activeToken);
          setIsAuthenticated(true);
          const rememberMe = Boolean(localStorage.getItem(TOKEN_KEY));
          saveAuthStorage(activeToken, data.user, rememberMe);
        } else {
          logout();
        }
      } catch (err) {
        console.error('JWT verification error:', err);
        if (!cancelled) {
          // Keep existing unexpired JWT state only if server is temporarily unreachable
          setIsAuthenticated(Boolean(activeToken && !isJwtExpired(activeToken)));
        }
      } finally {
        if (!cancelled) {
          setAuthLoading(false);
        }
      }
    };

    if (token) {
      verifySession();
    } else {
      setAuthLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [logout]);

  const login = async (email, password, rememberMe = true) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success && data.token) {
        saveAuthStorage(data.token, data.user, rememberMe);
        setToken(data.token);
        setCurrentUser(data.user);
        setIsAuthenticated(true);
        return { success: true, user: data.user };
      }

      return {
        success: false,
        message: data.message || 'Invalid email or password',
      };
    } catch (err) {
      console.error('Login backend connection error:', err);
      return {
        success: false,
        message: `Backend server (${API_BASE_URL}) is unreachable. Please make sure the backend server is running.`,
      };
    }
  };

  // Authenticated fetch helper that injects Bearer JWT and handles 401 expiry
  const authFetch = useCallback(
    async (endpoint, options = {}) => {
      const activeToken = token || getStoredToken();
      const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;

      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...(options.headers || {}),
          ...(activeToken ? { Authorization: `Bearer ${activeToken}` } : {}),
        },
      });

      if (response.status === 401) {
        logout();
      }

      return response;
    },
    [token, logout]
  );

  return (
    <AdminAuthContext.Provider
      value={{
        currentUser,
        token,
        isAuthenticated,
        authLoading,
        login,
        logout,
        authFetch,
        apiBaseUrl: API_BASE_URL,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
}
