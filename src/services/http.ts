import axios from 'axios';
import { logger } from '../logs/logger';

export const http = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

http.interceptors.request.use((config) => {
  logger.debug('HTTP request start', { url: config.url, method: config.method });
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    logger.error('HTTP request failed', { error });
    return Promise.reject(error);
  },
);
