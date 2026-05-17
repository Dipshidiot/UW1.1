import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:5000',
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.error ?? error.message;
      return Promise.reject(new Error(String(message)));
    }

    return Promise.reject(error);
  },
);
