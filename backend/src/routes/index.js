// src/routes/index.js
const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/donations', require('./donations'));

module.exports = router;
