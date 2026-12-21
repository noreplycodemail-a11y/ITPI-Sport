import api from './axios';

export const fetchChapterNominations = async () => {
  const { data } = await api.get('/api/registrations/chapter');
  return data.data || [];
};

export const removeChapterNomination = async (id) => {
  const { data } = await api.delete(`/api/registrations/chapter/${id}`);
  return data;
};

export const fetchIndividualDelegates = async () => {
  const { data } = await api.get('/api/registrations/individual');
  return data.data || [];
};

export const removeIndividualDelegate = async (id) => {
  const { data } = await api.delete(`/api/registrations/individual/${id}`);
  return data;
};
