import { expect } from '@playwright/test';
import { API_ENDPOINTS } from '../../config/api-endpoints';
import { test } from '../../fixtures/api.fixture';
import type { Booking } from '../../types/booking.types';

const jsonHeaders = { Accept: 'application/json' };

test('Create and retrieve a booking', async ({ request, booking }) => {
  const { requestBody, bookingId, responseBody } = booking;
  const bookingEndpoint = `${API_ENDPOINTS.bookings}/${bookingId}`;
  expect(responseBody).toMatchObject({ booking: requestBody });

  const getBookingResponse = await request.get(bookingEndpoint, { headers: jsonHeaders });
  expect(getBookingResponse.status()).toBe(200);
  expect(await getBookingResponse.json()).toEqual(requestBody);
});

test('Update an existing booking', async ({ request, booking }) => {
  const { requestBody, bookingId, authHeaders } = booking;
  const bookingEndpoint = `${API_ENDPOINTS.bookings}/${bookingId}`;
  const updatedBooking: Booking = { ...requestBody, totalprice: 300, depositpaid: false, additionalneeds: 'Dinner' };

  const updateBookingResponse = await request.put(bookingEndpoint, {
    data: updatedBooking,
    headers: authHeaders,
  });
  expect(updateBookingResponse.status()).toBe(200);
  expect(await updateBookingResponse.json()).toEqual(updatedBooking);

  const getBookingResponse = await request.get(bookingEndpoint, { headers: jsonHeaders });
  expect(getBookingResponse.status()).toBe(200);
  expect(await getBookingResponse.json()).toEqual(updatedBooking);
});

test('Delete an existing booking', async ({ request, booking }) => {
  const { bookingId, authHeaders } = booking;
  const bookingEndpoint = `${API_ENDPOINTS.bookings}/${bookingId}`;

  const deleteBookingResponse = await request.delete(bookingEndpoint, { headers: authHeaders });
  expect(deleteBookingResponse.status()).toBe(201);

  const getBookingResponse = await request.get(bookingEndpoint, { headers: jsonHeaders });
  expect(getBookingResponse.status()).toBe(404);
});

test('Retrieve a non-existent booking', async ({ request }) => {
  const getBookingResponse = await request.get(`${API_ENDPOINTS.bookings}/0`, { headers: jsonHeaders });
  expect(getBookingResponse.status()).toBe(404);
});

test('Reject a booking update without authentication', async ({ request, booking }) => {
  const { requestBody, bookingId } = booking;
  const bookingEndpoint = `${API_ENDPOINTS.bookings}/${bookingId}`;
  const updatedBooking: Booking = { ...requestBody, totalprice: 300 };

  const updateBookingResponse = await request.put(bookingEndpoint, {
    data: updatedBooking,
    headers: jsonHeaders,
  });
  expect(updateBookingResponse.status()).toBe(403);

  const getBookingResponse = await request.get(bookingEndpoint, { headers: jsonHeaders });
  expect(getBookingResponse.status()).toBe(200);
  expect(await getBookingResponse.json()).toEqual(requestBody);
});
