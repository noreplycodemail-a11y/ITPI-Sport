import api from './axios';


export const fetchTeamLeaders = async (params = {}) => {
  const { data } = await api.get('/api/users/teamleaders', { params });
  return data.leaders || [];
};

export const verifyUser = async (userId) => {
  const { data } = await api.patch(`/api/users/verify/${userId}`);
  return data;
};
