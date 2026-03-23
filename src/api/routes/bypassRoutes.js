const express = require('express');
const router = express.Router();
const bypassController = require('../controllers/bypassController');

router.post('/bypass', bypassController.bypassCloudflare);

module.exports = router;