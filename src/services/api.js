import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getTransactions = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    if (filters.merchantId) params.append('merchantId', filters.merchantId);
    if (filters.partnerReferenceNo) params.append('partnerReferenceNo', filters.partnerReferenceNo);
    if (filters.referenceNo) params.append('referenceNo', filters.referenceNo);
    if (filters.status) params.append('status', filters.status);
    const response = await api.get(`/transactions?${params.toString()}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export default api;