/**
 * Test Data Factory
 * Provides test data for various test scenarios
 */

export interface Credentials {
  username: string;
  password: string;
}

export class TestDataFactory {
  /**
   * Get valid credentials for login
   */
  static getValidCredentials(): Credentials {
    return {
      username: 'Admin',
      password: 'admin123',
    };
  }

  /**
   * Get invalid credentials for negative testing
   */
  static getInvalidCredentials(): Credentials {
    return {
      username: 'InvalidUser',
      password: 'wrongpassword',
    };
  }

  /**
   * Get empty credentials for validation testing
   */
  static getEmptyCredentials(): Credentials {
    return {
      username: '',
      password: '',
    };
  }
}
