const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/processController');

router.put('/:pid', ctrl.updateProcess);
router.delete('/:pid', ctrl.deleteProcess);

module.exports = router;
