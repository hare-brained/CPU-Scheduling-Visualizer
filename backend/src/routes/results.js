const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/resultController');

// create a result by running the scheduling algorithm for session :id
router.post('/sessions/:id', ctrl.runSchedulingForSession);

// get result, schedule and metrics
router.get('/:id', ctrl.getResult);
router.get('/:id/schedule', ctrl.getSchedule);
router.get('/:id/metrics', ctrl.getMetrics);
router.delete('/:id', ctrl.deleteResult);

module.exports = router;
