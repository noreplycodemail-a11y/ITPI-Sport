import api from './axios';

export const fetchContacts = async (params = {}) => {
  const { data } = await api.get('/api/contacts/get', { params });
  return data.contacts || [];
};

export const fetchContactsPaginated = async (params = {}) => {
  const { data } = await api.get('/api/contacts/get', { params });
  return {
    items: data.contacts || [],
    totalCount: data.totalCount ?? (data.contacts?.length || 0),
    phoneCount: data.phoneCount ?? 0,
    page: data.page || 1,
    totalPages: data.totalPages || 1,
  };
};

export const removeContact = async (id) => {
  const { data } = await api.delete(`/api/contacts/delete/${id}`);
  return data;
};
