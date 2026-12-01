const { test, expect } = require('../../fixtures');
const { parseBody, expectHttpStatus, expectResponseCode, expectFieldTypes } = require('../../utils/responseValidator');

test.describe('Brands List API', () => {
    test('API 3: GET brandsList returns all brands @smoke @regression', async ({ brandService }) => {
        const response = await brandService.getAllBrands();
        expectHttpStatus(response, 200);
        const body = await parseBody(response);
        expectResponseCode(body, 200);
        expect(Array.isArray(body.brands)).toBe(true);
        expectFieldTypes(body.brands[0], { id: 'number', brand: 'string' });
    });
    
    // Unavailable endpoint
    test('API 4: PUT brandsList is not supported @regression', async ({ brandService }) => {
        const response = await brandService.putToBrandsList();
        const body = await parseBody(response);
        expectResponseCode(body, 405, 'This request method is not supported.');
    });
});