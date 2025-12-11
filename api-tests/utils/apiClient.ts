import axios, { AxiosInstance, AxiosResponse } from 'axios';
import config from './config';
import logger from './logger';

class APIClient {
  private client: AxiosInstance;
  private token: string | null;

  constructor() {
    this.client = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout,
      headers: config.headers,
    });
    this.token = null;

    this.client.interceptors.request.use(
      (config) => {
        logger.debug('API Request', { method: config.method, url: config.url });
        return config;
      }
    );

    this.client.interceptors.response.use(
      (response) => response,
      (error) => (error.response ? error.response : Promise.reject(error))
    );
  }

  setAuthToken(token: string): void {
    this.token = token;
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  async post(endpoint: string, data: any = {}): Promise<AxiosResponse> {
    return await this.client.post(endpoint, data);
  }

  async get(endpoint: string): Promise<AxiosResponse> {
    return await this.client.get(endpoint);
  }

  async put(endpoint: string, data: any = {}): Promise<AxiosResponse> {
    return await this.client.put(endpoint, data);
  }
}

export default new APIClient();