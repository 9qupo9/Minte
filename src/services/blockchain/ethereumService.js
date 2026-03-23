// src/services/blockchain/ethereumService.js
const { ethers } = require('ethers');
const config = require('../../../config');

class EthereumService {
  constructor() {
    this.provider = new ethers.providers.JsonRpcProvider(config.BLOCKCHAINS.ETHEREUM.RPC_URL);
  }

  async getBalance(address) {
    const balance = await this.provider.getBalance(address);
    return ethers.utils.formatEther(balance);
  }

  async sendTransaction(privateKey, toAddress, amount) {
    const wallet = new ethers.Wallet(privateKey, this.provider);
    const tx = {
      to: toAddress,
      value: ethers.utils.parseEther(amount),
    };
    const transaction = await wallet.sendTransaction(tx);
    await transaction.wait();
    return transaction.hash;
  }

  // Дополнительные методы для взаимодействия с контрактами, получения истории транзакций и т.д.
}

module.exports = new EthereumService();