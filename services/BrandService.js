const { ENDPOINTS } = require('../config/endpoints');

class BrandService {
    constructor(request) {
        this.request = request;
    }

    getAllBrands() {
        return this.request.get(ENDPOINTS.BRANDS_LIST);
    }

    putToBrandsList() {
        return this.request.put(ENDPOINTS.BRANDS_LIST);
    }
}

module.exports = { BrandService };