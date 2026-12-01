const { expect } = require('@playwright/test');

async function parseBody(response) {
    const text = await response.text();
    try {
        return JSON.parse(text);
    } catch {
        throw new Error(`Expected JSON body but received: ${text.slice(0, 200)}`);
    }
}

function expectHttpStatus(response, expectedStatus) {
    expect(response.status(), 'HTTP status code').toBe(expectedStatus);
}

function expectResponseCode(body, expectedCode, expectedMessage) {
    expect(body.responseCode, 'responseCode in body').toBe(expectedCode);
    if (expectedMessage !== undefined) {
        expect(body.message, 'message in body').toBe(expectedMessage);
    }
}

function expectFieldTypes(obj, schema) {
    for (const [key, type] of Object.entries(schema)) {
        expect(obj, `field "${key}" should exist`).toHaveProperty(key);
        expect(typeof obj[key], `type of "${key}"`).toBe(type);
    }
}

module.exports = { parseBody, expectHttpStatus, expectResponseCode, expectFieldTypes };