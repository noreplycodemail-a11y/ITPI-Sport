import api from './axios';

export const submitContactEnquiry = async (payload) => {
  const { data } = await api.post('/api/contact/create', payload);
  return data;
};
