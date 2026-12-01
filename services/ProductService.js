const { ENDPOINTS } = require('../config/endpoints');

class ProductService {
    constructor(request) {
        this.request = request;
    }

    getAllProducts() {
        return this.request.get(ENDPOINTS.PRODUCTS_LIST);
    }

    postToProductsList() {
        return this.request.post(ENDPOINTS.PRODUCTS_LIST);
    }

    searchProduct(searchTerm) {
        return this.request.post(ENDPOINTS.SEARCH_PRODUCT, {
            form: { search_product: searchTerm },
        });
    }

    searchProductWithoutParam() {
        return this.request.post(ENDPOINTS.SEARCH_PRODUCT);
    }
}

module.exports = { ProductService };