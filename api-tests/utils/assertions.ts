import { expect } from 'chai';
import { AxiosResponse } from 'axios';
import logger from './logger';

class Assertions {
  assertStatusCode(response: AxiosResponse, expectedStatus: number): void {
    expect(response.status).to.equal(expectedStatus);
    logger.success(`Status code: ${expectedStatus}`);
  }

  assertResponseHasProperties(response: AxiosResponse, properties: string[]): void {
    properties.forEach((prop) => {
      expect(response.data).to.have.property(prop);
    });
    logger.success(`Has all required properties`);
  }

  assertConflictError(response: AxiosResponse, message?: string): void {
    this.assertStatusCode(response, 409);
    expect(response.data.status).to.equal('CONFLICT');
  }

  assertBadRequestError(response: AxiosResponse): void {
    this.assertStatusCode(response, 400);
    expect(response.data.status).to.equal('BAD_REQUEST');
  }
}

export default new Assertions();