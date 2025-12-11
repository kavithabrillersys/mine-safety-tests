import { describe, it, before, after } from 'mocha';
import { expect } from 'chai';
import authHelper from '../../utils/authHelper';
import organisationService from '../../pages/organisationService';
import dataGenerator from '../../utils/dataGenerator';
import assertions from '../../utils/assertions';
import logger from '../../utils/logger';

describe('Organisation API - Create Organisation', () => {
  let testOrgData: any;

  before(async function () {
    this.timeout(10000);
    await authHelper.login();
  });

  after(() => {
    authHelper.logout();
  });

  it('should generate test data correctly', function () {
    logger.test('Data Generator Test');
    
    testOrgData = dataGenerator.generateOrganisation();
    
    expect(testOrgData).to.have.property('name');
    expect(testOrgData).to.have.property('email');
    expect(testOrgData).to.have.property('phoneNo');
    expect(testOrgData).to.have.property('address');
    
    logger.success('Test data generated successfully');
  });

  it.skip('should create a new organisation', async function () {
    this.timeout(10000);
    logger.test('Create Organisation - Valid Data (SKIPPED - API not running)');

    testOrgData = dataGenerator.generateOrganisation();
    const response = await organisationService.createOrganisation(testOrgData);

    assertions.assertStatusCode(response, 200);
    assertions.assertResponseHasProperties(response, ['orgId', 'name', 'email']);

    expect(response.data.name).to.equal(testOrgData.name);
    logger.success('Organisation created successfully');
  });
});