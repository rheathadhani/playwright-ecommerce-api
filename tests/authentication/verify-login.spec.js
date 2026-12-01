const { test, expect } = require('../../fixtures');
const { parseBody, expectHttpStatus, expectResponseCode } = require('../../utils/responseValidator');

test.describe('Verify Login API', () => {
    test('API 7: POST verifyLogin with valid credentials @smoke @regression', async ({ authService, testAccount }) => {
        //need to add test account and password
        const response = await authService.verifyLogin(testAccount.email, testAccount.password);
        expectHttpStatus(response, 200);
        const body = await parseBody(response);
        expectResponseCode(body, 200, 'User exists!');
    });

    test('API 8: POST verifyLogin without email returns 400 in body @regression', async ({ authService }) => {
        const response = await authService.verifyLoginWithoutEmail('anything');
        const body = await parseBody(response);
        expectResponseCode(body, 400, 'Bad request, email or password parameter is missing in POST request.');
    });

    test('API 9: DELETE verifyLogin is not supported @regression', async ({ authService }) => {
        const response = await authService.deleteVerifyLogin();
        const body = await parseBody(response);
        expectResponseCode(body, 405, 'This request method is not supported.');
    });

    test('API 10: POST verifyLogin with invalid credentials returns not found in body @regression', async ({ authService }) => {
        const response = await authService.verifyLogin('nobody-here-12345@example.com', 'wrong-password');
        const body = await parseBody(response);
        expectResponseCode(body, 404, 'User not found!');
    });
});