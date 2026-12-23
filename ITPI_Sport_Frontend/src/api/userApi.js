import api from './axios.api';

export const registerTeamLeader = async (payload) => {
  const { data } = await api.post('/api/users/register', payload);
  return data;
};
