import axios from 'axios';

import { API_BASE_URL } from '@constants';
import { showNotification } from '@utils';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

const apiService = {
  call: async (method, url, data = {}) => {
    try {
      const result = await api[method](url, data);
      showNotification(result.data.message, 'success');
      return { status: true, data: result.data.data };
    } catch (e) {
      if (e.response?.data.message)
        showNotification(e.response?.data.message, 'warning');
      else showNotification('Something went wrong', 'error');
      return { status: false };
    }
  },
};

export default apiService;
