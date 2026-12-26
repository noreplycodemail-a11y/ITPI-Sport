import api from './axios';

export const fetchPlayers = async (params = {}) => {
  const { data } = await api.get('/api/players/get', { params });
  return data.players || [];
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
