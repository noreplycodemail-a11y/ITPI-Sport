import api from './axios';


export const fetchTeamLeaders = async () => {
  const { data } = await api.get('/api/users/teamleaders');
  return data.leaders || [];
};

export const verifyUser = async (userId) => {
  const { data } = await api.patch(`/api/users/verify/${userId}`);
  return data;
};
