import apiClient from './apiClient';
import logger from './logger';

class AuthHelper {
  private currentToken: string | null = null;

  async login(): Promise<void> {
    logger.info('Authenticating...');
    const mockToken = 'test-token-12345';
    this.currentToken = mockToken;
    apiClient.setAuthToken(mockToken);
    logger.success('Authentication successful');
  }

  logout(): void {
    this.currentToken = null;
    logger.info('Logged out');
  }

  getToken(): string | null {
    return this.currentToken;
  }
}

export default new AuthHelper();