import api from './axios';

export const fetchTeamLeaders = async () => {
  const { data } = await api.get('/api/users/teamleaders');
  return data.leaders || [];
};
