const { ENDPOINTS } = require('../config/endpoints');

class AccountService {
    constructor(request) {
        this.request = request;
    }

    createAccount(payload) {
        return this.request.post(ENDPOINTS.CREATE_ACCOUNT, { form: payload });
    }

    deleteAccount(email, password) {
        return this.request.delete(ENDPOINTS.DELETE_ACCOUNT, {
            form: { email, password },
        });
    }

    updateAccount(payload) {
        return this.request.put(ENDPOINTS.UPDATE_ACCOUNT, { form: payload });
    }

    getUserDetailByEmail(email) {
        return this.request.get(ENDPOINTS.GET_USER_DETAIL, {
            params: { email },
        });
    }

    getUserDetailWithoutEmail() {
        return this.request.get(ENDPOINTS.GET_USER_DETAIL);
    }
}

module.exports = { AccountService };