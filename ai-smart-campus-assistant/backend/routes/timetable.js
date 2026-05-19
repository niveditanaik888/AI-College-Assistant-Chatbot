const express = require('express');
const router = express.Router();
const { getTimetable, getTodayTimetable, getDayTimetable } = require('../controllers/timetableController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getTimetable);
router.get('/today', protect, getTodayTimetable);
router.get('/:day', protect, getDayTimetable);

module.exports = router;
