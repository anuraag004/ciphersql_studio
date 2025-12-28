const express = require('express');
const router = express.Router();
const { runQuery } = require('../controllers/queryController');
router.post('/execute', runQuery);
module.exports = router;