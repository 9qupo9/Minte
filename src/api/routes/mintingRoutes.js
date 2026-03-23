const express = require('express');
const router = express.Router();
const mintingController = require('../controllers/mintingController');

router.post('/mint', mintingController.mintNFT);
router.get('/status/:id', mintingController.getMintStatus);

module.exports = router;