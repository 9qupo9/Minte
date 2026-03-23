const walletManager = require('../../managers/walletManager');
const logger = require('../../utils/logger');

exports.createWallet = async (req, res) => {
  try {
    const { blockchain } = req.body;
    const wallet = await walletManager.createWallet(blockchain);
    res.status(200).json(wallet);
  } catch (error) {
    logger.error('Error creating wallet:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.getWalletBalance = async (req, res) => {
  try {
    const { address } = req.params;
    const { blockchain } = req.query;
    const balance = await walletManager.getWalletBalance(blockchain, address);
    res.status(200).json({ balance });
  } catch (error) {
    logger.error('Error getting wallet balance:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.sendTransaction = async (req, res) => {
  try {
    const { blockchain, fromAddress, toAddress, amount, privateKey } = req.body;
    const transaction = await walletManager.sendTransaction(blockchain, fromAddress, toAddress, amount, privateKey);
    res.status(200).json(transaction);
  } catch (error) {
    logger.error('Error sending transaction:', error);
    res.status(500).json({ error: error.message });
  }
};