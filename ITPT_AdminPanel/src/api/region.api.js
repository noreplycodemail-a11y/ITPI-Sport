import api from './axios';

export const fetchRegions = async (params = {}) => {
  const { data } = await api.get('/api/regions/get', { params });
  return data.regions || [];
};

export const createRegion = async (payload) => {
  const { data } = await api.post('/api/regions/create', payload);
  return data.region;
};

export const updateRegion = async (id, payload) => {
  const { data } = await api.put(`/api/regions/update/${id}`, payload);
  return data.region;
};

export const deleteRegion = async (id) => {
  const { data } = await api.delete(`/api/regions/delete/${id}`);
  return data;
};
