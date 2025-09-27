const express = require('express');
const router = express.Router();
const sessions = require('./sessions');
const processes = require('./processes');
const results = require('./results');

router.use('/sessions', sessions);
router.use('/processes', processes);
router.use('/results', results);

module.exports = router;
