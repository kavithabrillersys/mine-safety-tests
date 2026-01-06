// ------------------------- utils/apiHelpers.ts -------------------------
import { APIRequestContext, Page } from '@playwright/test';

export class EmployeeAPI {
  private request: APIRequestContext;
  private baseURL: string;
  private authToken: string | null = null;

  constructor(request: APIRequestContext, baseURL: string = 'https://brillersys.net:8445') {
    this.request = request;
    this.baseURL = baseURL;
  }

  async getAuthToken(page: Page): Promise<string> {
    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');
    
    // Add a small delay to ensure token is stored
    await page.waitForTimeout(1000);

    // Debug: Check all storage locations
    const storageDebug = await page.evaluate(() => {
      return {
        localStorageKeys: Object.keys(localStorage),
        sessionStorageKeys: Object.keys(sessionStorage)
      };
    });
    
    console.log('📦 Available storage keys:', storageDebug);

    // Try localStorage with multiple possible key names
    let token = await page.evaluate(() => {
      return localStorage.getItem('authToken') || 
             localStorage.getItem('token') ||
             localStorage.getItem('accessToken') ||
             localStorage.getItem('access_token') ||
             localStorage.getItem('jwt') ||
             localStorage.getItem('auth_token');
    });

    // Try sessionStorage if not in localStorage
    if (!token) {
      token = await page.evaluate(() => {
        return sessionStorage.getItem('authToken') || 
               sessionStorage.getItem('token') ||
               sessionStorage.getItem('accessToken') ||
               sessionStorage.getItem('access_token') ||
               sessionStorage.getItem('jwt') ||
               sessionStorage.getItem('auth_token');
      });
    }

    // Try cookies if not in storage
    if (!token) {
      const cookies = await page.context().cookies();
      console.log('🍪 Available cookies:', cookies.map(c => c.name).join(', '));
      
      const authCookie = cookies.find(c => 
        c.name === 'authToken' || 
        c.name === 'token' || 
        c.name === 'accessToken' ||
        c.name === 'access_token' ||
        c.name === 'jwt' ||
        c.name === 'auth_token'
      );
      token = authCookie?.value || null;
    }

    if (!token) {
      throw new Error('Authentication token not found. Make sure you are logged in and the page has fully loaded.');
    }

    this.authToken = token;
    console.log('✅ Token found:', token.substring(0, 20) + '...');
    return token;
  }

  setAuthToken(token: string) {
    this.authToken = token;
  }

  async deleteEmployees(emails: string[]) {
    if (!this.authToken) {
      throw new Error('Auth token not set. Call getAuthToken() or setAuthToken() first.');
    }

    const response = await this.request.delete(`${this.baseURL}/reset`, {
      headers: {
        'Authorization': `Bearer ${this.authToken}`,
        'Content-Type': 'application/json'
      },
      data: {
        emails: emails
      }
    });

    const body = await response.json().catch(() => ({}));

    return {
      status: response.status(),
      body: body,
      ok: response.ok()
    };
  }

  async getEmployees() {
    if (!this.authToken) {
      throw new Error('Auth token not set. Call getAuthToken() or setAuthToken() first.');
    }

    const response = await this.request.get(`${this.baseURL}/employees`, {
      headers: {
        'Authorization': `Bearer ${this.authToken}`,
        'Content-Type': 'application/json'
      }
    });

    const body = await response.json().catch(() => ({}));

    return {
      status: response.status(),
      body: body,
      ok: response.ok(),
      count: Array.isArray(body) ? body.length : 0
    };
  }

  async createEmployee(employeeData: {
    firstName: string;
    lastName: string;
    email: string;
    role?: string;
    siteId?: string;
  }) {
    if (!this.authToken) {
      throw new Error('Auth token not set. Call getAuthToken() or setAuthToken() first.');
    }

    const response = await this.request.post(`${this.baseURL}/employees`, {
      headers: {
        'Authorization': `Bearer ${this.authToken}`,
        'Content-Type': 'application/json'
      },
      data: employeeData
    });

    const body = await response.json().catch(() => ({}));

    return {
      status: response.status(),
      body: body,
      ok: response.ok()
    };
  }

  // Check if we can add more employees (limit is 5)
  async canAddMoreEmployees(): Promise<{ canAdd: boolean; currentCount: number; limit: number }> {
    const result = await this.getEmployees();
    const limit = 5;
    const currentCount = result.count;
    
    return {
      canAdd: currentCount < limit,
      currentCount: currentCount,
      limit: limit
    };
  }

  // Delete all test employees (those with test emails)
  async cleanupTestEmployees() {
    const result = await this.getEmployees();
    
    if (Array.isArray(result.body)) {
      const testEmails = result.body
        .filter((emp: any) => 
          emp.email?.includes('test') || 
          emp.email?.includes('example.com') ||
          emp.email?.includes('johnsmith') ||
          emp.email?.includes('apitest')
        )
        .map((emp: any) => emp.email);

      if (testEmails.length > 0) {
        console.log(`🧹 Found ${testEmails.length} test employees to cleanup`);
        return await this.deleteEmployees(testEmails);
      }
    }

    return { status: 200, body: {}, ok: true };
  }
}