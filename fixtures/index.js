const base = require('@playwright/test');
const { ProductService } = require('../services/ProductService');
const { BrandService } = require('../services/BrandService');
const { AuthService } = require('../services/AuthService');
const { AccountService } = require('../services/AccountService');
const { buildAccountPayload } = require('../data/accountData');

exports.test = base.test.extend({
    productService: async ({ request }, use) => use(new ProductService(request)),
    brandService: async ({ request }, use) => use(new BrandService(request)),
    authService: async ({ request }, use) => use(new AuthService(request)),
    accountService: async ({ request }, use) => use(new AccountService(request)),

    testAccount: async ({ accountService }, use) => {
        const payload = buildAccountPayload();

        const created = await (await accountService.createAccount(payload)).json();
        if (created.responseCode !== 201) {
            throw new Error(`Fixture setup failed: ${created.message}`);
        }

        await use(payload);

        await accountService.deleteAccount(payload.email, payload.password);
    },
});

exports.expect = base.expect;