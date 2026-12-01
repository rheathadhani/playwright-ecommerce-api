const crypto = require('crypto');

function uniqueId() {
    return `${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
}

function uniqueEmail(prefix = 'qa') {
    return `${prefix}.${uniqueId()}@example.com`;
}

module.exports = { uniqueId, uniqueEmail };