const handleRefresh = require('../controllers/refreshTokenController');
const express = require('express');
const router = express.Router();

router.get('/',handleRefresh);

module.exports = router;


