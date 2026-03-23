function validateEthereumAddress(address) {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

function validateSolanaAddress(address) {
  try {
    const { PublicKey } = require('@solana/web3.js');
    new PublicKey(address);
    return true;
  } catch (error) {
    return false;
  }
}

function validateBitcoinAddress(address) {
  const bitcoin = require('bitcoinjs-lib');
  try {
    bitcoin.address.toOutputScript(address, bitcoin.networks.bitcoin);
    return true;
  } catch (error) {
    return false;
  }
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = {
  validateEthereumAddress,
  validateSolanaAddress,
  validateBitcoinAddress,
  delay,
};