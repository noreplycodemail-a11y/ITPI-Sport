import api from './axios';

export const fetchPlayers = async (params = {}) => {
  const { data } = await api.get('/api/players/get', { params });
  return data.players || [];
};

export const fetchPlayersPaginated = async (params = {}) => {
  const { data } = await api.get('/api/players/get', { params });
  return {
    items: data.players || [],
    totalCount: data.totalCount ?? (data.players?.length || 0),
    page: data.page || 1,
    totalPages: data.totalPages || 1,
  };
};

export const createPlayer = async (payload) => {
  const { data } = await api.post('/api/players/create', payload);
  return data.player;
};

export const updatePlayer = async (id, payload) => {
  const { data } = await api.put(`/api/players/update/${id}`, payload);
  return data.player;
};

export const deletePlayer = async (id) => {
  const { data } = await api.delete(`/api/players/delete/${id}`);
  return data;
};
