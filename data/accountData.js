const { uniqueEmail, uniqueId } = require('../utils/dataFactory');

function buildAccountPayload(overrides = {}) {
    const id = uniqueId();
    return {
        name: `QA User ${id}`,
        email: uniqueEmail('account'),
        password: 'Test@12345',
        title: 'Mr',
        birth_date: '15',
        birth_month: 'June',
        birth_year: '1990',
        firstname: 'QA',
        lastname: 'Tester',
        company: 'Example Corp',
        address1: '123 Test Street',
        address2: 'Suite 4',
        country: 'United States',
        zipcode: '10001',
        state: 'NY',
        city: 'New York',
        mobile_number: '5555555555',
        ...overrides,
    };
}

module.exports = { buildAccountPayload };