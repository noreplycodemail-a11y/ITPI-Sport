import api, { TOKEN_KEY, USER_KEY } from './axios';

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const getUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const isAuthenticated = () => Boolean(getToken());

export const login = async (email, password) => {
  try {
    const { data } = await api.post('/api/admin/login', { email, password });
    if (data?.success && data?.token) {
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      return { success: true, user: data.user };
    }
    return { success: false, message: data?.message || 'Invalid email or password' };
  } catch (err) {
    const message =
      err.response?.data?.message ||
      `Backend server is unreachable. Please make sure it is running.`;
    return { success: false, message };
  }
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};