// src/security/hashing.js
const bcrypt = require('bcrypt');
const config = require('../../config');

class Hashing {
  async hashPassword(password) {
    const saltRounds = config.SECURITY.BCRYPT_SALT_ROUNDS;
    return await bcrypt.hash(password, saltRounds);
  }

  async comparePassword(password, hash) {
    return await bcrypt.compare(password, hash);
  }
}

module.exports = new Hashing();