const { test, expect } = require('../../fixtures');
const { buildAccountPayload } = require('../../data/accountData');
const { parseBody, expectHttpStatus, expectResponseCode, expectFieldTypes } = require('../../utils/responseValidator');

test.describe('Create Account API', () => {
    test('API 11: POST createAccount registers a unique user @smoke @regression', async ({ accountService }) => {
        const payload = buildAccountPayload();
        try {
            const createResponse = await accountService.createAccount(payload);
            expectHttpStatus(createResponse, 200);
            const createBody = await parseBody(createResponse);
            expectResponseCode(createBody, 201, 'User created!');
        } finally {
            const deleteResponse = await accountService.deleteAccount(payload.email, payload.password);
            expect(deleteResponse.status()).toBe(200);
        }
    });
});

test.describe('Delete Account API', () => {
    test('API 12: DELETE deleteAccount removes the user @smoke @regression', async ({ accountService, testAccount }) => {
        const response = await accountService.deleteAccount(testAccount.email, testAccount.password);
        expectHttpStatus(response, 200);
        const body = await parseBody(response);
        expectResponseCode(body, 200, 'Account deleted!');
    });
});

test.describe('Update Account API', () => {
    test('API 13: PUT updateAccount changes user details @regression', async ({ accountService, testAccount }) => {
        const updated = { ...testAccount, firstname: 'Updated', city: 'Boston' };
        const response = await accountService.updateAccount(updated);
        expectHttpStatus(response, 200);
        const body = await parseBody(response);
        expectResponseCode(body, 200, 'User updated!');
    });
});

test.describe('Get User Detail API', () => {
    test('API 14: GET getUserDetailByEmail returns the user @smoke @regression', async ({ accountService, testAccount }) => {
        const response = await accountService.getUserDetailByEmail(testAccount.email);
        expectHttpStatus(response, 200);
        const body = await parseBody(response);
        expectResponseCode(body, 200);
        expectFieldTypes(body.user, { id: 'number', name: 'string', email: 'string', first_name: 'string', last_name: 'string' });
        expect(body.user.email).toBe(testAccount.email);
    });

    // Custom negative test. Observed live: HTTP 200 with responseCode 400 in the body.
    test('API 15: GET getUserDetailByEmail without email returns 400 in body @regression', async ({ accountService }) => {
        const response = await accountService.getUserDetailWithoutEmail();
        const body = await parseBody(response);
        expectResponseCode(body, 400, 'Bad request, email parameter is missing in GET request.');
    });
});