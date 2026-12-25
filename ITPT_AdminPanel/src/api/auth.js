import api, { TOKEN_KEY, USER_KEY } from './axios';

const getInitials = (name) =>
  String(name || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase() || 'US';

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
    const { data } = await api.post('/api/users/login', {
      email: String(email || '').trim().toLowerCase(),
      password,
    });

    if (data?.token && data?.user) {
      const user = { ...data.user, avatar: getInitials(data.user.name) };
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      return { success: true, user };
    }

    return { success: false, message: data?.message || 'Invalid email or password' };
  } catch (err) {
    return {
      success: false,
      message: err.response?.data?.message || 'Not connected to server. Please try again later.',
    };
  }
};

export const changePassword = async (payload) => {
  const { data } = await api.patch('/api/users/change-password', payload);
  return data;
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};
