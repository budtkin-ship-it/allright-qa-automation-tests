import { expect, test } from '@playwright/test';
import { API_ENDPOINTS } from '../../config/api-endpoints';
import { bookerDemoCredentials } from '../../test-data/users';

test('Authenticate with valid credentials', async ({ request }) => {
  const response = await request.post(API_ENDPOINTS.auth, { data: bookerDemoCredentials });

  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ token: expect.stringMatching(/\S/) });
});

test('Reject invalid credentials', async ({ request }) => {
  const response = await request.post(API_ENDPOINTS.auth, {
    data: { ...bookerDemoCredentials, password: 'invalid-password' },
  });
  // Restful Booker returns HTTP 200 even when authentication fails.
  // Verify the response body to confirm that invalid credentials were rejected.
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ reason: 'Bad credentials' });
});
