import { AxiosResponse } from 'axios';
import apiClient from '../utils/apiClient';
import config from '../utils/config';
import logger from '../utils/logger';

class OrganisationService {
  async createOrganisation(orgData: any): Promise<AxiosResponse> {
    logger.step('Creating organisation');
    return await apiClient.post(config.endpoints.ORGANISATION, orgData);
  }
}

export default new OrganisationService();