
const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { DateTime } = require('luxon');

test('POST /booking - Create booking with dynamic data', async ({ request }) => {

  // Generate dynamic data using Faker
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();

  const totalPrice = faker.number.int({
    min: 100,
    max: 10000
  });

  // Generate dates using Luxon
  const checkin = DateTime.now().startOf('day');
  const checkout = checkin.plus({ days: 1 });

  // Create dynamic request body
  const bookingData = {
    firstname: firstName,
    lastname: lastName,
    totalprice: totalPrice,
    depositpaid: true,

    bookingdates: {
      checkin: checkin.toISODate(),
      checkout: checkout.toISODate()
    },

    additionalneeds: 'super bowls'
  };

  console.log('Request Body:', bookingData);

  // Send POST request
  const response = await request.post(
  'https://restful-booker.herokuapp.com/booking',
  {
    data: bookingData
  }
);

console.log('Status Code:', response.status());

  // Validate status code
  expect(response.status()).toBe(200);

  // Read response
  const responseBody = await response.json();

  // Validate response data
  expect(responseBody.bookingid).toBeTruthy();

  expect(responseBody.booking.firstname)
    .toBe(bookingData.firstname);

  expect(responseBody.booking.lastname)
    .toBe(bookingData.lastname);

  expect(responseBody.booking.totalprice)
    .toBe(bookingData.totalprice);

  expect(responseBody.booking.depositpaid)
    .toBe(bookingData.depositpaid);

  expect(responseBody.booking.bookingdates.checkin)
    .toBe(bookingData.bookingdates.checkin);

  expect(responseBody.booking.bookingdates.checkout)
    .toBe(bookingData.bookingdates.checkout);

  console.log('Booking ID:', responseBody.bookingid);
  console.log('Response Body:', responseBody);

});
