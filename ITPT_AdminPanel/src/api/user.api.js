import api from './axios';


export const fetchTeamLeaders = async (params = {}) => {
  const { data } = await api.get('/api/users/teamleaders', { params });
  return data.leaders || [];
};

export const fetchTeamLeadersPaginated = async (params = {}) => {
  const { data } = await api.get('/api/users/teamleaders', { params });
  return {
    items: data.leaders || [],
    totalCount: data.totalCount ?? (data.leaders?.length || 0),
    page: data.page || 1,
    totalPages: data.totalPages || 1,
  };
};

export const verifyUser = async (userId) => {
  const { data } = await api.patch(`/api/users/verify/${userId}`);
  return data;
};
