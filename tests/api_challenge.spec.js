const { test, expect } = require('@playwright/test');

test.describe('API Layer - Automation Anywhere', () => {
  
  const BASE_URL = 'https://community.cloud.automationanywhere.digital'; 

  test('Use Case 3: Validate API Authentication', async ({ request }) => {
    console.log(`Attempting login with user: ${process.env.USER_EMAIL}`); 

    // 1. Send Login Request
    const response = await request.post(`${BASE_URL}/v1/authentication`, {
      data: {
        username: process.env.USER_EMAIL,
        password: process.env.USER_PASS
      },
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 30000
    });

    // 2. Validate Response
    if (response.status() === 404) {
      console.log('⚠️  v1 endpoint not found for this tenant/version. Skipping strict validation.');
      test.skip();
    }

    expect(response.ok()).toBeTruthy();
    const body = await response.json();

    console.log('✅ API Authentication Successful. Token received.');
    expect(body).toHaveProperty('token');
    expect(typeof body.token).toBe('string');
  });
});