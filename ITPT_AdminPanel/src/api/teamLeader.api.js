import api from './axios';

export const fetchTeamLeaders = async () => {
  const { data } = await api.get('/api/team-leaders');
  return data.data || [];
};

export const removeTeamLeader = async (id) => {
  const { data } = await api.delete(`/api/team-leaders/${id}`);
  return data;
};