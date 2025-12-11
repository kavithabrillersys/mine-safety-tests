import * as dotenv from 'dotenv';
dotenv.config();

const config = {
  baseURL: process.env.BASE_URL || 'http://localhost:8445',
  timeout: parseInt(process.env.API_TIMEOUT || '30000'),
  auth: {
    username: process.env.TEST_USERNAME || '',
    password: process.env.TEST_PASSWORD || '',
  },
  headers: {
    'Content-Type': 'application/json',
  },
  endpoints: {
    ORGANISATION: '/organisation',
    USERS: '/users',
    ROLES: '/roles',
    SITES: '/sites',
  },
};

export default config;