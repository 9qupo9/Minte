const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');

router.post('/create', walletController.createWallet);
router.get('/balance/:address', walletController.getWalletBalance);
router.post('/send', walletController.sendTransaction);

module.exports = router;