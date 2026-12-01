const { ENDPOINTS } = require('../config/endpoints');

class AuthService {
    constructor(request) {
        this.request = request;
    }

    verifyLogin(email, password) {
        return this.request.post(ENDPOINTS.VERIFY_LOGIN, {
            form: { email, password },
        });
    }

    verifyLoginWithoutEmail(password) {
        return this.request.post(ENDPOINTS.VERIFY_LOGIN, {
            form: { password },
        });
    }

    deleteVerifyLogin() {
        return this.request.delete(ENDPOINTS.VERIFY_LOGIN);
    }
}

module.exports = { AuthService };