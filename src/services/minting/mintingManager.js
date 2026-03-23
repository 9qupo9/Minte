// src/services/minting/mintingManager.js
const MintingService = require('./mintingService');
const WalletManager = require('../../managers/walletManager');
const NotificationManager = require('../../managers/notificationManager');
const Logger = require('../../utils/logger');

class MintingManager {
  constructor() {
    this.mintingService = new MintingService();
    this.walletManager = new WalletManager();
    this.notificationManager = new NotificationManager();
    this.logger = new Logger('MintingManager');
  }

  async processMintingRequest(userId, metadataUri) {
    try {
      const wallet = await this.walletManager.getWallet(userId); // Получаем кошелек пользователя
      if (!wallet) {
        this.logger.error(`Wallet not found for user ${userId}`);
        await this.notificationManager.sendNotification(userId, 'Minting failed: wallet not found.');
        return null;
      }

      const cost = await this.mintingService.getMintingCost();
      // Здесь должна быть логика проверки баланса и списания средств
      this.logger.info(`Processing minting request for user ${userId} with cost ${cost} SOL`);

      const { transactionId, nftAddress } = await this.mintingService.mintNFT(wallet, metadataUri);

      this.logger.info(`NFT minted successfully for user ${userId}. Transaction ID: ${transactionId}, NFT Address: ${nftAddress}`);
      await this.notificationManager.sendNotification(userId, `Your NFT has been minted! Transaction ID: ${transactionId}`);

      return { transactionId, nftAddress };
    } catch (error) {
      this.logger.error(`Error processing minting request for user ${userId}: ${error.message}`);
      await this.notificationManager.sendNotification(userId, `Minting failed: ${error.message}`);
      return null;
    }
  }
}

module.exports = new MintingManager();