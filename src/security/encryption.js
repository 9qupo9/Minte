// src/security/encryption.js
const crypto = require('crypto');
const config = require('../../config');

const algorithm = 'aes-256-cbc';
const key = Buffer.from(config.SECURITY.AES_KEY, 'utf8');
const iv = crypto.randomBytes(16);

class Encryption {
  encrypt(text) {
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return { iv: iv.toString('hex'), encryptedData: encrypted };
  }

  decrypt(text) {
    const decipher = crypto.createDecipheriv(algorithm, key, Buffer.from(text.iv, 'hex'));
    let decrypted = decipher.update(text.encryptedData, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  }
}

module.exports = new Encryption();