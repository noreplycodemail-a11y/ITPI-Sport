import api from './axios';

export const fetchGames = async (params = {}) => {
  const { data } = await api.get('/api/games/get', { params });
  return data.games || [];
};

export const createGame = async (payload) => {
  const { data } = await api.post('/api/games/create', payload);
  return data.game;
};

export const updateGame = async (id, payload) => {
  const { data } = await api.put(`/api/games/update/${id}`, payload);
  return data.game;
};

export const deleteGame = async (id) => {
  const { data } = await api.delete(`/api/games/delete/${id}`);
  return data;
};
