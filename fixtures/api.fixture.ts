import { randomUUID } from 'node:crypto';
import { test as base, type APIRequestContext } from '@playwright/test';
import { API_ENDPOINTS } from '../config/api-endpoints';
import { bookerDemoCredentials } from '../test-data/users';
import type { Booking } from '../types/booking.types';

export const test = base.extend<{
  booking: {
    requestBody: Booking;
    bookingId: number;
    responseBody: unknown;
    authHeaders: Record<string, string>;
  };
}>({
  booking: async ({ request }, use) => {
    const token = await getAuthToken(request);
    const jsonHeaders = { Accept: 'application/json' };
    const authHeaders = { ...jsonHeaders, Cookie: `token=${token}` };
    const requestBody: Booking = {
      firstname: 'Jamie',
      lastname: `Booking ${randomUUID()}`,
      totalprice: 250,
      depositpaid: true,
      bookingdates: { checkin: '2030-05-12', checkout: '2030-05-16' },
      additionalneeds: 'Breakfast',
    };
    const createBookingResponse = await request.post(API_ENDPOINTS.bookings, {
      data: requestBody,
      headers: jsonHeaders,
    });

    if (createBookingResponse.status() !== 200) {
      throw new Error(`POST ${API_ENDPOINTS.bookings} returned HTTP ${createBookingResponse.status()}, expected 200.`);
    }
    const responseBody: unknown = await createBookingResponse.json();
    if (
      responseBody === null
      || typeof responseBody !== 'object'
      || !('bookingid' in responseBody)
      || typeof responseBody.bookingid !== 'number'
      || !Number.isSafeInteger(responseBody.bookingid)
      || responseBody.bookingid <= 0
    ) {
      throw new Error(`POST ${API_ENDPOINTS.bookings} response body does not contain a valid booking ID.`);
    }
    const bookingId = responseBody.bookingid;

    await use({ requestBody, bookingId, responseBody, authHeaders });

    const bookingPath = `${API_ENDPOINTS.bookings}/${bookingId}`;
    const deleteResponse = await request.delete(bookingPath, { headers: authHeaders });
    const status = deleteResponse.status();
    if (status === 201) {
      return;
    }
    const lookup = await request.get(bookingPath, { headers: jsonHeaders }).catch((error: unknown) => {
      throw new Error(
        `Cleanup failed for booking ${bookingId}: DELETE returned HTTP ${status}, GET failed to return a response.`,
        { cause: error },
      );
    });
    if (lookup.status() !== 404) {
      throw new Error(
        `Cleanup failed for booking ${bookingId}: DELETE returned HTTP ${status}, GET returned HTTP ${lookup.status()}.`,
      );
    }
  },
});

async function getAuthToken(request: APIRequestContext): Promise<string> {
  const authResponse = await request.post(API_ENDPOINTS.auth, { data: bookerDemoCredentials });
  if (authResponse.status() !== 200) {
    throw new Error(`POST ${API_ENDPOINTS.auth} returned HTTP ${authResponse.status()}, expected 200.`);
  }
  const authBody: unknown = await authResponse.json();
  if (authBody === null || typeof authBody !== 'object' || !('token' in authBody)
    || typeof authBody.token !== 'string' || !authBody.token.trim()) {
    throw new Error('Authentication did not return a nonempty token.');
  }
  return authBody.token;
}
