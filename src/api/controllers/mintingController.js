const mintingService = require('../../services/minting/mintingService');
const logger = require('../../utils/logger');

exports.mintNFT = async (req, res) => {
  try {
    const { metadataUri, walletAddress } = req.body;
    const result = await mintingService.mintNFT(metadataUri, walletAddress);
    res.status(200).json(result);
  } catch (error) {
    logger.error('Error minting NFT:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.getMintStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const status = await mintingService.getMintStatus(id);
    res.status(200).json(status);
  } catch (error) {
    logger.error('Error getting mint status:', error);
    res.status(500).json({ error: error.message });
  }
};