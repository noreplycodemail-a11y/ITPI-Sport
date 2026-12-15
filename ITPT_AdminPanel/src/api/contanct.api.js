import api from './axios';

export const fetchEnquiries = async () => {
  const { data } = await api.get('/api/contact');
  return data.data || [];
};

export const removeEnquiry = async (id) => {
  const { data } = await api.delete(`/api/contact/${id}`);
  return data;
};
