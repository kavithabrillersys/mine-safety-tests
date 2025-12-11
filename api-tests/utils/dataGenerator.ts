import { faker } from '@faker-js/faker';

class DataGenerator {
  generateOrganisation() {
    return {
      name: faker.company.name(),
      email: faker.internet.email().toLowerCase(),
      phoneNo: faker.phone.number('+1##########'),
      address: {
        address: faker.location.streetAddress(),
        country: faker.location.country(),
        state: faker.location.state({ abbreviated: true }),
        zipCode: faker.location.zipCode(),
      },
    };
  }

  generateInvalidEmail(): string {
    return `invalid-${faker.string.alphanumeric(5)}`;
  }
}

export default new DataGenerator();