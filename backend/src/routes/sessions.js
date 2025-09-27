const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/sessionController');

// sessions CRUD
router.post('/', ctrl.createSession);
router.get('/', ctrl.listSessions);
router.get('/:id', ctrl.getSession);
router.put('/:id', ctrl.updateSession);
router.delete('/:id', ctrl.deleteSession);

// nested processes
router.post('/:id/processes', ctrl.createProcessForSession);
router.get('/:id/processes', ctrl.listProcessesForSession);

module.exports = router;
