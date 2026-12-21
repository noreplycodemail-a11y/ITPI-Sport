import api from './axios';

export const registerTeamLeader = async (payload) => {
  const { data } = await api.post('/api/team-leaders/register', payload);
  return data;
};
