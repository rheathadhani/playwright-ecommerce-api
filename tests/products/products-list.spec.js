const { test, expect } = require('../../fixtures');
const { parseBody, expectHttpStatus, expectResponseCode, expectFieldTypes } = require('../../utils/responseValidator');

test.describe('Products List API', () => {
    test('API 1: GET productsList returns all products @smoke @regression', async ({ productService }) => {
        const response = await productService.getAllProducts();
        expectHttpStatus(response, 200);
        const body = await parseBody(response);
        expectResponseCode(body, 200);
        expect(Array.isArray(body.products)).toBe(true);
        expect(body.products.length).toBeGreaterThan(0);
        expectFieldTypes(body.products[0], { id: 'number', name: 'string', price: 'string', brand: 'string' });
    });


    test('API 2: POST productsList is not supported @regression', async ({ productService }) => {
        const response = await productService.postToProductsList();
        const body = await parseBody(response);
        expectResponseCode(body, 405, 'This request method is not supported.');
    });
});

test.describe('Search Product API', () => {
    test('API 5: POST searchProduct with valid term returns matches @smoke @regression', async ({ productService }) => {
        const response = await productService.searchProduct('white');
        expectHttpStatus(response, 200);
        const body = await parseBody(response);
        expectResponseCode(body, 200);
        expect(body.products.length).toBeGreaterThan(0);
        expectFieldTypes(body.products[0], { id: 'number', name: 'string', price: 'string', brand: 'string' });
        for (const product of body.products) {
            expect(product.name.toLowerCase()).toContain('white');
        }
    });

    test('API 6: POST searchProduct without search_product returns 400 in body @regression', async ({ productService }) => {
        const response = await productService.searchProductWithoutParam();
        const body = await parseBody(response);
        expectResponseCode(body, 400, 'Bad request, search_product parameter is missing in POST request.');
    });
});