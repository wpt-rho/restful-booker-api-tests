const { test, expect } = require('@playwright/test');

test.describe.serial('booking CRUD', () => {
    let token;
    let bookingId;

    test('login', async ({ request }) => {
        const res = await request.post('/auth', {
            data: { username: 'admin', password: 'password123' },
        });
        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(typeof body.token).toBe('string');
        token = body.token;
    });
    test('create booking', async ({ request }) => {
        const res = await request.post('/booking', {
            data: {
                firstname: "Toei",
                lastname: "Brown",
                totalprice: 111,
                depositpaid: true,
                bookingdates: {
                    checkin: "2026-01-01",
                    checkout: "2027-01-01"
                },
                additionalneeds: "Breakfast"
            },
        });
        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(typeof body.bookingid).toBe('number');
        bookingId = body.bookingid;
    });
    test('get booking', async ({ request }) => {
        const res = await request.get(`/booking/${bookingId}`, {
            headers: {
                Accept: "application/json",
            },
        });
        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(body.firstname).toBe('Toei');
    });
    test('edit booking', async ({ request }) => {
        const res = await request.put(`/booking/${bookingId}`, {
            headers: {
                Cookie: `token = ${token}`,
            },
            data: {
                firstname: "Toei",
                lastname: "Brown",
                totalprice: 222,
                depositpaid: true,
                bookingdates: {
                    checkin: "2026-01-01",
                    checkout: "2027-01-01"
                },
                additionalneeds: "Breakfast"
            }
        });
        expect(res.status()).toBe(200);
        const body = await res.json();
        expect(body.totalprice).toBe(222);
    });
    test('delete booking', async ({ request }) => {
        const res = await request.delete(`/booking/${bookingId}`, {
            headers: {
                Cookie: `token = ${token}`,
            },
        });
        expect(res.status()).toBe(201);
    });
    test('get deleted booking', async ({ request }) => {
        const res = await request.get(`/booking/${bookingId}`, {
            headers: {
                Accept: "application/json",
            },
        });
        expect(res.status()).toBe(404);
    });
    test.fail('login with wrong password', async ({ request }) => {
        const res = await request.post('/auth', {
            data: { username: 'admin', password: 'wrong' },
        });
        expect.soft(res.status()).toBe(401);
        const body = await res.json();
        expect(body.token).toBeUndefined();
    });
});